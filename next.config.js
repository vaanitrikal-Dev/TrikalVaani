/**
 * ============================================================================
 * 🔱 TRIKAL VAANI — CEO PROTECTION HEADER 🔱
 * ============================================================================
 * File:        next.config.js
 * Version:     v2.2 — 49 redirects that ended on a closed page now go to a live, matching page
 * Date:        2026-12-17
 * Owner:       Rohiit Gupta, Chief Vedic Architect
 *
 * WHERE THIS FILE GOES: repo root -> next.config.js  (replace existing file)
 *
 * CHANGES vs v2.1 — 17 Dec 2026 (Rohiit approved 17 Dec 2026, "Dono sath"):
 *   After the 12 Dec fresh start, many old redirects landed on pages that now answer
 *   410/404 (/career, /wealth, /home, /legal, /family, /marriage, /health, /learn/*,
 *   unpublished /blog/* Hindi twins), and the 5 city pages made two hops
 *   (/astrologer-noida -> /astrologer-delhi -> /contact). Live-tested 17 Dec 2026.
 *   Retargeted ONLY where a live page covers the same topic (all verified 200):
 *     5 city pages            -> /contact (one hop)
 *     career (5)              -> /services/career-pivot
 *     wealth (7 + 2 Hindi)    -> /services/wealth-reading
 *     property (4 + 1 + 8 Hindi) -> /services/property-yog (page covers dispute, land, videsh)
 *     kundali Hindi (3)       -> /calculators/free-janam-kundali-calculator
 *     construction, vehicle   -> /calculators/free-shubh-muhurat-calculator (has bhoomi pujan, vahan)
 *     saturn-transit-2026 (3) -> /calculators/free-sade-sati-calculator
 *     ascendant-lagna -> lagna calc, nakshatra-guide -> nakshatra calc, moon-sign -> rashi calc,
 *     health-prediction-astrology -> health calc, number-of-children + child-birth-prediction ->
 *     santan yog calc, second-marriage-possibility -> second marriage calc,
 *     kundali-mein-vivah-yog -> shadi kab hogi calc, shadbala grah bal -> graha bal calc.
 *   LEFT AS THEY WERE (17, no matching live page): what-is-vedic-astrology,
 *   planets-in-astrology, navamsa-chart-guide, business-success, family-life, legal-case,
 *   4 Hindi blog twins (12 bhav, 9 grah, dosh kaise dekhein, janm samay), and 7 festival
 *   URLs (they work again when the festival comes inside the 92-day window).
 *   Nothing else changed.
 *
 * CHANGES vs v2.0 — 12 Nov 2026 (Rohiit approved, Google thin-content recovery):
 *   /astrologer-noida, /astrologer-gurgaon, /astrologer-ghaziabad were 54% the same
 *   text for cities with no office (doorway pattern). They now 301 to /astrologer-delhi,
 *   the page with the real verified address. /astrologer-gurugram now goes straight there.
 *
 * CHANGES vs v1.9 — 18 Oct 2026 (Rohiit: "next.config.js isko bhi theek kardo"):
 *   The /events festival calendar hub now exists (app/events/page.tsx v1.0,
 *   verified HTTP 200 live on 18 Oct 2026), so festival-type URLs that used
 *   to fall back to /panchang now land on the festival calendar instead:
 *     /upcoming-events                    -> /events   (was /panchang)
 *     BLOCK C retired festivals (12 slugs) -> /events   (was /panchang),
 *       pillar + all 10 city copies = 132 URLs
 *   The two stale notes in "NOT FIXED HERE" are corrected: all 10 city
 *   hubs (/delhi, /mumbai ...) return 200 (CityHub, built 5 Sep 2026,
 *   re-verified live 18 Oct 2026) and /events returns 200. Only /hi (Hindi
 *   homepage) is still open. Everything else is byte-for-byte v1.9.
 *
 * CHANGES vs v1.8 — 18 Oct 2026 (Rohiit: "merge kardo"):
 *   BLOCK E — 4 blog pages made by the night job on 18 Oct duplicated the
 *   /events festival pages with the SAME slug. /events is the main page.
 *   The 4 blog rows (ids 1115-1118) are unpublished in Supabase (not
 *   deleted) and their URLs 301 to the /events twin:
 *     /blog/dhanteras-2026       -> /events/dhanteras-2026
 *     /blog/govardhan-puja-2026  -> /events/govardhan-puja-2026
 *     /blog/bhai-dooj-2026       -> /events/bhai-dooj-2026
 *     /blog/kartik-purnima-2026  -> /events/kartik-purnima-2026
 *   All 4 destinations verified HTTP 200 on 18 Oct 2026.
 *   Everything else is byte-for-byte identical to v1.8.
 *
 * CHANGES vs v1.7 — 5 Sep 2026:
 *   Source of truth: GSC "Not found (404)" drilldown export, 458 URLs,
 *   2026-09-05. Every one of those 458 was re-tested live on 5 Sep 2026.
 *   Result: 232 already return 200 (stale GSC data, just needs Validate Fix),
 *   5 already redirect, 221 were still dead. This release reconnects them.
 *
 *   BLOCK A — 55 legacy root URLs (301).
 *     These are pre-migration URLs Google still holds with accumulated link
 *     equity. The content exists, only the path moved, and no redirect was
 *     ever written. Examples: /sade-sati-calculator moved under
 *     /calculators/free-*, /nakshatra-guide moved under /learn/*,
 *     /kundali-matching became /kundali-milan, /privacy-policy became
 *     /privacy. EVERY destination in this block was curl-verified as 200
 *     on 5 Sep 2026 before being written here — a redirect pointing at a
 *     404 is worse than the original 404 (soft-404 penalty).
 *
 *   BLOCK B — 9 festival slug renames (301), each x 11 URLs
 *     (1 pillar + 10 city variants) = 99 URLs recovered.
 *     Root cause: festivals migrated from app/data/festivals.json to the
 *     Supabase festivals_master table and the slugs were renamed in the
 *     process, with no redirects. Confirmed by querying festivals_master
 *     on 5 Sep 2026. The most expensive one:
 *        karwa-chauth-2026  ->  karva-chauth-2026
 *     "karwa" is the dominant Indian search spelling and it is the slug
 *     Google has indexed. Karwa Chauth 2026 falls on 29 Oct 2026, so this
 *     redirect must be live well before October.
 *     All 9 destinations verified 200, and the 10 city variants of
 *     karva-chauth-2026 verified 200, on 5 Sep 2026.
 *
 *   BLOCK C — 12 festivals that no longer exist anywhere (301 -> /panchang).
 *     akshaya-tritiya, buddha-purnima, mauni-amavasya, tulsi-vivah,
 *     varuthini-ekadashi, ganga-saptami, shravan-somvar, guru-pradosh,
 *     pradosh-vrat, and the generic monthly amavasya/purnima/ekadashi pages
 *     are absent from festivals_master entirely. v2.0: they now point at
 *     the /events festival calendar (was /panchang before /events existed).
 *     This is a HOLDING redirect. The real fix is to add these rows back to
 *     festivals_master; when that happens, delete the matching lines here.
 *
 *   BLOCK D — 15 retired /<domain>/panchang routes (301 -> /panchang).
 *
 *   NOT FIXED HERE — deliberately, needs a build not a redirect:
 *     1. [FIXED 5 Sep 2026] the 10 city hubs (/delhi ... /ahmedabad) were
 *        built (components/city/CityHub.tsx) — all return 200.
 *     2. [FIXED 18 Oct 2026] /events hub built (app/events/page.tsx).
 *     3. /hi — the Hindi homepage does not exist, while 410 /hi/* URLs sit
 *        in the sitemap. Awaiting Rohiit's build-or-redirect decision;
 *        intentionally left out of this file.
 * ============================================================================
 * CHANGES vs v1.6 — 5 Sep 2026:
 *   KEPT: the 2 indexed /learn/ 404s redirected to their /blog/ twins
 *      (/learn/saturn-transit-2026, /learn/raksha-bandhan-shubh-muhurat-2026).
 *   KEPT (v1.5): /learn/sibling-prediction-astrology?lang=hi lives in
 *      middleware.ts, NOT here, because redirects() always forwards the
 *      incoming query string. Deploy middleware.ts alongside this file.
 *   KEPT (v1.4): all 21 Hindi-slug-rename redirects.
 *   KEPT (v1.3): /diagrams/ 1-year immutable Cache-Control headers.
 *   KEPT (v1.2): /upcoming-events, /predict, /birth-form, /karmic-reading.
 *   KEPT: eslint.ignoreDuringBuilds, typescript.ignoreBuildErrors,
 *      images.unoptimized
 * ============================================================================
 */
