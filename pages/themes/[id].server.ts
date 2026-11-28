import { defineHandler, defineHead } from "void";
import type { InferProps } from "void";
import { HTTPException } from "hono/http-exception";

import { getTheme } from "../../src/lib/themes";

export type Props = InferProps<typeof loader>;

export const loader = defineHandler(async (c) => {
	const id = c.req.param("id") ?? "";
	const theme = await getTheme(id);

	if (!theme) {
		throw new HTTPException(404, { message: "That theme isn't in the registry." });
	}

	return { theme };
});

export const head = defineHead<Props>((_, props) => ({
	title: `${props.theme.name} theme`,
	meta: [
		{
			name: "description",
			content:
				props.theme.description ||
				`${props.theme.name}, a theme for Hyperion by ${props.theme.author}.`,
		},
	],
}));
