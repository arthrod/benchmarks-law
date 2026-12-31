import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { digestCard, splitAfterFirstSection } from "../src/lib/digestLinks";
import { REPORT_FILES } from "../src/lib/reports";

const src = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

describe("digestCard", () => {
	it.each(["report-d", "report-d1-jubarte", "report-d2-word"])("%s, on hostile files, offers the history of the law on computer attacks", (slug) => {
		const card = digestCard(slug)!;
		expect(card.line).toMatch(/history/);
		expect(card.links[0].href).toContain("/computer-fraud-and-abuse-act/");
	});
	it.each(["report-e", "report-e2"])("%s, on speed, offers the law on performance", (slug) => {
		expect(digestCard(slug)!.links[0].href).toContain("/standards-of-performance/");
	});
	it("offers nothing on a report digest.law has no page for", () => {
		for (const slug of ["round-trip", "report-a", "report-a2", "report-b", "report-c", "vendor-notes", "constructor"]) expect(digestCard(slug)).toBeNull();
	});
	it("links only to digest.law, over https", () => {
		const cards = REPORT_FILES.map((r) => digestCard(r.slug)).filter((c) => c !== null);
		expect(cards).toHaveLength(5);
		for (const l of cards.flatMap((c) => c.links)) expect(l.href).toMatch(/^https:\/\/digest\.law\/[a-z0-9/-]+\/(#[\w-]+)?$/);
	});
});

describe("splitAfterFirstSection", () => {
	it("cuts before the second h2 and loses nothing", () => {
		const html = '<p>i</p><h2 id="a">A</h2><p>a</p><h2 id="b">B</h2><p>b</p>';
		const [head, tail] = splitAfterFirstSection(html);
		expect(head).toBe('<p>i</p><h2 id="a">A</h2><p>a</p>');
		expect(head + tail).toBe(html);
	});
	it("puts everything first when there is one section or none", () => {
		expect(splitAfterFirstSection("<h2>A</h2><p>a</p>")).toEqual(["<h2>A</h2><p>a</p>", ""]);
		expect(splitAfterFirstSection("<p>a</p>")).toEqual(["<p>a</p>", ""]);
	});
});

it("the report page shows the card inside the article", () => {
	const page = src("src/pages/editors-trial/[slug].astro");
	expect(page).toMatch(/<article class="prose"[\s\S]*<DigestCard card=\{card\} \/>[\s\S]*<\/article>/);
});
