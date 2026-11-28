import { env } from "void/env";

interface Entry {
	at: number;
	value: unknown;
}

const memo = new Map<string, Entry>();
const inflight = new Map<string, Promise<unknown>>();

export class UpstreamError extends Error {
	public constructor(
		public readonly url: string,
		public readonly status: number,
	) {
		super(`GitHub responded ${status} for ${url}`);
	}
}

interface CachedOptions {
	ttl?: number;
	as?: "json" | "text" | "bytes";
	optional?: boolean;
}

/**
 * Fetches a GitHub URL and memoises the parsed body per isolate for `ttl`
 * seconds, with Cloudflare's edge cache in front. A failed refresh falls back
 * to the last good value so a rate limit never takes a page down.
 */
export async function cached<T>(url: string, options: CachedOptions = {}): Promise<T> {
	const { ttl = 300, as = "json", optional = false } = options;

	const key = `${as} ${url}`;
	const hit = memo.get(key);

	if (hit && Date.now() - hit.at < ttl * 1000) {
		return hit.value as T;
	}

	const pending = inflight.get(key);

	if (pending) {
		return pending as Promise<T>;
	}

	const request = (async () => {
		const headers: Record<string, string> = {
			"User-Agent": "hyperion-website",
		};

		if (url.startsWith("https://api.github.com/")) {
			headers.Accept = "application/vnd.github+json";

			if (env.GITHUB_TOKEN) {
				headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
			}
		}

		try {
			const res = await fetch(url, {
				headers,
				cf: { cacheTtl: ttl, cacheEverything: true },
			} as RequestInit);

			if (res.status === 404 && optional) {
				memo.set(key, { at: Date.now(), value: null });
				return null;
			}

			if (!res.ok) {
				throw new UpstreamError(url, res.status);
			}

			const value =
				as === "json"
					? await res.json()
					: as === "bytes"
						? new Uint8Array(await res.arrayBuffer())
						: await res.text();

			memo.set(key, { at: Date.now(), value });

			return value;
		} catch (error) {
			if (hit) return hit.value;
			throw error;
		} finally {
			inflight.delete(key);
		}
	})();

	inflight.set(key, request);

	return request as Promise<T>;
}
