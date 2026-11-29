import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getSeoPageBySlug,
  getClusterPages,
  getRelatedPages,
  getAllPublishedSlugs,
} from '@/lib/seo-content'
import SeoPageLayout from '@/components/seo/SeoPageLayout'
import SiteNav from '@/components/layout/SiteNav' // v2.4
import {
  normalizeCitations,
  normalizeGlossary,
  normalizeInfobox,
  citationSchema,
  entitySchema,
  glossarySchema,
  stripCites,
  normalizeHeroImage,
  ogImageFor,
} from '@/lib/wiki'
import { isLearnIndexable } from '@/lib/index-policy' // v2.5

/* ============================================================
   TRIKAL VAANI — /learn/[slug]
   VERSION: 2.7 (29 Nov 2026) — VideoObject JSON-LD when body_content has a
     !youtube[Caption](url) line (SeoPageLayout v2.2 renders the player). Approved by
     Rohiit 29 Nov 2026. Nothing else changed.
   VERSION: 2.6 (24 Nov 2026) — Next 16 upgrade (Vercel->Cloudflare move, Rohiit approved): params/searchParams now awaited. Nothing else changed.
   VERSION: 2.5 — NOINDEX UNTIL REVIEWED (19 Nov 2026)
   ============================================================
   CHANGE v2.5: robots noindex,follow unless the slug is in
     lib/index-policy.ts LEARN_INDEX_KEEP (Google thin-content recovery,
     approved by Rohiit 19 Nov 2026). Page stays live. Nothing else changed.
   ============================================================
   PREVIOUS: VERSION 2.4 — SITE MENU (18 Oct 2026)
   ============================================================
   CHANGE v2.4: Site menu (SiteNav) added — the page had no menu; pt-16
     wrapper so the fixed 64px menu does not cover content. Nothing else
     changed.
   ============================================================
   PREVIOUS: VERSION 2.3 — GOOGLE DISCOVER FEATURED IMAGE (16 Oct 2026)
   ============================================================
   CHANGE v2.3 (editorial_rulings #20): openGraph + twitter now carry an image
     (they had none — /learn pages shared with no preview image) = the page's
     hero_image when filled, else /og-default.jpg; Article.image in JSON-LD the
     same. Visible image in the Infobox comes from SeoPageLayout v2.1.
     Requires lib/wiki.ts v1.3 and lib/seo-content.ts v5.
   ============================================================
   PREVIOUS: VERSION 2.2 — TRIKAAL VAANI STANDARD FORMAT (27 Sep 2026)
   ============================================================
   CHANGE v2.2 (editorial_rulings #8 G — same format as /blog v3.6):
     • Article.citation = Chapter/Book (+ Quotation of the mool shlok where
       allowed) from seo_pillar_pages.citations; legacy classical_ref string
       when a page has none yet.
     • Article.about / mentions — verified Wikipedia/Wikidata entities only.
     • DefinedTermSet from seo_pillar_pages.glossary.
     • BreadcrumbList: Home › Learn › <cluster pillar> › page when the cluster
       has a pillar page (else the old cluster item, unchanged).
     • Visible Infobox / Contents / Glossary / References: SeoPageLayout v2.0.
     Requires lib/wiki.ts v1.0 and components/wiki/WikiBlocks.tsx v1.0.
   ============================================================
   PREVIOUS: VERSION 2.1 — BUILD COST (6 Sep 2026)
   ============================================================
   CHANGE v2.1 — the ONLY change from v2.0 is generateStaticParams below.
     Vercel build log: 2m59s of a 3m20s build is "Generating static pages
     (1029)". 133 of those are /learn/[slug], rebuilt on every one of 353
     deployments this cycle. Build CPU = $40.80 of a $45.70 bill.

     v2.1 pre-renders the top 20 by `priority` (getAllPublishedSlugs already
     returns them ordered by priority DESC — confirmed in lib/seo-content.ts).
     The other 113 are NOT removed: dynamicParams defaults to true, so they
     render on first request and then serve from the ISR cache
     (revalidate = 86400, unchanged). All 133 stay in the sitemap —
     app/sitemap-seo.ts calls getAllPublishedSlugs() separately and is
     deliberately NOT touched, so it still emits every URL.

     Rollback: delete `.slice(0, PRERENDER_COUNT)` on the line below.

   ============================================================
   VERSION: 2.0 — PATH A BILINGUAL (5 Sep 2026)
   SIGNED: ROHIIT GUPTA, CEO
   ============================================================
   WHY v2.0 EXISTS — this route was throwing 500s in production:

     GET /learn/inheritance-wealth-prediction  500 [error/serverless]
       Page changed from static to dynamic at runtime,
       reason: searchParams.lang
     GET /learn/jupiter-leo-2026-12-rashis     500 [error/serverless]
       Page changed from static to dynamic at runtime,
       reason: no-store fetch .../seo_pillar_pages?select=*&slug=eq...

   TWO CAUSES, BOTH FIXED:
     (1) THIS FILE read `searchParams.lang` in generateMetadata AND in the page
         component, while also exporting generateStaticParams() + revalidate.
         Next.js prerenders such a route; touching searchParams at runtime is a
         hard contradiction and Next bails with a 500. v2.0 removes searchParams
         from this file entirely.
     (2) lib/seo-content.ts forced `cache: 'no-store'`, which is the same
         contradiction from the data side. Fixed there in v3 of that file
         (now `next: { revalidate: 300, tags: ['seo-pages'] }`).
         BOTH files must ship together — fixing only one leaves the 500.

   WHAT THIS MEANS FOR HINDI — PATH A, decided by Rohiit:
     The legacy `?lang=hi` query-param toggle is GONE. Hindi now lives the way
     it already does everywhere else on this codebase: a fully separate row with
     its own indexable URL, pointed to by the `hindi_slug` column. The
     "हिंदी में पढ़ें" link below already preferred hindi_slug; it is now the
     only mechanism, so there is one Hindi URL per page and Google can index it.

     Query-param language variants were never going to rank — Google treats
     /learn/x and /learn/x?lang=hi as the same URL. A real Hindi slug is the
     whole point of Path A.

   MIGRATION STATE AT TIME OF WRITING (measured against Supabase, 5 Sep 2026):
     seo_pillar_pages: 133 rows, all published
       • 16 rows have hindi_slug  -> Path A ready, Hindi link works
       • 41 rows have legacy title_hi + body_content_hi
       • only 2 rows have both
     So ~39 pages lose their (unindexable) ?lang=hi view until a hindi_slug is
     filled in for them. Their Hindi TEXT is not deleted — body_content_hi and
     title_hi stay in the table, untouched, ready to be promoted into real
     Hindi rows. This is a content task, not a code task.

   ALSO FIXED HERE: getSeoPageBySlug was being called THREE times per render
     (once in generateMetadata, twice inside the page's own Promise.all — the
     second call re-fetched the identical row purely to read .cluster). With
     no-store that was 3 uncached Postgres round trips per request. The page
     now fetches once.
   ============================================================ */

