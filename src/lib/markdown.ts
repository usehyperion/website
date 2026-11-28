import { Marked } from "marked";

const escape = (text: string) => text.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

// Content comes from community pull requests, so raw HTML is printed as text
// and links are limited to http(s).
const marked = new Marked({
	gfm: true,
	renderer: {
		html({ text }) {
			return escape(text);
		},
		link({ href, tokens }) {
			const label = this.parser.parseInline(tokens);

			if (!/^https?:\/\//i.test(href)) {
				return label;
			}

			return `<a href="${escape(href)}" target="_blank" rel="noreferrer noopener">${label}</a>`;
		},
		image({ text }) {
			return escape(text);
		},
	},
});

export function renderMarkdown(source: string): string {
	return marked.parse(source, { async: false });
}

export function renderInline(source: string): string {
	return marked.parseInline(source, { async: false });
}
