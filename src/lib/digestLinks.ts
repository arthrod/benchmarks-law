/**
 * The digest.law card on a report: where the American Legal Digest covers the law
 * behind what the report measures, the page offers it while the reader is reading.
 * A report with no fitting digest page has no entry, and shows no card.
 */
export interface DigestCard {
	line: string;
	links: { label: string; href: string }[];
}

const D = "https://digest.law";

const HOSTILE: DigestCard = {
	line: "digest.law offers a deep dive into the history of the law on attacks like these, from the 1984 computer-crime statute to Van Buren v. United States.",
	links: [
		// Section 2 of the page is "Historical Background and Statutory Evolution".
		{ label: "Computer Fraud and Abuse Act: history", href: `${D}/criminal-law/computer-and-cyber-crimes/computer-fraud-and-abuse-act/#s-2` },
		{ label: "Network vulnerability: the law", href: `${D}/information-security-law/cybersecurity-law/network-vulnerability/` },
	],
};

const SPEED: DigestCard = {
	line: "How well must software perform once there is a contract for it? digest.law covers the law on that.",
	links: [
		{ label: "Standards of performance", href: `${D}/contract-law/performance-and-breach/standards-of-performance/` },
		{
			label: "When sales law reaches software",
			href: `${D}/commercial-and-trade-law/business-transactions-law/uniform-commercial-code/article-2-scope-and-applicability/predominant-purpose-test/mixed-goods-and-software-transactions/`,
		},
	],
};

const CARDS = new Map<string, DigestCard>([
	["report-d", HOSTILE],
	["report-d1-jubarte", HOSTILE],
	["report-d2-word", HOSTILE],
	["report-e", SPEED],
	["report-e2", SPEED],
]);

export function digestCard(slug: string): DigestCard | null {
	return CARDS.get(slug) ?? null;
}

/** The article in two parts, cut before its second h2, so a card can sit after the first section. */
export function splitAfterFirstSection(html: string): [string, string] {
	const second = [...html.matchAll(/<h2[\s>]/g)][1];
	return second ? [html.slice(0, second.index), html.slice(second.index)] : [html, ""];
}
