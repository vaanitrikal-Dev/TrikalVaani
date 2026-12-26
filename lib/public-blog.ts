// ════════════════════════════════════════════════════════════════════════════
// 🔱 TRIKAAL VAANI — CEO PROTECTION HEADER
// File:     lib/public-blog.ts
// Version:  v1.1 (26 Dec 2026) — 9 posts Rohiit approved 15–25 Dec added (101 now). Nothing else changed.
// (previous) Version: v1.0 (12 Dec 2026) — NEW. Which /blog/<slug> pages are public.
// Owner:    Rohiit Gupta, Chief Vedic Architect
//
// Since 12 Dec 2026 (app/blog/[slug]/page.tsx v4.4) only blog posts Rohiit
// approved (blog_posts.noindex = false) are public; every other /blog/<slug>
// answers 404. Calculator pages are client components with hard-coded article
// slugs, so they check this list before drawing a link: a slug not in the list
// is shown as plain text (no link to a 404 page).
//
// SOURCE: select slug from blog_posts where is_published and noindex = false,
// run 12 Dec 2026 (92 rows); re-run 26 Dec 2026 (101 rows). When Rohiit approves more posts, add their slugs
// here in the next deploy — until then those calculator mentions stay plain text.
// ════════════════════════════════════════════════════════════════════════════

export const PUBLIC_BLOG_SLUGS: ReadonlySet<string> = new Set<string>([
  '2027-ashubh-rashi-kantak-shani-hindi',
  '36-guna-milan-explained',
  '36-guna-milan-explained-hindi',
  '7th-house-weak-marriage-delay-reasons',
  'ai-hast-rekha-reading-online',
  'ai-palm-reading-online-hast-rekha',
  'amavasya-kab-hai-2026',
  'amavasya-tarpan-remedies',
  'amavasya-tarpan-remedies-hindi',
  'animal-dreams-meaning-hindu-astrology',
  'best-pitra-dosh-remedies-hindi',
  'bete-ki-shaadi-mein-deri-ke-karan-aur-upay',
  'bhakoot-dosh-explained',
  'bhakoot-dosh-explained-hindi',
  'budh-mahadasha-career-mercury',
  'business-loss-astrology-kab-tak-chalega',
  'chandra-mahadasha-mental-health',
  'chat-mangni-pat-vivah-ke-upay',
  'datta-jayanti-par-ghee-ka-diya-upay',
  'death-in-dream-meaning-hindu-astrology',
  'december-2026-vivah-muhurat',
  'dhanu-sankranti-2026',
  'dream-timing-brahma-muhurat-astrology',
  'durghatna-yog-vedic-jyotish-mangal-rahu-ketu-guide',
  'ex-wapas-aayega-ya-nahi-astrology',
  'ganesh-chaturthi-vrat-ke-niyam',
  'ganesh-chaturthi-vrat-niyam',
  'guru-gochar-2027',
  'guru-mahadasha-wisdom-growth',
  'hath-ki-rekha-kaise-dekhe',
  'how-to-check-kaal-sarp-dosh',
  'how-to-check-kaal-sarp-dosh-hindi',
  'is-mahine-ki-amavasya-kab-hai',
  'is-rahu-ketu-transit-2026-dangerous',
  'january-2027-vivah-muhurat',
  'jeevan-rekha-life-line-matlab',
  'karz-mukti-ke-liye-jyotish-upay',
  'karz-mukti-ramban-upay',
  'karz-mukti-remedies-astrology',
  'karz-mukti-remedies-astrology-hindi',
  'ketu-mahadasha-vairagya-symptoms',
  'kundali-mein-rajyog-kaise-dekhen',
  'kundli-matching-guide',
  'kundli-matching-guide-hindi',
  'life-event-dreams-meaning-hindu-astrology',
  'makar-sankranti-2027',
  'mangal-dosh-marriage-compatibility',
  'mangal-dosh-marriage-compatibility-hindi',
  'mangal-dosh-remedies-hindi',
  'mesh-mein-shani-neech-2027',
  'mithun-rashi-2027-bhavishyavani-hindi',
  'mokshada-ekadashi-2026',
  'mokshada-ekadashi-2026-date-parana-time',
  'palm-line-reading-how-to-read-palm-lines',
  'pati-patni-jhagda-shukravar-upay',
  'pitru-dosh-meaning-remedies',
  'putrada-ekadashi-2027-date-parana-time',
  'rahu-antardasha-confusion-symptoms',
  'rahu-ketu-gochar-2026-khatarnak-hai-kya',
  'rahu-ketu-gochar-2026-naukri-career-par-asar',
  'rahu-ketu-gochar-2026-pyar-rishtey-par-asar',
  'rahu-ketu-gochar-2026-vidyarthiyon-par-asar',
  'rahu-ketu-gochar-2026-vyapar-par-asar',
  'rahu-ketu-gochar-2027',
  'rahu-ketu-manifestation-astrology-hindi',
  'rahu-ketu-transit-2026-effect-on-business',
  'rahu-ketu-transit-2026-effect-on-love-relationships',
  'rahu-ketu-transit-2026-effect-on-students',
  'rahu-ketu-transit-2026-effect-on-working-professionals',
  'rahu-ki-mahadasha-ke-upay',
  'rahu-mahadasha-effects-guide',
  'rahu-mahadasha-remedies',
  'santan-prapti-mein-deri-astrology-upay',
  'sapne-ka-sahi-samay-brahma-muhurat-astrology',
  'sapne-mein-hathi-sher-mor-ullu-dekhne-ka-matlab',
  'sapne-mein-mrityu-dekhna-ka-matlab',
  'sapne-mein-saanp-dekhna-ka-matlab',
  'sapne-mein-shaadi-pariksha-paisa-dekhne-ka-matlab',
  'saturn-aries-2027-neecha-analysis',
  'saturn-retrograde-2026',
  'shani-gochar-2027-kya-hota-hai',
  'shani-gochar-2027-meaning-guide',
  'shani-gochar-2027-sampoorna-margdarshan',
  'shani-mahadasha-effects-guide',
  'shani-mahadasha-mein-job-kyon-nahi-milti',
  'shani-vakri-2026-shani-margi-kab-hogi',
  'shukra-antardasha-vivah-yog',
  'simha-rashi-2027-bhavishyavani-hindi',
  'snake-in-dream-meaning-hindu-astrology',
  'som-pradosh-vrat-shadi-ke-upay',
  'star-triangle-square-on-palm-meaning',
  'surya-mahadasha-government-job',
  'swapna-shastra-sapne-ka-matlab-hindi',
  'swapna-shastra-vedic-dream-interpretation-guide',
  'tara-tribhuj-chaturbhuj-palm-matlab',
  'tulsi-vivah-2026-vidhi-muhurat',
  'vimshottari-dasha-kaise-calculate-karein',
  'what-is-ketu',
  'what-is-mangal-dosha',
  'what-is-mangal-dosha-hindi',
  'what-is-rahu',
]);

/** true when /blog/<slug> is a public (Rohiit-approved) page */
export const isPublicBlog = (slug?: string | null): boolean =>
  typeof slug === 'string' && PUBLIC_BLOG_SLUGS.has(slug);

// END — lib/public-blog.ts v1.1