export const revalidate = 86400

// v2.7 — server-side copy of the YouTube id parser (SeoPageLayout is a client
// module, so its helper cannot be called from this server component).
function extractYouTubeId(url: string): string | null {
  const patterns = [
    /youtube\.com\/shorts\/([\w-]{11})/,
    /youtube\.com\/watch\?v=([\w-]{11})/,
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
  ]
  for (const re of patterns) {
    const m = url.match(re)
    if (m) return m[1]
  }
  return null
}

interface Props {
  params: Promise<{ slug: string }>
}

/* ── generateStaticParams ── */
// v2.1 — pre-render the 20 highest-priority pages only.
// getAllPublishedSlugs() is already ordered by priority DESC.
const PRERENDER_COUNT = 20

export async function generateStaticParams() {
  const slugs = await getAllPublishedSlugs()
  return slugs.slice(0, PRERENDER_COUNT).map(({ slug }) => ({ slug }))
}

/* ── generateMetadata ── */
export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const page = await getSeoPageBySlug(params.slug)
  if (!page) return {}

  // v2.0: one page, one language, one canonical. The Hindi twin is its own
  // URL (see hindi_slug) and carries its own metadata.
  const displayTitle = page.title_en
  const canonical = `https://trikalvaani.com/learn/${page.slug}`
  // v2.3: featured image (editorial_rulings #20)
  const hero = normalizeHeroImage(page.hero_image)
  const og = ogImageFor(hero)

  return {
    // FIX (Sep 2026): was `title: \`${displayTitle} | Trikaal Vaani\``, a plain
    // string. A plain string is passed through the ROOT layout's title template
    // (app/layout.tsx -> title.template = "%s | Trikaal Vaani"), so every single
    // /learn/ page was shipping a DOUBLE brand suffix in <title>, e.g.
    //   "Inheritance Wealth Prediction ... | Trikaal Vaani | Trikaal Vaani"
    // That is 32 wasted characters on every page and pushed real titles past
    // Google's ~60-char display limit — a direct cause of high-impression /
    // zero-click behaviour on /learn/ pages. `{ absolute: ... }` bypasses the
    // template, which is the same pattern app/blog/[slug]/page.tsx already uses.
    title: { absolute: `${displayTitle} | Trikaal Vaani` },
    description: page.meta_description,
    keywords: [page.primary_keyword, ...page.secondary_keywords, ...page.lsi_keywords].join(', '),
    authors: [{ name: page.eeat_author, url: 'https://trikalvaani.com/about' }],
    alternates: {
      canonical,
      languages: {
        'en-IN': `https://trikalvaani.com/learn/${page.slug}`,
        // v2.0: hreflang now points at the REAL Hindi URL (Path A). Previously
        // it advertised ?lang=hi, which Google folds into the English URL —
        // an hreflang pair that pointed at itself.
        ...(page.hindi_slug
          ? { 'hi-IN': `https://trikalvaani.com/blog/${page.hindi_slug}` }
          : {}),
      },
    },
    openGraph: {
      title: displayTitle,
      description: page.meta_description,
      url: canonical,
      siteName: 'Trikaal Vaani',
      locale: 'en_IN',
      type: 'article',
      images: [{ url: og.url, width: og.width, height: og.height, alt: hero?.alt ?? displayTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: displayTitle,
      description: page.meta_description,
      site: '@trikalvaani',
      images: [og.url],
    },
    robots: {
      index: isLearnIndexable(page.slug), // v2.5
      follow: true,
      googleBot: { index: isLearnIndexable(page.slug), follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
    },
  }
}

/* ── Page Component ── */
export default async function SeoLearnPage(props: Props) {
  const params = await props.params;
  // v2.0: ONE fetch. The old code called getSeoPageBySlug twice inside this
  // Promise.all — the second call re-fetched the same row only to read
  // .cluster — and generateMetadata makes a third. React's cache() would have
  // de-duplicated them but this repo pins react 18.2.0, where cache() is not
  // available. Sequencing the cluster/related fetches off the single row is
  // the fix that works here.
  const page = await getSeoPageBySlug(params.slug)

  if (!page) notFound()

  const [clusterPages, relatedPages] = await Promise.all([
    getClusterPages(page.cluster),
    getRelatedPages(page.cluster, page.slug),
  ])

  // v2.0: no ?lang=hi swap. This page is the English page; Hindi is its own
  // URL. displayPage is kept as a named binding so SeoPageLayout and the
  // schema blocks below stay byte-identical to v1.
  const displayPage = page

  /* ── JSON-LD Schemas ── */
  const schemas: object[] = []
  // v2.2 — standard-format data
  const canonicalUrl = `https://trikalvaani.com/learn/${page.slug}`
  const citations = normalizeCitations(page.citations)
  const glossary = normalizeGlossary(page.glossary)
  const infobox = normalizeInfobox(page.infobox)
  const pillar = clusterPages.find(p => p.page_type === 'pillar' && p.slug !== page.slug) ?? null
  const entityText = [page.geo_answer ?? '', stripCites(page.body_content ?? ''), ...infobox.map(r => r.value)].join(' \n ')

  // Article schema
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: displayPage.title_en,
    description: page.meta_description,
    author: {
      '@type': 'Person',
      name: 'Rohiit Gupta',
      jobTitle: 'Chief Vedic Architect',
      url: 'https://trikalvaani.com/about',
      worksFor: { '@type': 'Organization', name: 'Trikaal Vaani' },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Trikaal Vaani',
      url: 'https://trikalvaani.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://trikalvaani.com/logo.png',
      },
    },
    dateModified: page.created_at,
    image: [ogImageFor(normalizeHeroImage(page.hero_image)).url], // v2.3
    mainEntityOfPage: `https://trikalvaani.com/learn/${page.slug}`,
    inLanguage: 'en-IN',
    keywords: page.primary_keyword,
    // v2.2
    ...(citations.length
      ? { citation: citations.map(c => citationSchema(c, false)) }
      : page.classical_ref
        ? { citation: page.classical_ref }
        : {}),
    ...entitySchema(glossary, entityText),
  })

  // v2.2 — DefinedTermSet
  const gls = glossarySchema(canonicalUrl, false, glossary)
  if (gls) schemas.push(gls)

  // FAQPage schema (English only for now — see KNOWN REMAINING GAP note above)
  if (page.faq_block?.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq_block.map(faq => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    })
  }

  // v2.7 — VideoObject for the first !youtube[...] line in the body
  const ytLine = (page.body_content ?? '').match(/^!youtube\[([^\]]*)\]\(\s*([^)\s]+)\s*\)\s*$/m)
  const ytId = ytLine ? extractYouTubeId(ytLine[2]) : null
  if (ytLine && ytId) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      '@id': `${canonicalUrl}#video`,
      name: ytLine[1]?.trim() || displayPage.title_en,
      description: page.meta_description,
      thumbnailUrl: [`https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`],
      // proxy: the page's last update (the true upload date is not stored)
      uploadDate: (page as { updated_at?: string }).updated_at ?? page.created_at,
      embedUrl: `https://www.youtube.com/embed/${ytId}`,
      contentUrl: `https://www.youtube.com/watch?v=${ytId}`,
      author: { '@type': 'Person', name: 'Rohiit Gupta', url: 'https://trikalvaani.com/founder' },
      publisher: { '@type': 'Organization', name: 'Trikaal Vaani', url: 'https://trikalvaani.com' },
    })
  }

  // BreadcrumbList schema
  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://trikalvaani.com' },
      { '@type': 'ListItem', position: 2, name: 'Learn', item: 'https://trikalvaani.com/learn' },
      // v2.2: the cluster's pillar page when it exists (a real URL)
      pillar
        ? { '@type': 'ListItem', position: 3, name: pillar.title_en, item: `https://trikalvaani.com/learn/${pillar.slug}` }
        : { '@type': 'ListItem', position: 3, name: page.cluster, item: `https://trikalvaani.com/learn?cluster=${page.cluster}` },
      { '@type': 'ListItem', position: 4, name: displayPage.title_en, item: `https://trikalvaani.com/learn/${page.slug}` },
    ],
  })

  return (
    <>
      <SiteNav />
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* ── Hindi link — Path A only (v2.0) ────────────────────────────────
          The legacy `?lang=hi` fallback branch is removed. It rendered a link
          to a URL that now 500s, and even when it worked Google folded it into
          the English URL, so it never earned a Hindi ranking.

          Rows that still carry title_hi / body_content_hi but no hindi_slug
          simply show no Hindi link until their Hindi twin row is created and
          hindi_slug is filled in. Their Hindi text is still in the table. */}
      {/* v2.4: pt-16 so the fixed 64px SiteNav does not cover content */}
      <div className="pt-16">
      {page.hindi_slug ? (
        <div style={{ maxWidth: '900px', margin: '12px auto 0', padding: '0 16px', textAlign: 'right' }}>
          <Link
            href={`/blog/${page.hindi_slug}`}
            hrefLang="hi"
            style={{ fontSize: '14px', color: '#A08050', textDecoration: 'underline' }}
          >
            हिंदी में पढ़ें →
          </Link>
        </div>
      ) : null}

      <SeoPageLayout
        page={displayPage}
        clusterPages={clusterPages}
        relatedPages={relatedPages}
      />
      </div>
    </>
  )
}