/** @type {import('next').NextConfig} */

// ────────────────────────────────────────────────────────────────────
// The 10 cities that have /<city>/events/<festival> fan-out pages.
// Used to expand each festival rename across every city in one place,
// so a future city addition is a one-word edit.
// ────────────────────────────────────────────────────────────────────
const CITIES = [
  'delhi', 'mumbai', 'pune', 'noida', 'chennai',
  'kolkata', 'bangalore', 'hyderabad', 'gurgaon', 'ahmedabad',
];

// Old indexed festival slug -> current live slug in festivals_master.
// All destinations verified HTTP 200 on 5 Sep 2026.
const FESTIVAL_RENAMES = {
  'karwa-chauth-2026':          'karva-chauth-2026',
  'krishna-janmashtami-2026':   'janmashtami-2026',
  'vijayadashami-2026':         'dussehra-2026',
  'vasant-panchami-2026':       'basant-panchami-2026',
  'jagannath-rath-yatra-2026':  'rath-yatra-2026',
  'dev-uthani-ekadashi-2026':   'devutthana-ekadashi-2026',
  'republic-day-panchang-2026': 'republic-day-2026',
  'shivratri-monthly-2026':     'maha-shivratri-2026',
  'durga-ashtami-2026':         'durga-puja-2026',
};

