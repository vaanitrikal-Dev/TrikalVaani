// ════════════════════════════════════════════════════════════════════════════
// 🔱 TRIKAAL VAANI — CEO PROTECTION HEADER
// ════════════════════════════════════════════════════════════════════════════
// File:     components/festival/FestivalPillar.tsx
// Version:  v3.2 (12 Dec 2026) — NO FALSE REVIEW STAMP (Rohiit: "Remove all my false review stamps")
//
// ── v3.2 ───────────────────────────────────────────────────────────────────
// All festival_content rows carry reviewed_at = 18 Oct 2026 (bulk stamp) but
// reviewed = false — Rohiit never reviewed these Gemini pages. So the footer
// "Reviewed by Rohiit Gupta", the "Last reviewed" date and the JSON-LD
// lastReviewed/reviewedBy now show ONLY when festival_content.reviewed = true
// (realReviewedAt). Footer otherwise keeps only the engine sentence.
// Also: the "Panchang for this day" link (/panchang/<date>, 410 since
// middleware v1.3) is removed, and "Coming up" lists only festivals inside the
// 92-day window (later ones answer 404). Data untouched. Nothing else changed.
//
// PREVIOUS: v3.1 (6 Nov 2026) — ONE PAGE, ALL CITIES (Rohiit's idea, approved 6 Nov 2026)
//
// ── v3.1 ───────────────────────────────────────────────────────────────────
// Google thin-content manual action (6 Nov 2026). The national page becomes the
// one strong page for every city:
//   1. "Timings across India" table gains the Puja Muhurat column (the number
//      people search for) and every row gets an anchor id = city slug, so the
//      301 from a retired city URL lands on that city's row (/events/x#hyderabad).
//   2. NEW on national pages: every published festival_city_notes row for this
//      festival is shown as its own section "<Festival> in <City>" (anchor
//      id = note-<city>), right after the timings table.
//   3. Links to a city page are used ONLY when that city page is still indexed
//      (lib/city-index-keep.ts); otherwise they point to the row on the
//      national page — never to a URL that redirects.
//   City pages that stay live render exactly as before. Nothing else changed.
//
// PREVIOUS: v3.0 (18 Oct 2026) — dated "Last reviewed" footer from festival_content.reviewed_at
//
// ── v3.0 ───────────────────────────────────────────────────────────────────
// Rohiit (18 Oct 2026): festival pages must show WHEN he last reviewed them,
// same as /blog (editorial_rulings #8 A.6). New column
// public.festival_content.reviewed_at (timestamptz, added 18 Oct 2026).
//   1. Content type gains reviewed_at (getContent already selects "*").
//   2. Footer: the existing line stays word for word; when reviewed_at is set
//      it adds " · Last reviewed: 18 Oct 2026, 3:11 PM IST" (Hindi:
//      "अंतिम समीक्षा"). NULL = footer exactly as v2.9, no date.
//   3. JSON-LD: the WebPage node gets lastReviewed + reviewedBy (founder
//      @id) only when reviewed_at is set — same rule as blog v3.3.
//   All four routes render through this file, so EN/HI national + city
//   pages all get it. Nothing else changed.
//
// PREVIOUS: v2.9 (18 Oct 2026) — site menu + Festival Calendar links
//
// ── v2.9 ───────────────────────────────────────────────────────────────────
// Rohiit (18 Oct 2026): festival pages had NO site menu — a reader who
// landed on /events/diwali-2026 could not reach anything else except by the
// browser back button. All four routes render through this file, so:
//   1. <SiteNav /> (components/layout/SiteNav.tsx v3.1) at the top; the
//      article gets pt-16 so the fixed 64px menu never covers the breadcrumb.
//   2. Breadcrumb (visible + JSON-LD): Home › Festival Calendar (/events) ›
//      [city] › festival. /events is the new hub (app/events/page.tsx v1.0).
//   3. "All festivals" link: /upcoming-events (a 301 to /panchang) → /events.
//   Nothing else changed — data, sections, schema graph, CTAs untouched.
//
// PREVIOUS: v2.8 (16 Oct 2026) — Google Discover featured image (editorial_rulings #20)
//
// ── v2.8 ───────────────────────────────────────────────────────────────────
// festival_content.hero_image (column added 16 Oct 2026) → Infobox image,
// Option A approved by Rohiit: "Key Facts" heading → image → caption → rows.
// festivalOgImage(content) is the ONE image the four routes put in og:image /
// twitter:image, and Article.image in JSON-LD uses it too. No hero = the old
// /og-default.jpg, exactly as before. Requires lib/wiki.ts v1.3 +
// components/wiki/WikiBlocks.tsx v1.1.
//
// PREVIOUS: v2.7 (27 Sep 2026) — Trikaal Vaani standard format (Wikipedia-style)
//
// ── v2.7 ───────────────────────────────────────────────────────────────────
// editorial_rulings #8 section G — same format as /blog v3.6 and /learn:
//   • Infobox (festival_content.infobox) under the direct answer
//   • Contents: every rendered H2 gets a descriptive id (lib/wiki
//     headingAnchor) and is listed in order. Ids are collected while the JSX
//     tree is built; TableOfContents is a component, so it renders after the
//     list is complete. Only sections that actually render are listed.
//   • [^n] markers in infobox, significance and katha → superscript [n]
//   • Glossary (festival_content.glossary) + numbered References with the mool
//     Sanskrit shlok (festival_content.citations; the 6 restricted granth never
//     show Sanskrit) — just before the FAQ
//   • JSON-LD: Article gains citation (Chapter/Quotation) + verified-entity
//     about/mentions; a DefinedTermSet node joins the graph.
//   Columns added 27 Sep 2026. Pages without them look as before + Contents.
//
// ── v2.6 (26 Sep 2026) — Pitra Dosh calculator CTA on Pitru Paksha + Amavasya pages
//
// ── v2.6 ───────────────────────────────────────────────────────────────────
// On pitru-paksha and every *-amavasya festival (all years, all cities, EN+HI)
// the two birth-form CTAs now point to /calculators/free-pitra-dosh-calculator:
//   (a) the mid-page box (freeCta → pitraCta)
//   (b) the first button of the solution_bridge grid (kundli → pitraBtn)
// Every other festival page is unchanged. Rule lives in isPitraFestival().
//
// ── v2.5 ───────────────────────────────────────────────────────────────────
// This component rendered ZERO structured data. Not deferred, not broken by
// next/script — never written. Because four routes share this file, that was
// 3,383 sitemap URLs (2,795 city-festival + 300 Hindi + 288 national) served
// to Google and to AI crawlers with no schema whatsoever. Verified against the
// live site on 31 Aug 2026 alongside /blog/pitra-dosh (3 tags) and
// /astrologer-delhi (3 tags), which are fine.
// See buildFestivalSchema() below for what is emitted and, just as important,
// why Event is deliberately NOT emitted.
// Nothing else in this file changed.
//
// ── WHY v2.0 ───────────────────────────────────────────────────────────────
//
// v1.x was built as a white page with grey text. The rest of trikalvaani.com
// is dark — bg-[#080B12], white body text, amber-300 headings, slate-900/40
// cards — and has been since the blog was built. A festival page dropped into
// that site read as though it came from somewhere else, and at 4,000 words of
// unbroken light-grey prose it was hard to read on its own terms too.
//
// Nothing about the data changed here. Every class in this file now comes from
// app/blog/[slug]/page.tsx, so the two are the same product:
//
//     shell      min-h-screen bg-[#080B12] text-white
//     column     mx-auto max-w-4xl px-4 py-12 md:py-16
//     h1         text-3xl md:text-4xl lg:text-5xl font-bold leading-tight
//     h2         mt-12 mb-4 text-2xl md:text-3xl font-bold text-amber-300
//     card       rounded-xl border border-amber-900/40 bg-slate-900/40 p-5
//     answer     border-amber-700/40 bg-gradient-to-br from-amber-950/50
//     cta        border-amber-700/50 bg-gradient-to-r from-amber-900/30
//     faq        collapsible rows with the + that rotates on open
//     body       text-slate-200 leading-relaxed
// Owner:    Rohiit Gupta, Chief Vedic Architect
//
// ── WHAT THIS IS ───────────────────────────────────────────────────────────
//
// The whole festival pillar page, written once, used by all four routes:
//
//     /events/{slug}                     English · national
//     /{city}/events/{slug}              English · city
//     /hi/{slug}                         Hindi   · national
//     /hi/{city}/{slug}                  Hindi   · city
//
// Those four route files are a dozen lines each. They decide the language and
// the city and hand both to this component. Everything else lives here.
//
// The alternative was four 700-line files that are 95% identical. The first
// time a section changed it would have to change in four places, and the day
// someone forgets the fourth is the day the Hindi Hyderabad page quietly
// diverges from the rest. One file cannot drift from itself.
//
// ── LANGUAGE ───────────────────────────────────────────────────────────────
//
// Two things are language-dependent and they come from different places:
//
//   prose   from festival_content, generated separately per language. The
//           Hindi row is NOT a translation — it is written from its own prompt
//           for Hindi search intent, because "करवा चौथ में क्या खाएं" is a
//           different query from "Karva Chauth fasting rules", not a
//           translation of it.
//   labels  from L below, written by hand. "Rahu Kaal" must read "राहुकाल" on
//           the Hindi page and no generator supplies that.
//
// ── URLS ───────────────────────────────────────────────────────────────────
//
// English keeps the year in the slug. Those URLs carry 27,000 impressions a
// quarter and there is no reason to break them for a theoretical gain.
//
// Hindi is new, so it gets the authority slug — no year, one URL that
// accumulates rather than restarting every January:
//
//     /hi/ganesh-chaturthi-kab-hai          not  ...-2026-kab-hai
//
// "kab-hai" is itself the query. The Hindi slug is written for how Hindi is
// searched, never the English slug with a suffix.
// ════════════════════════════════════════════════════════════════════════════

import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import SiteNav from "@/components/layout/SiteNav";
import { callVM } from "@/lib/callVM";
import CalculatorLinks from "@/components/seo/CalculatorLinks";
import { isCityPageIndexable } from "@/lib/city-index-keep"; // v3.1
import { isFestivalInIndexWindow } from "@/lib/index-policy"; // v3.2
import citiesData from "@/app/data/cities.json";
import { Infobox, TableOfContents, Glossary, References, CiteText } from "@/components/wiki/WikiBlocks";
import {
  headingAnchor, normalizeCitations, normalizeInfobox, normalizeGlossary,
  firstCiteAnchors, citationSchema, entitySchema, glossarySchema, stripCites,
  normalizeHeroImage, ogImageFor,
} from "@/lib/wiki";

export type Lang = "en" | "hi";

export type City = {
  slug: string; name: string; name_hindi: string; state: string;
  latitude: number; longitude: number; description: string;
  famous_temples: string[]; language: string;
};

export type DbFestival = {
  festival_slug: string; festival_name: string; festival_type: string | null;
  planet_ruler: string | null; date: string; year: number | null;
  geo_answer: string | null; dos: string[] | null; donts: string[] | null;
  name_hindi: string | null; muhurat: string | null; regional_note: string | null;
  deity: string | null; mantra: string | null; color: string | null;
  dosha_relief: string | null; festival_scope: string | null;
  home_states: string[] | null;
  puja_kaal: string | null;
};

