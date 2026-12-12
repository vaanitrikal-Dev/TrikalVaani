// ════════════════════════════════════════════════════════════════════════════
// 🔱 TRIKAAL VAANI — CEO PROTECTION HEADER
// File:    lib/index-policy.ts   (NEW FILE)
// Version: v1.3 (12 Dec 2026) — FRESH START: adds CITY_COPIES_GONE (city copies + hubs answer
//          410 from middleware.ts v1.3). LEARN_INDEX_KEEP is now also read by middleware.
// Previous: v1.2 (29 Nov 2026) — first reviewed /learn page reopened: rahu-ketu-transit-2026
//          (best CTR page on the site, Rohiit's own video added). The /learn HUB stays
//          noindex on its own flag (it lists all 133 pages). Approved by Rohiit 29 Nov 2026.
// Previous: v1.1 (19 Nov 2026) — after Google rejected the 12 Nov reconsideration
//          (approved by Rohiit 19 Nov 2026: "I agree do"). Adds three families:
//          /compatibility + /hi/compatibility (288 rashi-pair pages), /learn (134 pages
//          + the /learn hub) and festival pages outside the next 92 days.
// Previous: v1.0 (11 Nov 2026) — approved by Rohiit 11 Nov 2026
// Owner:   Rohiit Gupta, Chief Vedic Architect
//
// WHY: Google "thin content" manual action (6 Nov 2026, affects all pages).
// An audit of the live sitemap on 11 Nov 2026 found these page families to be
// short, template-built pages (the "cookie-cutter" pattern). They stay LIVE for
// visitors, but carry robots "noindex, follow" and are left out of the sitemap
// until each one is rewritten and reviewed by Rohiit.
//
//   /swapna/<symbol>            ~430 words, 40–56% shared template text
//   /swapna/category/<c>        ~275 words
//   /panchang/<date>(/<slug>)   ~225 words, data only
//   /<city> and /<city>/panchang  200–750 words, 40–57% shared text
//   /vivah-muhurat/<year>       only this year and next year stay indexable
//   /events/<festival-year>     no published English content row → not indexable
//
// ONE PLACE TO REOPEN: flip a flag to true (or add a symbol to
// SWAPNA_INDEX_KEEP) and the page pages + app/sitemap.ts follow.
// USED BY: app/sitemap.ts v10.2 and the page files of the families above.
// ════════════════════════════════════════════════════════════════════════════

export const NOINDEX_FOLLOW = {
  index: false, follow: true,
  googleBot: { index: false, follow: true },
} as const;

/** Dream symbols rewritten + approved by Rohiit — the only /swapna/<symbol> pages indexed. */
export const SWAPNA_INDEX_KEEP: ReadonlySet<string> = new Set<string>([]);
export const isSwapnaSymbolIndexable = (symbolKey: string) => SWAPNA_INDEX_KEEP.has(symbolKey);

export const SWAPNA_CATEGORIES_INDEXABLE = false;
export const PANCHANG_DATES_INDEXABLE = false;
export const CITY_HUBS_INDEXABLE = false;

/** /vivah-muhurat/<year>: the current year and the next one. */
export function isVivahYearIndexable(year: number | string): boolean {
  const y = Number(year);
  const now = new Date().getFullYear();
  return Number.isFinite(y) && y >= now && y <= now + 1;
}

// ── v1.1 (19 Nov 2026) ──────────────────────────────────────────────────────
//   /compatibility/<pair>, /hi/compatibility/<pair>  288 pages from ONE template
//   /learn/<slug> + /learn hub                       134 AI-drafted pages, none with
//                                                    a recorded review by Rohiit
//   /events/<f>, /hi/<f>                             only festivals dated today..+92 days
// Pages stay LIVE for visitors (noindex, follow). Nothing is deleted.

export const COMPATIBILITY_INDEXABLE = false;

/** /learn pages rewritten + approved by Rohiit — the only /learn/<slug> pages indexed. */
export const LEARN_INDEX_KEEP: ReadonlySet<string> = new Set<string>([
  'rahu-ketu-transit-2026', // v1.2 — reviewed by Rohiit 29 Nov 2026
]);
export const isLearnIndexable = (slug: string) => LEARN_INDEX_KEEP.has(slug);
/** v1.2: the /learn hub lists every /learn page (most still noindex), so it stays
 *  noindex until Rohiit decides otherwise — no longer tied to LEARN_INDEX_KEEP. */
export const LEARN_HUB_INDEXABLE = false;

/** Festival pages are indexed only from today up to this many days ahead. */
export const FESTIVAL_INDEX_DAYS = 92;
export function isFestivalInIndexWindow(date: string | null | undefined): boolean {
  if (!date) return false;
  const d = String(date).slice(0, 10);
  const today = new Date().toISOString().slice(0, 10);
  const end = new Date(Date.now() + FESTIVAL_INDEX_DAYS * 86400000).toISOString().slice(0, 10);
  return d >= today && d <= end;
}

// END — lib/index-policy.ts v1.2 | Trikaal Vaani | Rohiit Gupta

/** v1.3 (12 Dec 2026, fresh start approved by Rohiit): city festival copies and city
 *  hubs answer 410 Gone from middleware.ts v1.3 and are never put in the sitemap. */
export const CITY_COPIES_GONE = true;