// Festivals Google has indexed that are absent from festivals_master.
// HOLDING redirect to /events (v2.0; was /panchang) until the rows are restored.
const FESTIVALS_RETIRED = [
  'akshaya-tritiya-2026',
  'buddha-purnima-2026',
  'mauni-amavasya-2026',
  'tulsi-vivah-2026',
  'varuthini-ekadashi-2026',
  'ganga-saptami-2026',
  'shravan-somvar-2026',
  'guru-pradosh-2026',
  'pradosh-vrat-2026',
  'amavasya-monthly-2026',
  'purnima-monthly-2026',
  'ekadashi-monthly-2026',
];

// Life-domain prefixes whose /<domain>/panchang child route was retired.
const DOMAINS_WITH_DEAD_PANCHANG = [
  'career', 'business', 'digital-career', 'education', 'family',
  'foreign-settlement', 'health', 'home', 'legal', 'marriage',
  'relationships', 'spirituality', 'travel', 'wealth', 'wellbeing',
];

/** Expand one festival rename into its pillar URL + all 10 city URLs. */
function festivalRenameRedirects() {
  const out = [];
  for (const [oldSlug, newSlug] of Object.entries(FESTIVAL_RENAMES)) {
    out.push({
      source: `/events/${oldSlug}`,
      destination: `/events/${newSlug}`,
      permanent: true,
    });
    for (const city of CITIES) {
      out.push({
        source: `/${city}/events/${oldSlug}`,
        destination: `/${city}/events/${newSlug}`,
        permanent: true,
      });
    }
  }
  return out;
}

/** Retired festivals -> /events (v2.0), pillar + all 10 city URLs. */
function retiredFestivalRedirects() {
  const out = [];
  for (const slug of FESTIVALS_RETIRED) {
    out.push({ source: `/events/${slug}`, destination: '/events', permanent: true });
    for (const city of CITIES) {
      out.push({
        source: `/${city}/events/${slug}`,
        destination: '/events',
        permanent: true,
      });
    }
  }
  return out;
}

/** Retired /<domain>/panchang routes -> /panchang. */
function domainPanchangRedirects() {
  return DOMAINS_WITH_DEAD_PANCHANG.map((d) => ({
    source: `/${d}/panchang`,
    destination: '/panchang',
    permanent: true,
  }));
}

