import { defineHandler } from "void";

import { cached } from "../../../../src/lib/cache";
import { getTheme, rawUrl } from "../../../../src/lib/themes";
import { zip } from "../../../../src/lib/zip";

// GET /api/themes/:id/download → <id>.zip holding the theme's folder (manifest,
// stylesheets, fonts, icons), ready to unzip into the app's themes folder.
export const GET = defineHandler(async (c) => {
	const id = c.req.param("id") ?? "";
	const theme = await getTheme(id);

	if (!theme) return c.text("Theme not found", 404);

	const files = await Promise.all(
		theme.files.map(async (file) => ({
			path: `${id}/${file}`,
			data: await cached<Uint8Array>(rawUrl(id, file), { ttl: 600, as: "bytes" }),
		})),
	);

	return new Response(zip(files), {
		headers: {
			"Content-Type": "application/zip",
			"Content-Disposition": `attachment; filename="${id}.zip"`,
			"Cache-Control": "public, max-age=600",
		},
	});
});