// Version: v1.1 (05 Sep 2026) — asList()/asObjList() guards on every list
// field. See the note above the helpers for the live crash this fixes.
export type Content = {
  base_slug: string; page_slug: string; alt_lang_slug: string | null;
  // v2.7 — raw jsonb, normalized through lib/wiki (null until backfilled)
  citations?: unknown; infobox?: unknown; glossary?: unknown;
  // v2.8 — featured image jsonb {url, alt, caption, source, credit}
  hero_image?: unknown;
  // v3.0 — when Rohiit last reviewed this page (ISO timestamptz, null = not yet)
  reviewed_at?: string | null;
  // v3.2 — true only when Rohiit really reviewed the row (all false on 12 Dec 2026)
  reviewed?: boolean | null;
  seo_title: string | null; seo_description: string | null;
  direct_answer: string | null; quick_actions: string[] | null;
  significance: string | null;
  puja_vidhi: { step: string; detail: string }[] | null;
  puja_vidhi_short: string[] | null;
  samagri: { essential?: string[]; optional?: string[]; substitutes?: string[] } | null;
  vrat_vidhi: {
    start?: string; may_eat?: string[]; avoid?: string[]; paran?: string;
    who_should_not?: string; health_note?: string;
  } | null;
  dos_donts: { q: string; a: string }[] | null;
  common_mistakes: string[] | null;
  mantra_block: { mantra?: string; meaning?: string; count?: string; when?: string } | null;
  katha: string | null; aarti: string | null;
  upay_by_problem: { problem: string; upay: string }[] | null;
  solution_bridge: string | null;
  faqs: { q: string; a: string }[] | null;
  keywords: string[] | null;
};

// ── v1.1 SAFETY HELPERS (05 Sep 2026) ────────────────────────────────────────
// LIVE BUG this fixes: "TypeError: n.vrat_vidhi.may_eat.map is not a function"
// on /hi/[...path] — 175 crashes, 116 users, starting 28 Aug 2026. The row
// held vrat_vidhi.may_eat as a STRING instead of an array. The old guard was
//   asList(content.vrat_vidhi.may_eat).length ? ... .map(...)
// and a string HAS .length, so the guard passed and .map() threw. A throw in a
// Server Component takes the whole page down, so the reader saw an error page.
//
// Every list field on this page comes from Gemini-generated JSON, so any of
// them can arrive as a string on any future row. These helpers normalise at
// the point of use instead of trusting the type annotation:
//   asList()    - string lists. A plain string becomes a one-item list, and a
//                 string holding newlines or bullets is split into items.
//   asObjList() - object lists ({step,detail}, {q,a}, {problem,upay}). A
//                 non-array is dropped rather than guessed at, because there
//                 is no honest way to turn a bare string into {q, a}.
// Neither throws. Worst case a section renders empty, which is survivable;
// a crashed page is not.
function asList(v: unknown): string[] {
  if (Array.isArray(v)) return v.filter(x => typeof x === 'string' && x.trim()).map(x => (x as string).trim());
  if (typeof v === 'string') {
    const t = v.trim();
    if (!t) return [];
    const parts = t.split(/\r?\n+|\s*[•·]\s*/).map(x => x.replace(/^[-*\d.)\s]+/, '').trim()).filter(Boolean);
    return parts.length > 1 ? parts : [t];
  }
  return [];
}

function asObjList<T>(v: unknown): T[] {
  return Array.isArray(v) ? (v.filter(x => x && typeof x === 'object') as T[]) : [];
}

// v3.0 — same formatter as app/blog/[slug]/page.tsx: "18 Oct 2026, 3:11 PM IST".
// Null for a missing or unparseable value, so the footer then shows no date.
// v3.2 — the review date counts only when the row is really reviewed.
function realReviewedAt(c: Content | null | undefined): string | null {
  return c && c.reviewed === true && typeof c.reviewed_at === 'string' ? c.reviewed_at : null;
}

function formatReviewedIST(iso: string | null | undefined): string | null {
  if (!iso || typeof iso !== 'string') return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true,
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  // en-IN prints "Sept"; use a fixed 3-letter month so it reads "18 Oct 2026".
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = Number(
    new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', month: 'numeric' }).format(d)
  ) - 1;
  const ampm = get('dayPeriod').toUpperCase();
  return `${get('day')} ${MONTHS[monthIdx]} ${get('year')}, ${get('hour')}:${get('minute')} ${ampm} IST`;
}

export type LocalTerm = {
  local_name: string; script_name: string | null; note: string | null;
  visarjan_name: string | null;
};

/** What the festival actually looks like in one city — the researched block. */
export type CityNote = {
  heading: string | null;
  body: string;
  highlights: string[] | null;
  sources: { uri?: string; title?: string; query?: string }[] | null;
};

/** The immersion, when it falls on a day of its own. */
export type Visarjan = {
  label: string; note: string | null; kaal: string | null;
  date: string; slug: string; muhurat: string | null;
};

export type Panchang = {
  weekday: string;
  tithi: { name: string; paksha: string; ends: string | null };
  nakshatra: { name: string; pada: number; ends: string | null };
  yoga: { name: string; ends: string | null };
  karana: { name: string; ends: string | null };
  sunrise: string; sunset: string;
  rahu_kaal: string; yamaganda: string; gulika_kaal: string;
  abhijit_muhurat: string;
  /** All seven windows, returned by /panchang v2.1. Which one this festival
   *  uses is named by festivals_catalog.puja_kaal — the same mapping the
   *  engine uses to DECIDE the date, so the muhurat shown can never disagree
   *  with the reasoning printed further down the page. */
  kaal?: Record<string, string>;
};

export const SITE_URL = "https://trikalvaani.com";
export const AUTHOR_NAME = "Rohiit Gupta";
export const AUTHOR_TITLE = "Chief Vedic Architect, Trikaal Vaani";
export const OG_IMAGE = `${SITE_URL}/og-default.jpg`;

/** v2.8 — og:image / twitter:image / Article.image for one festival row:
 *  its hero image (editorial_rulings #20) when filled, else OG_IMAGE. */
export function festivalOgImage(content: Content | null): string {
  return ogImageFor(normalizeHeroImage(content?.hero_image)).url;
}

export const CITY_SLUGS = new Set([
  "delhi", "mumbai", "noida", "gurgaon", "bangalore",
  "hyderabad", "pune", "kolkata", "chennai", "ahmedabad",
]);

export const ALL_CITIES = (citiesData as { cities: City[] }).cities;