const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: { unoptimized: true },
  // ──────────────────────────────────────────────────────────────────
  // SEO + CONVERSION REDIRECTS
  // Vercel handles these at the edge (zero overhead, server-level)
  // ──────────────────────────────────────────────────────────────────
  async redirects() {
    return [
      // ══════════════════════════════════════════════════════════════
      // SLUG RENAME — 08 Sep 2026
      //   The calculator moved to /calculators/free-janam-kundali-calculator
      //   so the URL carries "janam", which appears in the Radar keyword
      //   "janam kundali banaye free". Every internal link in the repo was
      //   rewritten in the same commit, so this 301 exists only for external
      //   links and for Google's existing index. Do not remove it.
      // ══════════════════════════════════════════════════════════════
      {
        source: '/calculators/free-kundali-calculator',
        destination: '/calculators/free-janam-kundali-calculator',
        permanent: true, // 301
      },
      // ══════════════════════════════════════════════════════════════
      // EXISTING REDIRECTS (v1.2 - v1.7) — UNCHANGED
      // ══════════════════════════════════════════════════════════════
      {
        source: '/learn/saturn-transit-2026',
        destination: '/calculators/free-sade-sati-calculator', // v2.2 — /blog/saturn-transit-2026 is 404 now
        permanent: true, // 301 — page never existed at /learn/
      },
      {
        source: '/learn/raksha-bandhan-shubh-muhurat-2026',
        destination: '/blog/raksha-bandhan-shubh-muhurat-2026',
        permanent: true, // 301 — same case as above
      },
      {
        source: '/upcoming-events',
        destination: '/events',
        permanent: true, // 301 — v2.0: retired list page -> the festival calendar (was /panchang)
      },
      {
        source: '/predict',
        destination: '/#birth-form',
        permanent: false, // 307 — CTA target was 404; send to the free kundli form
      },
      {
        source: '/birth-form',
        destination: '/#birth-form',
        permanent: false, // 307 — legacy CTA target was 404; send to the form
      },
      {
        source: '/karmic-reading',
        destination: '/karmic-background-reading',
        permanent: true, // 301 — typo/legacy slug → permanent canonical page
      },

      // ── HINDI SLUG RENAME (3 Sep 2026) — Kundali Authority Hub (10) ──
      // v2.2 (17 Dec 2026): the Hindi-slug blog destinations below are unpublished (404) now;
      // retargeted to a live page on the same topic where one exists, else left unchanged.
      { source: '/blog/kundali-kaise-dekhein-step-by-step-hindi', destination: '/calculators/free-janam-kundali-calculator', permanent: true }, // v2.2
      { source: '/blog/kundali-ke-12-bhav-hindi', destination: '/blog/kundali-ke-12-bhav', permanent: true },
      { source: '/blog/kundali-ke-9-grah-hindi', destination: '/blog/kundali-ke-9-grah', permanent: true },
      { source: '/blog/free-kundli-kitni-sahi-hoti-hai-hindi', destination: '/calculators/free-janam-kundali-calculator', permanent: true }, // v2.2
      { source: '/blog/kundali-mein-shadbala-grah-bal-hindi', destination: '/calculators/free-graha-bal-calculator', permanent: true }, // v2.2
      { source: '/blog/kundali-mein-dhan-yog-hindi', destination: '/services/wealth-reading', permanent: true }, // v2.2
      { source: '/blog/kundali-mein-dosh-kaise-dekhein-hindi', destination: '/blog/kundali-mein-dosh-kaise-dekhein', permanent: true },
      { source: '/blog/kundali-mein-vivah-yog-hindi', destination: '/calculators/free-shadi-kab-hogi-calculator', permanent: true }, // v2.2
      { source: '/blog/kundali-janm-samay-shuddhata-hindi', destination: '/blog/kundali-janm-samay-shuddhata', permanent: true },
      { source: '/blog/janam-kundali-hindi', destination: '/calculators/free-janam-kundali-calculator', permanent: true }, // v2.2

      // ── Property Learn Hub (10) ── v2.2: all -> /services/property-yog except construction/vehicle -> shubh muhurat
      { source: '/blog/property-prediction-astrology-hindi', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/blog/will-i-own-a-house-hindi', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/blog/best-time-to-buy-property-hindi', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/blog/property-investment-prediction-hindi', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/blog/multiple-properties-yoga-hindi', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/blog/property-dispute-prediction-hindi', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/blog/foreign-property-prediction-hindi', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/blog/renovation-construction-timing-hindi', destination: '/calculators/free-shubh-muhurat-calculator', permanent: true }, // v2.2
      { source: '/blog/land-dispute-resolution-hindi', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/blog/vehicle-purchase-prediction-hindi', destination: '/calculators/free-shubh-muhurat-calculator', permanent: true }, // v2.2

      // ── Wealth Learn Hub (1) ──
      { source: '/blog/wealth-prediction-astrology-hindi', destination: '/services/wealth-reading', permanent: true }, // v2.2

      // NOTE (5 Sep 2026): the /learn/sibling-prediction-astrology?lang=hi ->
      // /blog/kitne-bhai-bahan-honge-kundali-se redirect lives in middleware.ts
      // now, NOT here — see that file's header comment for why.

      // ══════════════════════════════════════════════════════════════
      // v1.8 BLOCK A — 55 legacy root URLs from the GSC 404 export.
      // Every destination curl-verified 200 on 5 Sep 2026.
      // v2.2 (17 Dec 2026): lines marked v2.2 retargeted — their old destination answers 410/404 now.
      // ══════════════════════════════════════════════════════════════
      { source: '/what-is-vedic-astrology', destination: '/learn/what-is-vedic-astrology', permanent: true },
      { source: '/ascendant-lagna', destination: '/calculators/free-lagna-calculator', permanent: true }, // v2.2
      { source: '/planets-in-astrology', destination: '/learn/planets-in-astrology', permanent: true },
      { source: '/nakshatra-guide', destination: '/calculators/free-nakshatra-calculator', permanent: true }, // v2.2
      { source: '/navamsa-chart-guide', destination: '/learn/navamsa-chart-guide', permanent: true },
      { source: '/moon-sign', destination: '/calculators/free-rashi-calculator', permanent: true }, // v2.2
      { source: '/sade-sati-calculator', destination: '/calculators/free-sade-sati-calculator', permanent: true },
      { source: '/rashi-calculator', destination: '/calculators/free-rashi-calculator', permanent: true },
      { source: '/nakshatra-calculator', destination: '/calculators/free-nakshatra-calculator', permanent: true },
      { source: '/lagna-calculator', destination: '/calculators/free-lagna-calculator', permanent: true },
      { source: '/dasha-calculator', destination: '/calculators/free-dasha-calculator', permanent: true },
      { source: '/manglik-dosh-calculator', destination: '/calculators/free-manglik-dosh-calculator', permanent: true },
      { source: '/free-child-birth-muhurat-calculator', destination: '/calculators/free-child-birth-muhurat-calculator', permanent: true },
      { source: '/child-birth-muhurat', destination: '/calculators/free-child-birth-muhurat-calculator', permanent: true },
      { source: '/kundali-matching', destination: '/kundali-milan', permanent: true },
      { source: '/compatibility', destination: '/kundali-milan', permanent: true },
      { source: '/about', destination: '/founder', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/refund-policy', destination: '/refund', permanent: true },
      { source: '/astrologer-gurugram', destination: '/contact', permanent: true }, // v2.2 (was 2 hops via /astrologer-delhi)
      { source: '/astrologer-noida', destination: '/contact', permanent: true }, // v2.2
      { source: '/astrologer-gurgaon', destination: '/contact', permanent: true }, // v2.2
      { source: '/astrologer-ghaziabad', destination: '/contact', permanent: true }, // v2.2
      { source: '/astrologer-chennai', destination: '/services', permanent: true },
      { source: '/astrologer-ahmedabad', destination: '/services', permanent: true },
      { source: '/astrologer-faridabad', destination: '/contact', permanent: true }, // v2.2
      { source: '/career-prediction-astrology', destination: '/services/career-pivot', permanent: true }, // v2.2
      { source: '/promotion-prediction-astrology', destination: '/services/career-pivot', permanent: true }, // v2.2
      { source: '/best-career-birth-chart', destination: '/services/career-pivot', permanent: true }, // v2.2
      { source: '/private-job-vs-business-prediction', destination: '/services/career-pivot', permanent: true }, // v2.2
      { source: '/digital-career', destination: '/services/career-pivot', permanent: true }, // v2.2
      { source: '/business-success-prediction', destination: '/business', permanent: true },
      { source: '/health-prediction-astrology', destination: '/calculators/free-health-prediction-calculator', permanent: true }, // v2.2
      { source: '/family-life-prediction-astrology', destination: '/family', permanent: true },
      { source: '/number-of-children-prediction', destination: '/calculators/free-santan-yog-calculator', permanent: true }, // v2.2
      { source: '/child-birth-prediction', destination: '/calculators/free-santan-yog-calculator', permanent: true }, // v2.2
      { source: '/second-marriage-possibility', destination: '/calculators/free-second-marriage-calculator', permanent: true }, // v2.2
      { source: '/legal-case-prediction', destination: '/legal', permanent: true },
      { source: '/land-dispute-resolution', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/dhan-yoga', destination: '/services/wealth-reading', permanent: true }, // v2.2
      { source: '/dhan-yoga-analysis', destination: '/services/wealth-reading', permanent: true }, // v2.2
      { source: '/millionaire-yoga-prediction', destination: '/services/wealth-reading', permanent: true }, // v2.2
      { source: '/sudden-wealth-prediction', destination: '/services/wealth-reading', permanent: true }, // v2.2
      { source: '/wealth-growth-timing', destination: '/services/wealth-reading', permanent: true }, // v2.2
      { source: '/financial-loss-prediction', destination: '/services/wealth-reading', permanent: true }, // v2.2
      { source: '/investment-success-prediction', destination: '/services/wealth-reading', permanent: true }, // v2.2
      { source: '/property-prediction-astrology', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/property-investment-prediction', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/real-estate-success-prediction', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/best-time-to-buy-property', destination: '/services/property-yog', permanent: true }, // v2.2
      { source: '/saturn-transit-2026', destination: '/calculators/free-sade-sati-calculator', permanent: true }, // v2.2
      { source: '/navratri-astrology-2026', destination: '/events/sharad-navratri-2026', permanent: true },
      { source: '/guru-purnima-astrology', destination: '/events/guru-purnima-2026', permanent: true },
      { source: '/amavasya-significance-astrology', destination: '/panchang', permanent: true },
      { source: '/report', destination: '/pricing', permanent: true },
      { source: '/blog/rahu-ketu-axis-2026-karmic-shift', destination: '/blog', permanent: true },
      { source: '/blog/shani-gochar-2026-saturn-transit', destination: '/calculators/free-sade-sati-calculator', permanent: true }, // v2.2
      { source: '/learn/raksha-bandhan-swapna-shastra', destination: '/swapna', permanent: true },

      // ══════════════════════════════════════════════════════════════
      // v1.8 BLOCK B — festival slug renames (99 URLs). See header.
      // ══════════════════════════════════════════════════════════════
      ...festivalRenameRedirects(),

      // ══════════════════════════════════════════════════════════════
      // v1.8 BLOCK C — festivals missing from festivals_master (132 URLs) -> /events (v2.0).
      // HOLDING redirect. Delete a line once its row is restored.
      // ══════════════════════════════════════════════════════════════
      ...retiredFestivalRedirects(),

      // ══════════════════════════════════════════════════════════════
      // v1.8 BLOCK D — retired /<domain>/panchang routes (15 URLs).
      // ══════════════════════════════════════════════════════════════
      ...domainPanchangRedirects(),

      // ══════════════════════════════════════════════════════════════
      // v1.9 BLOCK E — duplicate festival blog pages merged into /events
      // (18 Oct 2026). Blog rows 1115-1118 unpublished, not deleted.
      // ══════════════════════════════════════════════════════════════
      { source: '/blog/dhanteras-2026', destination: '/events/dhanteras-2026', permanent: true },
      { source: '/blog/govardhan-puja-2026', destination: '/events/govardhan-puja-2026', permanent: true },
      { source: '/blog/bhai-dooj-2026', destination: '/events/bhai-dooj-2026', permanent: true },
      { source: '/blog/kartik-purnima-2026', destination: '/events/kartik-purnima-2026', permanent: true },
    ];
  },
  // ──────────────────────────────────────────────────────────────────
  // STATIC ASSET CACHING
  // /diagrams/ holds immutable hast-rekha SVGs (EN + HI). A changed diagram
  // always ships under a new filename, so these can be cached for 1 year.
  // ──────────────────────────────────────────────────────────────────
  async headers() {
    return [
      {
        source: '/diagrams/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
module.exports = nextConfig;
