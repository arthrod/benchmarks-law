/** The home page points to neurotic_docx_bench's edition 2026-12 and its Word for Windows rescoring. */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const home = readFileSync(join(__dirname, "../src/pages/index.astro"), "utf8");
const start = home.indexOf("Bench 02 · neurotic_docx_bench");
const card = home.slice(start, home.indexOf("</article>", start));

describe("bench 02 card", () => {
	it("links to the edition 2026-12 results", () => {
		expect(card).toContain('href="https://jandira-tech.github.io/neurotic_docx_bench/edition-2026-12/"');
	});
	it("links to the Word for Windows rescoring on the main branch", () => {
		expect(card).toContain(
			'href="https://github.com/jandira-tech/neurotic_docx_bench/blob/main/results/edition_2612_winword/REPORT.md"',
		);
		expect(card).toMatch(/Word for Windows/);
		expect(card).toMatch(/Word for Mac/);
	});
	it("opens outside links without handing over the opener", () => {
		for (const m of card.matchAll(/<a [^>]*href="https:[^"]*"[^>]*>/g)) {
			expect(m[0]).toContain('rel="noopener"');
		}
	});
});