// ── Labels ──────────────────────────────────────────────────────────────────
// Written by hand, not generated. A Hindi page whose headings say "Rahu Kaal"
// in Latin script is a translated English page, and reads like one.
const L = {
  en: {
    in: (f: string, c: string) => `${f} in ${c}`,
    readOther: "हिंदी में पढ़ें →",
    timings: (f: string, c: string) => `${f} Timings for ${c}`,
    pujaMuhurat: "Puja Muhurat",
    visarjanHead: (l: string) => l,
    visarjanOn: "Immersion day",
    visarjanMuhurat: "Immersion muhurat",
    calledHere: (st: string) => `In ${st} this is called`,
    inThisCity: (f: string, c: string) => `${f} in ${c}`,
    localSources: "Researched from published sources",
    kaalName: {
      pratah: "Pratah", sangava: "Sangava", madhyahna: "Madhyahna",
      aparahna: "Aparahna", sayahna: "Sayahna", pradosh: "Pradosh",
      nishita: "Nishita",
    } as Record<string, string>,
    tithi: "Tithi", nakshatra: "Nakshatra", yogaKarana: "Yoga · Karana",
    tithiAtSunrise: "Tithi at sunrise",
    festivalTithi: "Festival tithi",
    beginsAtTime: (t: string) => `begins ${t}`,
    abhijit: "Abhijit Muhurat", rahu: "Rahu Kaal",
    yamGulika: "Yamaganda · Gulika", sunriseSunset: "Sunrise · Sunset",
    upto: "upto", pada: "Pada",
    computedFor: (c: string, la: number, lo: number) =>
      `Computed for ${c} (${la}, ${lo}) with Swiss Ephemeris, Lahiri ayanamsha. All five angas read at local sunrise.`,
    freeCta: "Free Kundli — no payment, no signup →",
    pitraCta: "Is Pitra Dosh in your Kundli? Check free — 60 sec →",
    pitraBtn: "Pitra Dosh Check — Free",
    whatToDo: (f: string) => `What to do on ${f}`,
    shortLink: "Short of time? → 5-minute puja vidhi",
    howDate: "How this date was determined",
    howDateFoot:
      "Computed by Trikaal Vaani from Swiss Ephemeris and the classical nirnaya rules — Nirnaya Sindhu, Dharma Sindhu, and the Report of the Calendar Reform Committee. Not copied from another calendar.",
    acrossIndia: (f: string) => `${f} timings across India`,
    city: "City", sunrise: "Sunrise",
    whyObserved: (f: string) => `Why ${f} is observed`,
    pujaVidhi: (f: string) => `${f} Puja Vidhi`,
    fiveMin: "5-minute version",
    samagri: (f: string) => `${f} Puja Samagri`,
    essential: "Essential", optional: "Optional",
    substitutes: "If something is unavailable",
    vrat: (f: string) => `${f} Vrat Vidhi`,
    beginsAt: "When it begins", mayEat: "May be eaten", avoid: "To be avoided",
    paran: "Paran", whoNot: "Who traditionally does not fast",
    allowed: (f: string) => `${f}: what is allowed and what is not`,
    dos: "Do's", donts: "Don'ts",
    mistakes: "Common mistakes",
    mantra: "Mantra", katha: (f: string) => `${f} Katha`, aarti: "Aarti",
    upay: (f: string) => `${f} upay, by what you are facing`,
    personal: (f: string) => `Is ${f} significant for you personally?`,
    kundli: "Personal Kundli — ₹51", milan: "Kundali Milan",
    hastrekha: "Hastrekha", swapna: "Swapna Shastra",
    faqHead: (f: string, c: string) => `${f} in ${c} — frequently asked`,
    comingUp: (c: string) => `Coming up in ${c}`,
    explore: "Explore More",
    panchangFor: (c: string) => `Panchang for ${c}`,
    allIndia: (f: string) => `${f} (All-India)`,
    panchangDay: "Panchang for this day", allFestivals: "All festivals",
    calendar: "Festival Calendar",
    footer: "Dates and timings computed by Trikaal Vaani's own engine.",
    reviewedBy: ` Reviewed by ${AUTHOR_NAME}, ${AUTHOR_TITLE}.`, // v3.2 — only when reviewed
    lastReviewed: "Last reviewed",
    knownAs: (st: string, f: string) => `In ${st}, ${f} is known as`,
  },
  hi: {
    in: (f: string, c: string) => `${c} में ${f}`,
    readOther: "Read in English →",
    timings: (f: string, c: string) => `${c} के लिए ${f} का समय`,
    pujaMuhurat: "पूजा मुहूर्त",
    visarjanHead: (l: string) => l,
    visarjanOn: "विसर्जन का दिन",
    visarjanMuhurat: "विसर्जन मुहूर्त",
    calledHere: (st: string) => `${st} में इसे कहते हैं`,
    inThisCity: (f: string, c: string) => `${c} में ${f}`,
    localSources: "प्रकाशित स्रोतों से",
    kaalName: {
      pratah: "प्रातः", sangava: "संगव", madhyahna: "मध्याह्न",
      aparahna: "अपराह्न", sayahna: "सायाह्न", pradosh: "प्रदोष",
      nishita: "निशीथ",
    } as Record<string, string>,
    tithi: "तिथि", nakshatra: "नक्षत्र", yogaKarana: "योग · करण",
    tithiAtSunrise: "सूर्योदय की तिथि",
    festivalTithi: "पर्व की तिथि",
    beginsAtTime: (t: string) => `${t} से`,
    abhijit: "अभिजित मुहूर्त", rahu: "राहुकाल",
    yamGulika: "यमगंड · गुलिक", sunriseSunset: "सूर्योदय · सूर्यास्त",
    upto: "तक", pada: "पाद",
    computedFor: (c: string, la: number, lo: number) =>
      `${c} (${la}, ${lo}) के लिए स्विस एफ़ेमेरिस और लाहिड़ी अयनांश से गणना। पाँचों अंग स्थानीय सूर्योदय पर।`,
    freeCta: "मुफ़्त कुंडली — कोई भुगतान नहीं, कोई साइनअप नहीं →",
    pitraCta: "क्या आपकी कुंडली में पितृ दोष है? फ्री जाँचें — 60 सेकंड →",
    pitraBtn: "पितृ दोष जाँच — फ्री",
    whatToDo: (f: string) => `${f} पर क्या करें`,
    shortLink: "समय कम है? → 5-मिनट पूजा विधि",
    howDate: "यह तारीख कैसे तय हुई",
    howDateFoot:
      "त्रिकाल वाणी द्वारा स्विस एफ़ेमेरिस और शास्त्रीय निर्णय नियमों से गणना — निर्णय सिंधु, धर्म सिंधु, और कैलेंडर रिफ़ॉर्म कमेटी की रिपोर्ट। किसी अन्य पंचांग से नकल नहीं।",
    acrossIndia: (f: string) => `भारत भर में ${f} का समय`,
    city: "शहर", sunrise: "सूर्योदय",
    whyObserved: (f: string) => `${f} क्यों मनाया जाता है`,
    pujaVidhi: (f: string) => `${f} पूजा विधि`,
    fiveMin: "5-मिनट विधि",
    samagri: (f: string) => `${f} पूजा सामग्री`,
    essential: "आवश्यक", optional: "वैकल्पिक",
    substitutes: "अगर कुछ उपलब्ध न हो",
    vrat: (f: string) => `${f} व्रत विधि`,
    beginsAt: "व्रत कब शुरू करें", mayEat: "क्या खा सकते हैं",
    avoid: "क्या नहीं खाना चाहिए",
    paran: "पारण", whoNot: "किन्हें परंपरागत रूप से व्रत नहीं रखना चाहिए",
    allowed: (f: string) => `${f}: क्या करें और क्या न करें`,
    dos: "क्या करें", donts: "क्या न करें",
    mistakes: "आम गलतियाँ",
    mantra: "मंत्र", katha: (f: string) => `${f} कथा`, aarti: "आरती",
    upay: (f: string) => `आपकी समस्या के अनुसार ${f} के उपाय`,
    personal: (f: string) => `क्या ${f} आपके लिए विशेष है?`,
    kundli: "व्यक्तिगत कुंडली — ₹51", milan: "कुंडली मिलान",
    hastrekha: "हस्तरेखा", swapna: "स्वप्न शास्त्र",
    faqHead: (f: string, c: string) => `${c} में ${f} — अक्सर पूछे जाने वाले सवाल`,
    comingUp: (c: string) => `${c} में आने वाले त्योहार`,
    explore: "और देखें",
    panchangFor: (c: string) => `${c} का पंचांग`,
    allIndia: (f: string) => `${f} (पूरे भारत)`,
    panchangDay: "इस दिन का पंचांग", allFestivals: "सभी त्योहार",
    calendar: "त्योहार कैलेंडर",
    footer: "तारीख और समय की गणना त्रिकाल वाणी के अपने इंजन से।",
    reviewedBy: ` समीक्षा: ${AUTHOR_NAME}, ${AUTHOR_TITLE}।`, // v3.2 — only when reviewed
    lastReviewed: "अंतिम समीक्षा",
    knownAs: (st: string, f: string) => `${st} में ${f} को कहा जाता है`,
  },
} as const;

export const labels = (lang: Lang) => L[lang];

// ── Data ────────────────────────────────────────────────────────────────────

/**
 * Supabase client whose reads expire.
 *
 * ── THE BUG THIS FIXES ─────────────────────────────────────────────────────
 *
 * Next.js 13's App Router caches every fetch() FOREVER by default, and
 * supabase-js is built on fetch. So a query that returned nothing once
 * returned nothing for good, no matter what changed in the database.
 *
 * Found on 1 Sep 2026. /hyderabad/events/ganesh-chaturthi-2026 refused to show
 * its city note while /kolkata/events/durga-puja-2026 showed its own. Both
 * rows were published and identical in shape. The difference was history: the
 * Hyderabad page had been opened repeatedly BEFORE the notes were published,
 * so its query cached an empty result, while the Kolkata page was first opened
 * after. The page was fine; the cache was holding a snapshot of a moment when
 * the data did not exist yet.
 *
 * This was never limited to city notes. Every read in this file — content,
 * local terms, catalog timings, upcoming festivals — was frozen the first time
 * it ran, which means a correction made in Supabase might never have reached
 * the page at all.
 *
 * An hour is well inside the page's own 24-hour revalidate and short enough
 * that a fix made in the database is visible the same morning.
 */
function supa() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: { persistSession: false },
      global: {
        fetch: (url: RequestInfo | URL, opts?: RequestInit) =>
          fetch(url, { ...opts, next: { revalidate: 3600 } } as RequestInit),
      },
    }
  );
}

const FESTIVAL_COLUMNS =
  "festival_slug,festival_name,festival_type,planet_ruler,date,year,geo_answer," +
  "dos,donts,name_hindi,muhurat,regional_note,deity,mantra,color,dosha_relief," +
  "festival_scope,home_states";

/** festivals_master has no puja_kaal — it lives on the catalog, once, because
 *  it does not change between years. Fetched alongside. */
/**
 * The immersion day, its date and its muhurat.
 *
 * Ganesh Chaturthi is installed on one day and immersed ten days later on
 * Anant Chaturdashi; Durga Puja is immersed on Vijayadashami. Both dates come
 * from festivals_master, so the immersion is computed by the same engine as
 * the festival and cannot drift from it.
 *
 * The concept was absent from the schema, the prompt and the page until
 * 28 Aug 2026, while Search Console showed 810 impressions and zero clicks on
 * nimajjanam and visarjan queries for Ganesh Chaturthi alone. The page ranked
 * for every one of them without containing the word.
 */
export async function getVisarjan(
  base: string, lat: number, lon: number, cityName: string
): Promise<Visarjan | null> {
  try {
    const { data: cat } = await supa().from("festivals_catalog")
      .select("visarjan_slug,visarjan_kaal,visarjan_note,visarjan_label")
      .eq("base_slug", base).single();
    if (!cat?.visarjan_slug) return null;

    const today = new Date().toISOString().slice(0, 10);
    const { data: rows } = await supa().from("festivals_master")
      .select("festival_slug,date")
      .like("festival_slug", `${cat.visarjan_slug}-%`)
      .gte("date", today).order("date").limit(1);
    const row = rows?.[0];
    if (!row) return null;

    // Its muhurat, in the city being viewed — not the festival's own.
    const p = await getPanchang(row.date, lat, lon, cityName);
    const muhurat = (cat.visarjan_kaal && p?.kaal?.[cat.visarjan_kaal]) || null;

    return {
      label: cat.visarjan_label || "Visarjan",
      note: cat.visarjan_note ?? null,
      kaal: cat.visarjan_kaal ?? null,
      date: row.date, slug: row.festival_slug, muhurat,
    };
  } catch { return null; }
}

/**
 * The city block: Khairatabad and Tank Bund for Hyderabad, Lalbaugcha Raja for
 * Mumbai, Golu for Chennai.
 *
 * Written with Google Search grounding — the one place in this codebase that
 * uses it. Every other generated field comes from the engine, which is more
 * reliable than the festival web. This is the opposite case: "what happens in
 * Hyderabad on Ganesh Chaturthi" is not in any ephemeris, and a model asked to
 * recall it unaided will put a real temple in the wrong city.
 *
 * is_published gates rendering and defaults false. A grounded claim is better
 * sourced than a recalled one, but the web is wrong too, and this is the
 * section whose entire value is being right about a place.
 */
export async function getCityNote(
  base: string, citySlug: string, lang: Lang
): Promise<CityNote | null> {
  try {
    const { data } = await supa().from("festival_city_notes")
      .select("heading,body,highlights,sources")
      .eq("base_slug", base).eq("city_slug", citySlug).eq("lang", lang)
      .eq("is_published", true).limit(1);
    return (data && (data[0] as CityNote)) || null;
  } catch { return null; }
}

/** v3.1 — every published city note of one festival, for the national page. */
export async function getAllCityNotes(
  base: string, lang: Lang
): Promise<(CityNote & { city_slug: string })[]> {
  try {
    const { data } = await supa().from("festival_city_notes")
      .select("city_slug,heading,body,highlights,sources")
      .eq("base_slug", base).eq("lang", lang).eq("is_published", true);
    return (data as (CityNote & { city_slug: string })[]) ?? [];
  } catch { return []; }
}

/** v3.1 — link to a city page only while it is indexed; else to its row on the national page. */
export function cityFestivalHref(
  lang: Lang, citySlug: string, enSlug: string, hiSlug: string | null
): string {
  const cityPath = festivalHref(lang, citySlug, enSlug, hiSlug);
  if (isCityPageIndexable(cityPath)) return cityPath;
  return `${festivalHref(lang, null, enSlug, hiSlug)}#${citySlug}`;
}

/**
 * The kaal this festival's rite falls in, and the tithi that defines it.
 *
 * Both live on festivals_catalog because neither changes between years, and
 * both are fetched together because the timing table needs them together —
 * see the "festival tithi" row below for why the second one matters.
 */
async function getCatalogTiming(base: string): Promise<{ kaal: string | null; tithi: string | null }> {
  try {
    const { data } = await supa().from("festivals_catalog")
      .select("puja_kaal,defining_tithi").eq("base_slug", base).single();
    return {
      kaal: (data?.puja_kaal as string) ?? null,
      tithi: (data?.defining_tithi as string) ?? null,
    };
  } catch { return { kaal: null, tithi: null }; }
}

