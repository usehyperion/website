import { defineMiddleware } from "void";

import { detectPlatform, type Platform } from "../src/lib/platform";
import { getLatest, type LatestSummary } from "../src/lib/releases";

export interface Shared {
	platform: Platform;
	latest: LatestSummary | null;
}

declare module "void" {
	interface CloudContextVariables {
		shared: Shared;
	}
}

export default defineMiddleware(async (c, next) => {
	if (c.req.path.startsWith("/api/")) {
		return next();
	}

	const platform = detectPlatform(c.req.header("user-agent") ?? "");
	const latest = await getLatest().catch(() => null);

	c.set("shared", { platform, latest });

	await next();
});
