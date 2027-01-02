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
	it("prints the scores of the versions added on 23 December", () => {
		// ITT means of results/edition_2612/report.json (neurotic_docx_bench #229), new and old lane.
		for (const score of ["78.52", "70.46", "70.58", "49.79", "59.05", "56.17"]) expect(card).toContain(score);
	});
	it("prints the same versions' Word for Windows scores", () => {
		// ITT means of results/edition_2612_winword/REPORT.md, same lanes in the same order.
		for (const score of ["77.25", "72.01", "67.56", "49.10", "58.26", "55.62"]) expect(card).toContain(score);
	});
	it("opens outside links without handing over the opener", () => {
		for (const m of card.matchAll(/<a [^>]*href="https:[^"]*"[^>]*>/g)) {
			expect(m[0]).toContain('rel="noopener"');
		}
	});
});