/**
 * The tithi a festival is named for, pulled out of its defining_tithi string.
 *
 *   "Ashwin Shukla Dashami"                  -> "Dashami"
 *   "Kartik Amavasya"                        -> "Amavasya"
 *   "Ashwin Shukla Dashami (Vijayadashami)"  -> "Dashami"
 *
 * The parenthetical matters: several catalog rows carry the festival's popular
 * name in brackets, and taking the last word verbatim printed
 * "(Vijayadashami) begins 12:50" on the Dussehra page and "Shashthi)" on Durga
 * Puja. Strip the bracket first, then take the last word.
 */
function festivalTithiName(defining: string | null): string | null {
  if (!defining) return null;
  const cleaned = defining.replace(/\([^)]*\)/g, " ").trim();
  const last = cleaned.split(/\s+/).filter(Boolean).pop();
  return last || null;
}

export const baseSlug = (s: string) => s.replace(/-20\d\d$/, "");

// v2.6 — Pitru Paksha + Amavasya pages send the visitor to the Pitra Dosh calculator.
export const PITRA_CALC_HREF = "/calculators/free-pitra-dosh-calculator";
export const isPitraFestival = (base: string) =>
  base === "pitru-paksha" || base.includes("amavasya");

/** English routes carry the year; Hindi routes carry an authority slug. Both
 *  resolve through festival_content, which stores each side's page_slug. */
export async function resolveFestival(slug: string, lang: Lang) {
  const db = supa();

  if (lang === "en") {
    const { data } = await db.from("festivals_master")
      .select(FESTIVAL_COLUMNS).eq("festival_slug", slug).single();
    return (data as DbFestival) || null;
  }

  // Hindi slug has no year. Find the content row, then the NEXT occurrence of
  // that festival — so /hi/ganesh-chaturthi-kab-hai answers with September 2026
  // today and September 2027 once this year's has passed. The URL never ages.
  const { data: c } = await db.from("festival_content")
    .select("base_slug").eq("page_slug", slug).eq("lang", "hi").single();
  if (!c) return null;
  const today = new Date().toISOString().slice(0, 10);
  const { data } = await db.from("festivals_master")
    .select(FESTIVAL_COLUMNS)
    .like("festival_slug", `${c.base_slug}-%`)
    .gte("date", today).order("date").limit(1);
  return ((data && data[0]) as DbFestival) || null;
}

export async function getContent(base: string, lang: Lang): Promise<Content | null> {
  try {
    const { data } = await supa().from("festival_content").select("*")
      .eq("base_slug", base).eq("lang", lang).eq("is_published", true).single();
    return (data as Content) || null;
  } catch { return null; }
}

/**
 * The local name in this state — Vinayaka Chavithi, Dasara.
 *
 * verified = true is required and that filter is the whole point. A wrong
 * religious term costs more authority than a missing one wins traffic, so
 * unverified rows sit in the table and never reach a page. Three rows are
 * deliberately held back today, each with its reason recorded on the row.
 */
export async function getLocalTerm(base: string, state: string): Promise<LocalTerm | null> {
  try {
    const { data } = await supa().from("festival_local_terms")
      .select("local_name,script_name,note,visarjan_name")
      .eq("base_slug", base).eq("state", state).eq("verified", true).limit(1);
    return (data && (data[0] as LocalTerm)) || null;
  } catch { return null; }
}

/**
 * Every clock time on the page, for THIS city's coordinates.
 *
 * Null on any failure, and the caller renders nothing rather than something.
 * Between 4 June and 28 Aug 2026 ten city panchang pages served Delhi's
 * numbers under their own name, because a fallback looked better than a gap.
 * It is not better. A missing table is a gap; a wrong muhurat is somebody
 * doing their puja at the wrong hour.
 */
export async function getPanchang(
  date: string, lat: number, lon: number, city: string
): Promise<Panchang | null> {
  try {
    const q = new URLSearchParams({ date, lat: String(lat), lon: String(lon), city });
    // One hour, not one day.
    //
    // The page itself is ISR-cached for 24h, so a 24h fetch cache underneath it
    // adds nothing and can outlive an engine change. On 1 Sep 2026 the Ganesh
    // Chaturthi page showed no Puja Muhurat row: its /panchang call for 14 Sep
    // had been cached before daily.py v2.1 started returning the kaal windows,
    // and the stale response was then frozen into the page's own cache. The
    // visarjan call for 25 Sep, made after v2.1, had the windows and rendered
    // fine — the same page, two calls, two ages.
    //
    // An inner cache should never be older than the thing wrapping it.
    const res = await callVM(`/panchang?${q.toString()}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    return (await res.json()) as Panchang;
  } catch { return null; }
}

export async function getUpcoming(exclude: string, limit = 8) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const { data } = await supa().from("festivals_master")
      .select("festival_slug,festival_name,date,festival_scope,home_states")
      .gte("date", today).neq("festival_slug", exclude).order("date").limit(limit);
    return (data ?? []) as Pick<DbFestival,
      "festival_slug" | "festival_name" | "date" | "festival_scope" | "home_states">[];
  } catch { return []; }
}

/**
 * Title, description and keyword set for one city page.
 *
 * ── WHY THIS IS COMPOSED HERE AND NOT GENERATED ────────────────────────────
 *
 * Gemini writes ONE prose row per festival per language, which is correct — the
 * puja vidhi does not differ between Mumbai and Hyderabad, and generating it
 * eleven times would cost eleven times as much to produce eleven near-identical
 * pages.
 *
 * But I treated the SEO title and description as prose and let them come from
 * that same city-agnostic row. They are not prose. Measured on the live
 * Hyderabad page, 28 Aug 2026:
 *
 *     title        "...Ganesh Chaturthi 2026 ... — Hyderabad"   city, no state
 *     description  "Find the exact date and computed local
 *                   muhurat for Ganesh Chaturthi 2026..."       neither
 *
 * Against Search Console for that one festival:
 *
 *     ganesh chaturthi 2026 in telangana          112 impressions, 0 clicks
 *     vinayaka chavithi 2026 in telangana         106
 *     vinayaka chavithi 2026 hyderabad             82
 *     when is ganesh chaturthi in 2026 in telangana 78
 *
 * The page ranks for those and the description it shows them contains neither
 * the state nor the name they used. Composing costs nothing, cannot drift from
 * the truth, and needs no model call — the city, the state and the verified
 * local term are all already in hand at render time.
 */
// ════════════════════════════════════════════════════════════════════════════
// TITLE + META CONFIG — v5.0 (5 Sep 2026)
//
// Why this block exists. Measured on the live Hyderabad page, 5 Sep 2026, the
// rendered title was:
//
//   "Ganesh Chaturthi 2026: Date, Puja Vidhi & Muhurat — Vinayaka Chavithi,
//    Hyderabad | Trikaal Vaani"                                    96 chars
//
// Google cuts at roughly 60. The city — the only reason 3,083 of these pages
// exist — never reached the SERP, and the promise on offer was the date, which
// the AI Overview has already answered above the result. GSC: 0.25% CTR.
//
// So the title is now composed to a hard ceiling with the city held early and
// the promise moved onto what a snippet cannot answer: muhurat, vidhi, samagri.
// ════════════════════════════════════════════════════════════════════════════

/** Hard ceilings. Google truncates on pixel width, ~580px. Devanagari runs
 *  wider per character than Latin, so Hindi gets the lower number. */
const TITLE_MAX_EN = 58;
const TITLE_MAX_HI = 48;

/** The brand is NOT appended on event pages. "| Trikaal Vaani" costs 16 of the
 *  58 characters available and would push the city back out of the visible
 *  title, which is the exact fault being fixed here. Flip to true to restore
 *  it site-wide on events; nothing else needs changing. */
const TITLE_BRAND = false;
const BRAND = " | Trikaal Vaani";

/** The five angles. Change ANGLE on the next line and every event page on the
 *  site moves together. Longest wording first in each array — the builder
 *  steps down the list until one fits the ceiling. */
type Angle = "speed" | "authority" | "myth" | "benefit" | "hinglish";
const ANGLE: Angle = "benefit";

const ANGLE_TEXT: Record<Angle, { en: string[]; hi: string[] }> = {
  speed: {
    en: ["Live Muhurat & Puja Vidhi", "Live Muhurat & Vidhi", "Live Muhurat"],
    hi: ["लाइव मुहूर्त और पूजा विधि", "लाइव मुहूर्त और विधि", "लाइव मुहूर्त"],
  },
  authority: {
    en: ["Shubh Muhurat & Puja Vidhi", "Shubh Muhurat & Vidhi", "Shubh Muhurat"],
    hi: ["शुभ मुहूर्त और पूजा विधि", "शुभ मुहूर्त और विधि", "शुभ मुहूर्त"],
  },
  myth: {
    en: ["Puja Vidhi & Common Mistakes", "Vidhi & Common Mistakes", "Puja Vidhi"],
    hi: ["पूजा विधि और आम गलतियाँ", "विधि और आम गलतियाँ", "पूजा विधि"],
  },
  benefit: {
    en: ["Muhurat, Vidhi & Samagri", "Muhurat & Puja Vidhi", "Muhurat & Vidhi"],
    hi: ["मुहूर्त, विधि और सामग्री", "मुहूर्त और पूजा विधि", "मुहूर्त और विधि"],
  },
  hinglish: {
    en: ["Muhurat, Vidhi & Upay", "Muhurat & Upay", "Muhurat"],
    hi: ["मुहूर्त, पूजा विधि और उपाय", "मुहूर्त और उपाय", "मुहूर्त"],
  },
};

/** Google truncates descriptions on pixel width, not character count.
 *  Devanagari runs wider per character, so Hindi is held to a lower ceiling —
 *  padding a Hindi description out to 155 would get it cut mid-sentence. */
const DESC_MAX_EN = 155;
const DESC_MAX_HI = 145;

/** First candidate that fits. Last one is trimmed rather than dropped, so this
 *  always returns something — a festival with an unusually long name still
 *  gets a title, just a shorter one. */
function fitTitle(candidates: string[], max: number): string {
  for (const c of candidates) if (c.length <= max) return c;
  return candidates[candidates.length - 1].slice(0, max).trimEnd();
}

/** Base sentence, then any optional clauses that fit, then ONE filler chosen
 *  from alternatives longest-first, then the CTA.
 *
 *  The filler is alternatives rather than more additive clauses because two
 *  clauses both offering the samagri list read like padding. The CTA is never
 *  dropped — a description without one is what this standard exists to stop —
 *  so a clause gives way for it instead.
 *
 *  Order matters: the verified local name goes in `extras`, ahead of the
 *  filler, because "vinayaka chavithi hyderabad" is a query the page already
 *  ranks for and a generic samagri line is not. */
function assembleDesc(base: string, extras: string[], fillers: string[], cta: string, max: number): string {
  let out = base;
  for (const e of extras) {
    if (e && (out + e + cta).length <= max) out += e;
  }
  for (const fl of fillers) {
    if ((out + fl + cta).length <= max) { out += fl; break; }
  }
  out += cta;
  return out.length > max ? out.slice(0, max - 1).trimEnd() + "…" : out;
}

export function buildMeta(opts: {
  lang: Lang; festival: DbFestival; city: City | null;
  content: Content | null; local: LocalTerm | null; visarjan?: Visarjan | null;
}) {
  const { lang, festival: f, city, content, local, visarjan } = opts;
  const hi = lang === "hi";
  // festival_name already carries the year ("Ganesh Chaturthi 2026"), so it is
  // stripped here and re-added once by the ladder below. Without this the
  // title reads "Ganesh Chaturthi 2026 Hyderabad 2026".
  const name = (hi && f.name_hindi ? f.name_hindi : f.festival_name)
    .replace(/\s*(19|20)\d{2}\s*$/, "").trim();
  const place = city ? (hi ? city.name_hindi : city.name) : null;
  const alsoCalled = local?.local_name ?? null;
  const year = f.year ? String(f.year) : "";

  // ── TITLE ────────────────────────────────────────────────────────────────
  // The festival name leads, not the verified local name. "Vinayaka Chavithi
  // Hyderabad" would win Telangana and lose every searcher who typed the
  // national name, and there is no per-city query data to justify that trade.
  // The local name stays in the description, where there is room for both.
  const max = (hi ? TITLE_MAX_HI : TITLE_MAX_EN) - (TITLE_BRAND ? BRAND.length : 0);
  const angles = ANGLE_TEXT[ANGLE][hi ? "hi" : "en"];

  let title: string;
  if (place) {
    const head = `${name} ${place}`;
    const candidates: string[] = [];
    // Year kept as long as possible — "ganesh chaturthi 2026 hyderabad" is how
    // the query is actually typed. Angle wording is what gives way first.
    if (year) for (const a of angles) candidates.push(`${head} ${year} — ${a}`);
    for (const a of angles) candidates.push(`${head} — ${a}`);
    if (year) candidates.push(`${head} ${year}`);
    candidates.push(head);
    title = fitTitle(candidates, max);
  } else {
    // National page. The hand-written row title wins when it fits, because a
    // human wrote it for that festival; the ladder is only a fallback.
    const authored = content?.seo_title ?? null;
    if (authored && authored.length <= max) {
      title = authored;
    } else {
      const stem = year ? `${name} ${year}` : name;
      title = fitTitle([...angles.map(a => `${stem} — ${a}`), stem, name], max);
    }
  }
  if (TITLE_BRAND) title += BRAND;

  // ── DESCRIPTION ──────────────────────────────────────────────────────────
  // Intent confirmed in the first sentence, the verified local name kept
  // ahead of any generic clause, exactly one CTA at the end.
  const dmax = hi ? DESC_MAX_HI : DESC_MAX_EN;
  let description: string;
  if (place && city) {
    if (hi) {
      description = assembleDesc(
        `${place} में ${name} ${year} — सटीक मुहूर्त, पूजा विधि और व्रत नियम।`,
        [
          alsoCalled ? ` ${city.state} में इसे ${alsoCalled} कहते हैं।` : "",
          local?.visarjan_name ? ` ${local.visarjan_name} का समय भी।` : "",
        ],
        [" सामग्री सूची, उपाय और शहरवार समय भी।", " सामग्री सूची और उपाय भी।", " सामग्री सूची भी।"],
        ` ${place} का समय अभी देखें।`,
        dmax,
      );
    } else {
      description = assembleDesc(
        `${name} ${year} in ${place}, ${city.state}: exact muhurat, full puja vidhi and vrat rules.`,
        [
          alsoCalled ? ` Known as ${alsoCalled} here.` : "",
          local?.visarjan_name ? ` ${local.visarjan_name} timing too.` : "",
        ],
        [" Samagri list, upay and city-wise timings.", " Samagri list and upay included.", " Samagri list too."],
        ` Open ${place} timings.`,
        dmax,
      );
    }
  } else {
    const authored = content?.seo_description ?? null;
    if (authored && authored.length <= dmax) {
      description = authored;
    } else if (hi) {
      description = assembleDesc(
        `${name} ${year} की सटीक तिथि, शुभ मुहूर्त, पूजा विधि और व्रत नियम।`,
        [],
        [" सामग्री सूची, उपाय और शहरवार समय भी।", " सामग्री सूची और उपाय भी।"],
        ` अपने शहर का मुहूर्त देखें।`,
        dmax,
      );
    } else {
      description = assembleDesc(
        `${name} ${year}: exact tithi, shubh muhurat, full puja vidhi and vrat rules.`,
        [],
        [" Samagri list, upay and city-wise timings.", " Samagri list and upay included."],
        ` Check your city's muhurat now.`,
        dmax,
      );
    }
  }

  // ── KEYWORDS ─────────────────────────────────────────────────────────────
  // Unchanged from v4.1. Mechanical, so it cannot be wrong.
  const base = content?.keywords ?? [];
  const keywords = new Set(base);
  if (city) {
    const cityForms = [city.name, city.slug, city.state];
    for (const k of base.slice(0, 12)) {
      for (const cf of cityForms) keywords.add(`${k} ${cf}`);
    }
    for (const cf of cityForms) {
      keywords.add(`${f.festival_name} ${cf}`);
      keywords.add(`${f.festival_name} ${f.year ?? ""} ${cf}`.replace(/\s+/g, " ").trim());
      if (alsoCalled) {
        keywords.add(`${alsoCalled} ${cf}`);
        keywords.add(`${alsoCalled} ${f.year ?? ""} ${cf}`.replace(/\s+/g, " ").trim());
      }
    }
  }
  if (alsoCalled) keywords.add(alsoCalled);

  return { title, description, keywords: Array.from(keywords).slice(0, 60) };
}


/** Where a festival lives, in either language. One place, so the four routes
 *  and the hreflang tags can never disagree about it. */
export function festivalHref(
  lang: Lang, citySlug: string | null, enSlug: string, hiSlug: string | null
) {
  if (lang === "en") {
    return citySlug ? `/${citySlug}/events/${enSlug}` : `/events/${enSlug}`;
  }
  const s = hiSlug ?? enSlug;
  return citySlug ? `/hi/${citySlug}/${s}` : `/hi/${s}`;
}

// ── JSON-LD (v2.5) ──────────────────────────────────────────────────────────
//
// Until v2.5 this component emitted NO structured data at all. Not broken,
// not deferred — simply never written. Verified on the live site 31 Aug 2026:
// /events/janmashtami-2026, /delhi/events/janmashtami-2026 and
// /hi/janmashtami-kab-hai each served ZERO <script type="application/ld+json">
// tags, while /blog/pitra-dosh served 3 and /astrologer-delhi served 3.
// Four routes feed this component, so that is 3,383 sitemap URLs — the single
// largest structured-data gap on the site.
//
// WHAT IS EMITTED, and why each one:
//   Article        — the page is a written guide; safe and always valid.
//   BreadcrumbList — mirrors the visible breadcrumb already rendered below.
//   FAQPage        — only when content.faqs exists. These pages rank for
//                    "kab hai" queries and the FAQ is where that answer lives.
//   HowTo          — only when content.puja_vidhi exists. A puja vidhi with
//                    {step, detail} pairs is literally a HowTo; nothing is
//                    invented, the steps are the ones already on the page.
//
// WHAT IS DELIBERATELY NOT EMITTED — Event.
//   Event is the obvious candidate for a festival page and it is tempting.
//   It is not emitted because Google's Event rich result expects a real
//   occurrence with a location and, ideally, offers. A national festival
//   observed at home has no venue, and a city page's "location" would be the
//   whole city, which is not where the event happens either. Emitting Event
//   without a defensible location earns Search Console warnings and no rich
//   result, which is worse than emitting nothing.
//   If the CEO wants Event, the honest version needs a real venue — e.g. a
//   named temple from City.famous_temples with its address — and should be
//   limited to city pages. That is a separate decision, not a default.
//
// Language is set from `lang`, so the Hindi pages declare hi-IN rather than
// inheriting en-IN, and each page self-canonicalises to its own route.
function buildFestivalSchema(opts: {
  lang: Lang;
  url: string;
  name: string;
  placeName: string;
  festival: DbFestival;
  content: Content | null;
  city: City | null;
  pretty: string;
}) {
  const { lang, url, name, placeName, festival, content, city, pretty } = opts;
  const inLanguage = lang === "hi" ? "hi-IN" : "en-IN";
  const headline = content?.seo_title || `${name} — ${placeName}`;
  const description =
    content?.seo_description || content?.direct_answer || festival.geo_answer || headline;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline,
      description,
      inLanguage,
      datePublished: festival.date,
      dateModified: new Date().toISOString().split("T")[0],
      mainEntityOfPage: {
        "@type": "WebPage", "@id": url,
        // v3.0/v3.2: only when Rohiit has actually reviewed the page (reviewed = true)
        ...(realReviewedAt(content) && formatReviewedIST(realReviewedAt(content))
          ? { lastReviewed: realReviewedAt(content), reviewedBy: { "@id": `${SITE_URL}/#rohiit-gupta` } }
          : {}),
      },
      author: {
        "@type": "Person",
        "@id": `${SITE_URL}/#rohiit-gupta`,
        name: AUTHOR_NAME,
        jobTitle: "Chief Vedic Architect",
        url: `${SITE_URL}/founder`,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Trikaal Vaani",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
      },
      image: [festivalOgImage(content)], // v2.8
      about: [
        { "@type": "Thing", name },
        ...(festival.deity ? [{ "@type": "Thing", name: festival.deity }] : []),
        ...(city ? [{ "@type": "City", name: city.name }] : []),
      ],
      ...(asList(content?.keywords).length ? { keywords: asList(content?.keywords).join(", ") } : {}),
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", ".geo-direct-answer"],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        // v2.9 — the festival hub
        { "@type": "ListItem", position: 2, name: lang === "hi" ? "त्योहार कैलेंडर" : "Festival Calendar", item: `${SITE_URL}/events` },
        ...(city
          ? [{ "@type": "ListItem", position: 3, name: city.name, item: `${SITE_URL}/${city.slug}/panchang` }]
          : []),
        { "@type": "ListItem", position: city ? 4 : 3, name, item: url },
      ],
    },
  ];

  if (asObjList<{ q: string; a: string }>(content?.faqs).length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage,
      mainEntity: asObjList<{ q: string; a: string }>(content.faqs).map((q) => ({
        "@type": "Question",
        name: q.q,
        acceptedAnswer: { "@type": "Answer", text: q.a },
      })),
    });
  }

  if (asObjList<{ step: string; detail: string }>(content?.puja_vidhi).length) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: lang === "hi" ? `${name} पूजा विधि` : `${name} Puja Vidhi`,
      description:
        lang === "hi"
          ? `${name} की पूजा कैसे करें — चरण दर चरण विधि।`
          : `How to perform ${name} puja, step by step.`,
      inLanguage,
      step: asObjList<{ step: string; detail: string }>(content.puja_vidhi).map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.step,
        text: s.detail,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

// ── The page ────────────────────────────────────────────────────────────────

export default async function FestivalPillar(
  { festival, city, lang }: { festival: DbFestival; city: City | null; lang: Lang }
) {
  const t = labels(lang);
  const f = festival;
  const base = baseSlug(f.festival_slug);
  const pitra = isPitraFestival(base);

  const [content, local, panchang, upcoming, catTiming, visarjan, cityNote, allNotes] = await Promise.all([
    getContent(base, lang),
    city ? getLocalTerm(base, city.state) : Promise.resolve(null),
    city ? getPanchang(f.date, city.latitude, city.longitude, city.name)
         : getPanchang(f.date, 28.6139, 77.209, "New Delhi"),
    getUpcoming(f.festival_slug),
    getCatalogTiming(base),
    getVisarjan(base, city?.latitude ?? 28.6139, city?.longitude ?? 77.209,
                city?.name ?? "New Delhi"),
    city ? getCityNote(base, city.slug, lang) : Promise.resolve(null),
    city ? Promise.resolve([] as (CityNote & { city_slug: string })[]) : getAllCityNotes(base, lang), // v3.1
  ]);

  // Other cities where this festival is in scope, each with its own timings.
  const pujaKaal = catTiming.kaal;

  // ── THE TITHI ROW, AND WHY THERE ARE TWO OF THEM ──────────────────────────
  //
  // A panchang states the tithi at sunrise. That is correct and it is the
  // convention every printed almanac follows. On a festival page it reads as
  // an error:
  //
  //     Dussehra page          Tithi: Navami      (Dussehra is Dashami)
  //     Ganesh Chaturthi page  Tithi: Tritiya     (it is Chaturthi)
  //
  // Both were right. On 20 Oct sunrise falls in Navami and Dashami begins at
  // 12:50; the festival is fixed by Dashami pervading aparahna, not by the
  // sunrise tithi. But a reader who came for Dussehra and is shown "Navami"
  // concludes the site is broken, and they are not being unreasonable.
  //
  // So the row is labelled honestly and the festival's own tithi is named
  // beside it. Where they differ, the sunrise tithi's end IS the festival
  // tithi's beginning — a festival day is only chosen when its tithi pervades
  // the required kaal, so that tithi cannot be more than one step away.
  const festTithi = festivalTithiName(catTiming.tithi);
  const sunriseTithi = panchang?.tithi.name ?? null;
  const tithiDiffers = !!(festTithi && sunriseTithi &&
    festTithi.toLowerCase() !== sunriseTithi.toLowerCase());

  const inScope = ALL_CITIES.filter(x =>
    x.slug !== city?.slug &&
    !(f.festival_scope === "regional" && f.home_states?.length &&
      !f.home_states.includes(x.state)));
  const others = (await Promise.all(
    inScope.map(async x => ({ city: x, p: await getPanchang(f.date, x.latitude, x.longitude, x.name) }))
  )).filter(r => r.p) as { city: City; p: Panchang }[];

  const name = lang === "hi" && f.name_hindi ? f.name_hindi : f.festival_name;
  const placeName = city ? (lang === "hi" ? city.name_hindi : city.name) : (lang === "hi" ? "भारत" : "India");
  const pretty = new Date(f.date + "T00:00:00").toLocaleDateString(
    lang === "hi" ? "hi-IN" : "en-IN",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const altHref = content?.alt_lang_slug
    ? festivalHref(lang === "en" ? "hi" : "en", city?.slug ?? null,
        lang === "en" ? content.alt_lang_slug : f.festival_slug,
        lang === "en" ? content.alt_lang_slug : null)
    : null;

  const faqs = asObjList<{ q: string; a: string }>(content?.faqs);
  const reviewedLabel = formatReviewedIST(realReviewedAt(content)); // v3.0, v3.2 reviewed = true only

  // v2.5 — self-canonical URL for this exact route, and the graph built from it.
  const canonicalUrl = `${SITE_URL}${festivalHref(
    lang, city?.slug ?? null, f.festival_slug, content?.page_slug ?? null,
  )}`;
  const schema = buildFestivalSchema({
    lang, url: canonicalUrl, name, placeName, festival: f, content, city, pretty,
  });
  // ── v2.7: standard-format data + JSON-LD additions ──
  const hiLang = lang === "hi";
  const wCitations = normalizeCitations(content?.citations);
  const wInfobox = normalizeInfobox(content?.infobox);
  const wGlossary = normalizeGlossary(content?.glossary);
  const wHero = normalizeHeroImage(content?.hero_image); // v2.8
  const wBack = firstCiteAnchors([
    ...wInfobox.map((r, i) => ({ text: r.value, loc: `ib${i}` })),
    { text: content?.significance ?? "", loc: "sig" },
    { text: content?.katha ?? "", loc: "katha" },
  ], wCitations.length);
  {
    const graph = (schema as { "@graph": Record<string, unknown>[] })["@graph"];
    const article = graph.find((n) => n["@type"] === "Article");
    if (article) {
      if (wCitations.length) article.citation = wCitations.map((c) => citationSchema(c, hiLang));
      const ent = entitySchema(wGlossary, [
        content?.direct_answer ?? "", stripCites(content?.significance ?? ""), ...wInfobox.map((r) => r.value),
      ].join(" \n "));
      // keep the festival's own about[] and add verified entities after it
      if (Array.isArray(ent.about)) article.about = [...((article.about as unknown[]) ?? []), ...(ent.about as unknown[])];
      if (ent.mentions) article.mentions = ent.mentions;
    }
    const gls = glossarySchema(canonicalUrl, hiLang, wGlossary);
    if (gls) { const { ["@context"]: _c, ...node } = gls; void _c; graph.push(node); }
  }
  // Contents collector — filled in document order while the JSX below is built
  const toc: { text: string; href: string }[] = [];
  const tocUsed = new Set<string>();
  const tid = (text: string): string => {
    const base = headingAnchor(text.replace(/^[^\p{L}\p{N}]+/u, ""));
    let a = base; let k = 2;
    while (tocUsed.has(a)) a = `${base}-${k++}`;
    tocUsed.add(a);
    toc.push({ text: text.trim(), href: `#${a}` });
    return a;
  };

  // Design tokens lifted verbatim from app/blog/[slug]/page.tsx so a festival
  // page and a blog post are visibly the same site.
  const H2   = "mt-12 mb-4 text-2xl md:text-3xl font-bold text-amber-300 scroll-mt-24";
  const CARD = "my-8 rounded-xl border border-amber-900/40 bg-slate-900/40 p-5 md:p-6";
  const BODY = "text-slate-200 leading-relaxed";
  const LABEL = "text-slate-400";
  const VALUE = "font-semibold text-amber-100";

  return (
    <>
    <SiteNav />
    <article className="min-h-screen bg-[#080B12] pt-16 text-white">
      {/* v2.5: plain <script>, rendered by this SERVER component so it lands in
          the SSR HTML. Do NOT move this to next/script — outside the root
          layout that defers the JSON into the Flight payload and the tag never
          reaches the HTML, which is exactly the failure found on
          /services/property-yog on 31 Aug 2026. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">

        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-400">
          <Link href="/" className="hover:text-amber-300 transition">Home</Link>
          {" · "}<Link href="/events" className="hover:text-amber-300 transition">{t.calendar}</Link>
          {city && <> · <Link href={`/${city.slug}/panchang`} className="hover:text-amber-300 transition">{placeName}</Link></>}
          <> · <span className="text-slate-300">{name}</span></>
        </nav>

        {city && (
          <span className="inline-block rounded-full bg-amber-900/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            {placeName} · {city.state}
          </span>
        )}
        <h1 className="mb-4 mt-4 text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
          {city ? t.in(name, placeName) : name}
        </h1>
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <span className="text-amber-200">{pretty}</span>
          {altHref && (
            <>· <Link href={altHref} className="hover:text-amber-300 transition">{t.readOther}</Link></>
          )}
        </div>

      {/* DIRECT ANSWER — what AI search and the answer box lift */}
        {(content?.direct_answer || f.geo_answer) && (
          <section className="mb-12 rounded-xl border border-amber-700/40 bg-gradient-to-br from-amber-950/50 to-slate-900/50 p-6 md:p-8">
            <div className="mb-3 flex items-center gap-2">
              <h2 className="text-lg font-bold text-amber-300">
                {lang === "hi" ? "त्रिकाल संदेश — सीधा उत्तर" : "Trikaal Sandesh — Direct Answer"}
              </h2>
            </div>
            <p className="text-base md:text-lg leading-relaxed text-amber-50">
              {content?.direct_answer ?? f.geo_answer}
            </p>
          </section>
        )}

      {/* v2.7: Infobox + Contents (standard format) */}
        <Infobox rows={wInfobox} max={wCitations.length} hero={wHero} />
        <TableOfContents items={toc} />

      {/* LOCAL NAME — verified rows only, silent otherwise */}
        {local && city && (
          <aside className="my-6 rounded-lg border-l-4 border-amber-500 bg-amber-950/30 px-5 py-4">
            <p className={BODY}>
              {t.knownAs(city.state, name)} <strong className="text-amber-200">{local.local_name}</strong>
            {local.script_name ? <> ({local.script_name})</> : null}.
              {local.note ? <> {local.note}</> : null}
            </p>
          </aside>
        )}

      {/* TIMINGS — computed for this city. Absent, never approximated. */}
      {panchang && (
        <section className={CARD}>
          <h2 className={H2} id={tid(`🕐 ${t.timings(name, placeName)}`)}>🕐 {t.timings(name, placeName)}</h2>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-amber-900/30">
              <tr><td className="py-2 text-slate-400">
                    {tithiDiffers ? t.tithiAtSunrise : t.tithi}
                  </td>
                  <td className="py-2 text-right font-semibold text-amber-100">
                    {panchang.tithi.name} ({panchang.tithi.paksha})
                    {panchang.tithi.ends && <> — {panchang.tithi.ends} {t.upto}</>}
                  </td></tr>
              {/* Named only when it is not the sunrise tithi, so the reader is
                  never left thinking the page has the wrong festival. */}
              {tithiDiffers && (
                <tr><td className="py-2 text-slate-400">{t.festivalTithi}</td>
                    <td className="py-2 text-right font-semibold text-amber-100">
                      {festTithi}
                      {panchang.tithi.ends && (
                        <>
                          {" "}
                          <span className="font-normal text-xs text-slate-400">
                            {t.beginsAtTime(panchang.tithi.ends)}
                          </span>
                        </>
                      )}
                    </td></tr>
              )}
              <tr><td className="py-2 text-slate-400">{t.nakshatra}</td>
                  <td className="py-2 text-right font-semibold text-amber-100">
                    {panchang.nakshatra.name}, {t.pada} {panchang.nakshatra.pada}
                    {panchang.nakshatra.ends && <> — {panchang.nakshatra.ends} {t.upto}</>}
                  </td></tr>
              <tr><td className="py-2 text-slate-400">{t.yogaKarana}</td>
                  <td className="py-2 text-right font-semibold text-amber-100">{panchang.yoga.name} · {panchang.karana.name}</td></tr>
              {/* The window the rite is actually performed in. This is the
                  number people search for; before v3.1 the page showed Rahu
                  Kaal and a generic Abhijit and never named it. */}
              {pujaKaal && panchang.kaal?.[pujaKaal] && (
                <tr className="bg-amber-50">
                  <td className="py-2 font-semibold text-amber-200">{t.pujaMuhurat}</td>
                  <td className="py-2 text-right font-bold text-amber-300">
                    {panchang.kaal[pujaKaal]}{" "}
                    <span className="font-normal text-xs text-slate-400">
                      ({t.kaalName[pujaKaal] ?? pujaKaal})
                    </span>
                  </td>
                </tr>
              )}
              <tr><td className="py-2 text-slate-400">{t.abhijit}</td>
                  <td className="py-2 text-right font-semibold text-emerald-300">{panchang.abhijit_muhurat}</td></tr>
              <tr><td className="py-2 text-slate-400">{t.rahu}</td>
                  <td className="py-2 text-right font-semibold text-rose-300">{panchang.rahu_kaal}</td></tr>
              <tr><td className="py-2 text-slate-400">{t.yamGulika}</td>
                  <td className="py-2 text-right font-semibold text-rose-300">{panchang.yamaganda} · {panchang.gulika_kaal}</td></tr>
              <tr><td className="py-2 text-slate-400">{t.sunriseSunset}</td>
                  <td className="py-2 text-right font-semibold text-amber-100">{panchang.sunrise} · {panchang.sunset}</td></tr>
            </tbody>
          </table>
          <p className="mt-4 text-xs text-slate-500">
            {t.computedFor(placeName, city?.latitude ?? 28.6139, city?.longitude ?? 77.209)}
          </p>
        </section>
      )}

      {/* IMMERSION — its own day, its own muhurat, and the local word for it.
          810 impressions a quarter arrived on nimajjanam and visarjan queries
          before this section existed, every one of them at zero clicks. */}
      {visarjan && (
        <section className="my-10 rounded-xl border border-sky-800/50 bg-sky-950/30 p-6">
          <h2 className={H2} id={tid(`🌊 ${t.visarjanHead(local?.visarjan_name || visarjan.label)}`)}>
            🌊 {t.visarjanHead(local?.visarjan_name || visarjan.label)}
          </h2>
          {local?.visarjan_name && city && (
            <p className="mb-2 text-sm text-slate-300">
              {t.calledHere(city.state)} <strong>{local.visarjan_name}</strong>.
            </p>
          )}
          <table className="w-full text-sm">
            <tbody className="divide-y divide-sky-900/40">
              <tr>
                <td className="py-2 text-slate-400">{t.visarjanOn}</td>
                <td className="py-2 text-right font-semibold text-amber-100">
                  <Link href={city ? cityFestivalHref(lang, city.slug, visarjan.slug, null) : festivalHref(lang, null, visarjan.slug, null)}
                        className="text-amber-300 hover:text-amber-200 transition">
                    {new Date(visarjan.date + "T00:00:00").toLocaleDateString(
                      lang === "hi" ? "hi-IN" : "en-IN",
                      { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  </Link>
                </td>
              </tr>
              {visarjan.muhurat && (
                <tr>
                  <td className="py-2 text-slate-400">{t.visarjanMuhurat}</td>
                  <td className="py-2 text-right font-bold text-blue-900">
                    {visarjan.muhurat}
                    {visarjan.kaal && (
                      <>
                        {" "}
                        <span className="font-normal text-xs text-slate-400">
                          ({t.kaalName[visarjan.kaal] ?? visarjan.kaal})
                        </span>
                      </>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {visarjan.note && <p className="mt-4 text-sm text-slate-300">{visarjan.note}</p>}
        </section>
      )}

        {/* WHAT THIS FESTIVAL LOOKS LIKE HERE.
            Placed high, because it is the only thing on this page that the
            national page cannot also say — and the reason a reader in
            Hyderabad should be on the Hyderabad URL. */}
        {cityNote && city && (
          <section className="my-10 rounded-xl border border-amber-800/50 bg-amber-950/25 p-6 md:p-8">
            <h2 className="mb-4 text-2xl md:text-3xl font-bold text-amber-300" id={tid(`${cityNote.heading || t.inThisCity(name, placeName)}`)}>
              {cityNote.heading || t.inThisCity(name, placeName)}
            </h2>
            <div className="space-y-4">
              {String(cityNote.body ?? '').split(/\n\s*\n/).map((para, i) => (
                <p key={i} className="text-slate-200 leading-relaxed">{para}</p>
              ))}
            </div>
            {asList(cityNote.highlights).length ? (
              <ul className="mt-6 space-y-2">
                {asList(cityNote.highlights).map((h, i) => (
                  <li key={i} className="flex gap-3 text-slate-200 leading-relaxed">
                    <span className="text-amber-400" aria-hidden>◆</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {cityNote.sources?.some(x => x.uri) && (
              <p className="mt-5 text-xs text-slate-500">
                {t.localSources}
                {" · "}
                {cityNote.sources.filter(x => x.uri).length}
              </p>
            )}
          </section>
        )}

        <Link href={pitra ? PITRA_CALC_HREF : "/#birth-form"}
              className="my-8 block rounded-lg border border-amber-700/50 bg-amber-950/30 p-4 text-center text-sm font-semibold text-amber-300 hover:bg-amber-900/30 transition">
          {pitra ? t.pitraCta : t.freeCta}
        </Link>

      {asList(content?.quick_actions).length ? (
        <section className={CARD}>
          <h2 className={H2} id={tid(`✅ ${t.whatToDo(name)}`)}>✅ {t.whatToDo(name)}</h2>
          <ol className="list-decimal space-y-2 pl-5 text-slate-200 leading-relaxed marker:text-amber-400">
            {asList(content.quick_actions).map((a, i) => <li key={i}>{a}</li>)}
          </ol>
          {asList(content.puja_vidhi_short).length ? (
            <p className="mt-3 text-sm">
              <a href="#short-vidhi" className="text-amber-700 underline">{t.shortLink}</a>
            </p>
          ) : null}
        </section>
      ) : null}

      {/* HOW THIS DATE WAS DETERMINED — the section nobody else has */}
      {f.regional_note && (
        <section className="my-10 rounded-xl border border-amber-700/50 bg-gradient-to-br from-amber-950/50 to-slate-900/50 p-6 md:p-8">
          <h2 className={H2} id={tid(`📜 ${t.howDate}`)}>📜 {t.howDate}</h2>
          <p className="whitespace-pre-line text-slate-200 leading-relaxed">{f.regional_note}</p>
          <p className="mt-4 text-xs text-slate-500">{t.howDateFoot}</p>
        </section>
      )}

      {others.length > 0 && (
        <section className={CARD}>
          <h2 className={H2} id={tid(`🕐 ${t.acrossIndia(name)}`)}>🕐 {t.acrossIndia(name)}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-slate-400">
                <tr><th className="py-1">{t.city}</th>{pujaKaal && <th>{t.pujaMuhurat}</th>}<th>{t.sunrise}</th><th>{t.abhijit}</th><th>{t.rahu}</th></tr>
              </thead>
              <tbody className="divide-y divide-amber-900/30">
                {city && panchang && (
                  <tr className="bg-amber-50">
                    <td className="py-2 font-semibold text-amber-200">{placeName}</td>
                    {pujaKaal && <td>{panchang.kaal?.[pujaKaal] ?? "—"}</td>}
                    <td>{panchang.sunrise}</td><td>{panchang.abhijit_muhurat}</td><td>{panchang.rahu_kaal}</td>
                  </tr>
                )}
                {others.map(({ city: x, p }) => (
                  <tr key={x.slug} id={x.slug} className="scroll-mt-24">
                    <td className="py-2">
                      <Link href={cityFestivalHref(lang, x.slug, f.festival_slug, content?.page_slug ?? null)}
                            className="text-amber-300 hover:text-amber-200 transition">
                        {lang === "hi" ? x.name_hindi : x.name}
                      </Link>
                    </td>
                    {pujaKaal && <td>{p.kaal?.[pujaKaal] ?? "—"}</td>}
                    <td>{p.sunrise}</td><td>{p.abhijit_muhurat}</td><td>{p.rahu_kaal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* v3.1 — ONE PAGE, ALL CITIES: each city's researched note, national page only */}
      {!city && allNotes.map((n) => {
        const c = ALL_CITIES.find((x) => x.slug === n.city_slug);
        if (!c) return null;
        const cName = lang === "hi" ? c.name_hindi : c.name;
        const head = n.heading || t.inThisCity(name, cName);
        return (
          <section key={n.city_slug} id={`note-${n.city_slug}`}
            className="my-10 scroll-mt-24 rounded-xl border border-amber-800/50 bg-amber-950/25 p-6 md:p-8">
            <h2 className="mb-4 text-2xl md:text-3xl font-bold text-amber-300" id={tid(head)}>{head}</h2>
            <div className="space-y-4">
              {String(n.body ?? "").split(/\n\s*\n/).map((para, i) => (
                <p key={i} className="text-slate-200 leading-relaxed">{para}</p>
              ))}
            </div>
            {asList(n.highlights).length ? (
              <ul className="mt-6 space-y-2">
                {asList(n.highlights).map((h, i) => (
                  <li key={i} className="flex gap-3 text-slate-200 leading-relaxed">
                    <span className="text-amber-400" aria-hidden>◆</span><span>{h}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        );
      })}

      {content?.significance && (
        <section className="my-10">
          <h2 className="mt-12 mb-4 text-2xl md:text-3xl font-bold text-amber-300" id={tid(`${t.whyObserved(name)}`)}>{t.whyObserved(name)}</h2>
          <div className="whitespace-pre-line text-slate-200 leading-relaxed"><CiteText text={content.significance} max={wCitations.length} loc="sig" /></div>
        </section>
      )}

      {asObjList<{ step: string; detail: string }>(content?.puja_vidhi).length ? (
        <section className={CARD}>
          <h2 className={H2} id={tid(`🪔 ${t.pujaVidhi(name)}`)}>🪔 {t.pujaVidhi(name)}</h2>
          <ol className="list-decimal space-y-3 pl-5 text-slate-200 leading-relaxed marker:text-amber-400">
            {asObjList<{ step: string; detail: string }>(content.puja_vidhi).map((s, i) => <li key={i}><strong className="text-amber-200">{s.step}</strong> — {s.detail}</li>)}
          </ol>
        </section>
      ) : null}

      {asList(content?.puja_vidhi_short).length ? (
        <section id="short-vidhi" className="my-10 rounded-xl border border-emerald-800/50 bg-emerald-950/25 p-6">
          <h2 className={H2} id={tid(`⚡ ${t.fiveMin}`)}>⚡ {t.fiveMin}</h2>
          <ol className="list-decimal space-y-2 pl-5 text-slate-200 leading-relaxed marker:text-amber-400">
            {asList(content.puja_vidhi_short).map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        </section>
      ) : null}

      {content?.samagri && (
        <section className={CARD}>
          <h2 className={H2} id={tid(`🛒 ${t.samagri(name)}`)}>🛒 {t.samagri(name)}</h2>
          {asList(content.samagri.essential).length ? (
            <><h3 className="mt-4 mb-1 font-semibold text-amber-200">{t.essential}</h3>
              <ul className="list-disc pl-5 text-slate-200 leading-relaxed marker:text-amber-400">
                {asList(content.samagri.essential).map((s, i) => <li key={i}>{s}</li>)}</ul></>
          ) : null}
          {asList(content.samagri.optional).length ? (
            <><h3 className="mt-4 mb-1 font-semibold text-amber-200">{t.optional}</h3>
              <ul className="list-disc pl-5 text-slate-200 leading-relaxed marker:text-amber-400">
                {asList(content.samagri.optional).map((s, i) => <li key={i}>{s}</li>)}</ul></>
          ) : null}
          {asList(content.samagri.substitutes).length ? (
            <><h3 className="mt-4 mb-1 font-semibold text-amber-200">{t.substitutes}</h3>
              <ul className="list-disc pl-5 text-slate-200 leading-relaxed marker:text-amber-400">
                {asList(content.samagri.substitutes).map((s, i) => <li key={i}>{s}</li>)}</ul></>
          ) : null}
        </section>
      )}

      {content?.vrat_vidhi && (
        <section className={CARD}>
          <h2 className={H2} id={tid(`🌙 ${t.vrat(name)}`)}>🌙 {t.vrat(name)}</h2>
          {content.vrat_vidhi.start && <p className="text-slate-200 leading-relaxed"><strong className="text-amber-200">{t.beginsAt}:</strong> {content.vrat_vidhi.start}</p>}
          {asList(content.vrat_vidhi.may_eat).length ? (
            <><p className="mt-4 mb-1 font-semibold text-emerald-300">{t.mayEat}</p>
              <ul className="list-disc pl-5 text-slate-200 leading-relaxed marker:text-amber-400">{asList(content.vrat_vidhi.may_eat).map((s, i) => <li key={i}>{s}</li>)}</ul></>
          ) : null}
          {asList(content.vrat_vidhi.avoid).length ? (
            <><p className="mt-4 mb-1 font-semibold text-rose-300">{t.avoid}</p>
              <ul className="list-disc pl-5 text-slate-200 leading-relaxed marker:text-amber-400">{asList(content.vrat_vidhi.avoid).map((s, i) => <li key={i}>{s}</li>)}</ul></>
          ) : null}
          {content.vrat_vidhi.paran && <p className="mt-4 text-slate-200 leading-relaxed"><strong className="text-amber-200">{t.paran}:</strong> {content.vrat_vidhi.paran}</p>}
          {content.vrat_vidhi.who_should_not && <p className="mt-3 text-slate-200 leading-relaxed"><strong className="text-amber-200">{t.whoNot}:</strong> {content.vrat_vidhi.who_should_not}</p>}
          {content.vrat_vidhi.health_note && (
            <p className="mt-5 rounded-lg border border-sky-800/50 bg-sky-950/40 p-4 text-sm text-sky-200">{content.vrat_vidhi.health_note}</p>
          )}
        </section>
      )}

      {asObjList<{ q: string; a: string }>(content?.dos_donts).length ? (
        <section className={CARD}>
          <h2 className={H2} id={tid(`❓ ${t.allowed(name)}`)}>❓ {t.allowed(name)}</h2>
          <div className="space-y-3">
            {asObjList<{ q: string; a: string }>(content.dos_donts).map((d, i) => (
              <div key={i}>
                <p className="font-semibold text-amber-200">{d.q}</p>
                <p className="text-slate-200 leading-relaxed">{d.a}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {(asList(f.dos).length || asList(f.donts).length) && (
        <section className="my-10 grid gap-4 md:grid-cols-2">
          {asList(f.dos).length ? (
            <div className="rounded-xl border border-emerald-800/50 bg-emerald-950/25 p-5">
              <h2 className="mb-3 text-xl font-bold text-emerald-300">✓ {t.dos}</h2>
              <ul className="list-disc space-y-1 pl-5 text-slate-200 leading-relaxed marker:text-amber-400">{asList(f.dos).map((d, i) => <li key={i}>{d}</li>)}</ul>
            </div>
          ) : null}
          {asList(f.donts).length ? (
            <div className="rounded-xl border border-rose-900/50 bg-rose-950/25 p-5">
              <h2 className="mb-3 text-xl font-bold text-rose-300">✗ {t.donts}</h2>
              <ul className="list-disc space-y-1 pl-5 text-slate-200 leading-relaxed marker:text-amber-400">{asList(f.donts).map((d, i) => <li key={i}>{d}</li>)}</ul>
            </div>
          ) : null}
        </section>
      )}

      {asList(content?.common_mistakes).length ? (
        <section className={CARD}>
          <h2 className={H2} id={tid(`⚠️ ${t.mistakes}`)}>⚠️ {t.mistakes}</h2>
          <ul className="list-disc space-y-2 pl-5 text-slate-200 leading-relaxed marker:text-amber-400">
            {asList(content.common_mistakes).map((m, i) => <li key={i}>{m}</li>)}
          </ul>
        </section>
      ) : null}

      {content?.mantra_block?.mantra && (
        <section className={CARD}>
          <h2 className={H2} id={tid(`📿 ${t.mantra}`)}>📿 {t.mantra}</h2>
          <p className="text-2xl text-amber-200">{content.mantra_block.mantra}</p>
          {content.mantra_block.meaning && <p className="mt-2 text-slate-200 leading-relaxed">{content.mantra_block.meaning}</p>}
          <p className="mt-3 text-sm text-slate-400">{content.mantra_block.count} {content.mantra_block.when}</p>
        </section>
      )}

      {content?.katha && (
        <section className={CARD}>
          <h2 className={H2} id={tid(`📖 ${t.katha(name)}`)}>📖 {t.katha(name)}</h2>
          <div className="whitespace-pre-line text-slate-200 leading-relaxed"><CiteText text={content.katha} max={wCitations.length} loc="katha" /></div>
        </section>
      )}

      {content?.aarti && (
        <section className={CARD}>
          <h2 className={H2} id={tid(`🪔 ${t.aarti}`)}>🪔 {t.aarti}</h2>
          <p className="text-slate-200 leading-relaxed">{content.aarti}</p>
        </section>
      )}

      {asObjList<{ problem: string; upay: string }>(content?.upay_by_problem).length ? (
        <section className="my-10 rounded-xl border border-amber-800/50 bg-amber-950/25 p-6">
          <h2 className={H2} id={tid(`🔮 ${t.upay(name)}`)}>🔮 {t.upay(name)}</h2>
          <div className="space-y-3">
            {asObjList<{ problem: string; upay: string }>(content.upay_by_problem).map((u, i) => (
              <div key={i}>
                <p className="font-semibold text-amber-200">{u.problem}</p>
                <p className="text-slate-200 leading-relaxed">{u.upay}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {content?.solution_bridge && (
        <section className="my-12 rounded-xl border border-amber-700/50 bg-gradient-to-r from-amber-900/30 to-amber-950/30 p-6 md:p-8">
          <h3 className="mb-3 text-xl md:text-2xl font-bold text-amber-300">{t.personal(name)}</h3>
          <div className="mb-6 whitespace-pre-line text-slate-200 leading-relaxed">
            {content.solution_bridge}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href={pitra ? PITRA_CALC_HREF : "/#birth-form"}
                  className="rounded-lg bg-amber-600 px-6 py-3 text-center font-semibold text-slate-900 hover:bg-amber-500 transition">
              {pitra ? t.pitraBtn : t.kundli}
            </Link>
            <Link href="/kundali-milan"
                  className="rounded-lg border-2 border-amber-500 px-6 py-3 text-center font-semibold text-amber-300 hover:bg-amber-500/10 transition">
              {t.milan}
            </Link>
            <Link href="/calculators"
                  className="rounded-lg border-2 border-amber-500 px-6 py-3 text-center font-semibold text-amber-300 hover:bg-amber-500/10 transition">
              {t.hastrekha}
            </Link>
            <Link href="/swapna"
                  className="rounded-lg border-2 border-amber-500 px-6 py-3 text-center font-semibold text-amber-300 hover:bg-amber-500/10 transition">
              {t.swapna}
            </Link>
          </div>
        </section>
      )}

      {/* v2.7: Glossary + numbered References (standard format) */}
      {wGlossary.length > 0 && toc.push({ text: hiLang ? "शब्दावली" : "Glossary", href: "#glossary" }) > 0 && (
        <Glossary terms={wGlossary} />
      )}
      {wCitations.length > 0 && toc.push({ text: hiLang ? "ग्रंथ सन्दर्भ" : "Classical Sources", href: "#granth-sandarbh" }) > 0 && (
        <References citations={wCitations} hi={hiLang} backRefs={wBack} />
      )}

      {faqs.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-6 text-2xl md:text-3xl font-bold text-amber-300" id={tid(`${t.faqHead(name, placeName)}`)}>{t.faqHead(name, placeName)}</h2>
          <div className="space-y-4">
            {faqs.map((q, i) => (
              <details key={i}
                className="group rounded-lg border border-amber-900/40 bg-slate-900/40 p-5 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-start justify-between gap-4 font-semibold text-amber-200">
                  <span>{q.q}</span>
                  <span className="text-amber-400 transition group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-slate-200 leading-relaxed">{q.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {upcoming.some(o => isFestivalInIndexWindow(o.date)) && ( // v3.2
        <section className="my-12 border-t border-amber-900/40 pt-8">
          <h2 className="mb-6 text-2xl md:text-3xl font-bold text-amber-300" id={tid(`${t.comingUp(placeName)}`)}>{t.comingUp(placeName)}</h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {upcoming
              .filter(o => isFestivalInIndexWindow(o.date)) // v3.2 — pages beyond 92 days answer 404
              .filter(o => !(o.festival_scope === "regional" && o.home_states?.length &&
                             city && !o.home_states.includes(city.state)))
              .map(o => (
                <li key={o.festival_slug}>
                  <Link href={city ? cityFestivalHref("en", city.slug, o.festival_slug, null) : festivalHref("en", null, o.festival_slug, null)}
                        className="text-amber-300 hover:text-amber-200 transition">{o.festival_name}</Link>
                  <span className="ml-2 text-sm text-slate-500">{o.date}</span>
                </li>
              ))}
          </ul>
        </section>
      )}

      <section className="my-12 border-t border-amber-900/40 pt-8">
        <h2 className="mb-6 text-2xl md:text-3xl font-bold text-amber-300" id={tid(`${t.explore}`)}>{t.explore}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 text-amber-300">
          {city && <li><Link href={`/${city.slug}/panchang`} className="hover:text-amber-300 transition">{t.panchangFor(placeName)}</Link></li>}
          {city && <li><Link href={festivalHref(lang, null, f.festival_slug, content?.page_slug ?? null)} className="hover:text-amber-300 transition">{t.allIndia(name)}</Link></li>}
          <li><Link href="/events" className="hover:text-amber-300 transition">{t.allFestivals}</Link></li>
        </ul>
      </section>

        <CalculatorLinks />

        <footer className="mt-16 border-t border-amber-900/40 pt-8 text-sm text-slate-400">
          {t.footer}
          {/* v3.2: "Reviewed by" + date only when festival_content.reviewed = true */}
          {reviewedLabel && (
            <>
              {t.reviewedBy}
              {" · "}{t.lastReviewed}:{" "}
              <time dateTime={realReviewedAt(content) ?? undefined}>{reviewedLabel}</time>
            </>
          )}
        </footer>
      </div>
    </article>
    </>
  );
}

// END — components/festival/FestivalPillar.tsx v3.2 | Trikaal Vaani | Rohiit Gupta
