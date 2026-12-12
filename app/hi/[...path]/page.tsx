// ════════════════════════════════════════════════════════════════════════════
// 🔱 TRIKAAL VAANI — CEO PROTECTION HEADER
// ════════════════════════════════════════════════════════════════════════════
// File:    app/hi/[...path]/page.tsx
// Version: v1.8 (12 Dec 2026) — FRESH START (approved by Rohiit 12 Dec 2026): a national Hindi
//          festival page outside today..+92 days is no longer served (404). City copies
//          (/hi/<city>/...) now answer 410 from middleware.ts v1.3 and never reach this file.
// Version: v1.7 (24 Nov 2026) — Next 16 upgrade (Vercel->Cloudflare move, Rohiit approved): params/searchParams now awaited. Nothing else changed.
// Version: v1.6 (19 Nov 2026) — national Hindi festival page indexable only when its date is
//          today..+92 days (lib/index-policy.ts). Approved by Rohiit 19 Nov 2026.
// Previous: v1.5 (6 Nov 2026) — ONE PAGE, ALL CITIES: a Hindi city copy NOT in
//          lib/city-index-keep.ts now 301-redirects to /hi/<slug>#<city>. Kept city pages
//          and all national pages render exactly as before.
// Previous: v1.4 (6 Nov 2026) — CITY pages (/hi/<city>/<slug>) get robots noindex,follow unless
//          the path is in lib/city-index-keep.ts (Google thin-content manual action, approved by
//          Rohiit 6 Nov 2026). National /hi/<slug> pages are unchanged (always index).
// Previous: v1.3 (16 Oct 2026) — og/twitter image = festivalOgImage(content) (editorial_rulings #20)
// Previous: v1.2 (28 Aug 2026)
// Owner:   Rohiit Gupta, Chief Vedic Architect
//
// Hindi festival pages, national and city, from one file.
//
//     /hi/ganesh-chaturthi-kab-hai              one segment  → national
//     /hi/hyderabad/ganesh-chaturthi-kab-hai    two segments → city
//
// ── WHY A CATCH-ALL AND NOT TWO ROUTES ─────────────────────────────────────
//
// v1.0 shipped these as app/hi/[slug]/page.tsx and
// app/hi/[domain]/[slug]/page.tsx and the build failed:
//
//     Error: You cannot use different slug names for the same dynamic path
//            ('domain' !== 'slug')
//
// Next.js requires that the dynamic segment in a given position carry ONE
// name across the whole tree. Both of those routes put a dynamic segment
// immediately under /hi/, one called [domain] and one called [slug], and that
// is not allowed. The mistake was mine: [domain] was copied from the English
// route without checking what it would collide with under /hi/.
//
// A single catch-all cannot have that conflict, and it is one file rather than
// two nearly identical ones.
//
// ── PRECEDENCE, AND THE COMPATIBILITY PAGES ────────────────────────────────
//
// A catch-all matches everything under /hi/, so it is worth being explicit
// about what that does and does not affect.
//
// It does not shadow a static route: Next.js resolves static segments before
// dynamic ones and dynamic before catch-alls. If app/hi/compatibility/... is
// ever added it wins on its own path, untouched by this file.
//
// Checked on 28 Aug 2026: there is no app/hi directory in the repo at all, and
// /hi/compatibility/dhanu-kanya returns 404 live even though 144 such URLs sit
// in the sitemap. Those pages are already broken and this route neither
// created nor worsens that — but it is worth fixing separately.
//
// Anything this route cannot resolve to a festival calls notFound(), so the
// worst case here is a 404, never a wrong page served under a Hindi URL.
// ════════════════════════════════════════════════════════════════════════════

import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import FestivalPillar, {
  ALL_CITIES, CITY_SLUGS, SITE_URL, AUTHOR_NAME, AUTHOR_TITLE,
  resolveFestival, getContent, festivalOgImage, getLocalTerm, getVisarjan, baseSlug, buildMeta,
} from "@/components/festival/FestivalPillar";
import { isCityPageIndexable } from "@/lib/city-index-keep";
import { isFestivalInIndexWindow } from "@/lib/index-policy"; // v1.6

export const revalidate = 86400;
export const dynamicParams = true;

type Params = { params: Promise<{ path: string[] }> };

/**
 * Split the path into a city (optional) and a festival slug.
 *
 * One segment  → national.  Two → city first, festival second, matching the
 * English order so the two languages read the same way round.
 * Anything else, or an unknown city, resolves to null and the caller 404s.
 */
function parse(path: string[]) {
  if (!path?.length || path.length > 2) return null;
  if (path.length === 1) return { citySlug: null, slug: path[0] };
  const [citySlug, slug] = path;
  if (!CITY_SLUGS.has(citySlug)) return null;
  return { citySlug, slug };
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const params = await props.params;
  const p = parse(params.path);
  if (!p) return {};
  const city = p.citySlug ? ALL_CITIES.find(c => c.slug === p.citySlug) : null;
  if (p.citySlug && !city) return {};

  const f = await resolveFestival(p.slug, "hi");
  if (!f) return {};
  const [content, local, visarjan] = await Promise.all([
    getContent(baseSlug(f.festival_slug), "hi"),
    city ? getLocalTerm(baseSlug(f.festival_slug), city.state) : Promise.resolve(null),
    getVisarjan(baseSlug(f.festival_slug),
                city?.latitude ?? 28.6139, city?.longitude ?? 77.209,
                city?.name ?? "New Delhi"),
  ]);

  // Composed per city — the content row is written once per festival and
  // carries no city or state. See buildMeta in FestivalPillar.
  const { title, description, keywords } =
    buildMeta({ lang: "hi", festival: f, city, content, local, visarjan });

  const url = city
    ? `${SITE_URL}/hi/${city.slug}/${p.slug}`
    : `${SITE_URL}/hi/${p.slug}`;
  // v1.4 — national page always indexable; a city copy only if in the keep-list
  const indexable = (city ? isCityPageIndexable(`/hi/${city.slug}/${p.slug}`) : true) && isFestivalInIndexWindow(f.date); // v1.6

  // hreflang from alt_lang_slug. The English side keeps the year in its slug,
  // so it is stored per row rather than derived.
  const languages: Record<string, string> = { "hi-IN": url };
  if (content?.alt_lang_slug) {
    languages["en-IN"] = city
      ? `${SITE_URL}/${city.slug}/events/${content.alt_lang_slug}`
      : `${SITE_URL}/events/${content.alt_lang_slug}`;
  }

  // v4.2 (16 Oct 2026): featured image of this festival row (editorial_rulings #20),
  // else /og-default.jpg exactly as before.
  const ogImage = festivalOgImage(content);

  return {
    // absolute — app/layout.tsx sets template "%s | Trikaal Vaani".
    // buildMeta already spends the full 58-char budget, so letting the
    // template append would push the city past Google's cut-off.
    title: { absolute: title }, description, keywords,
    alternates: { canonical: url, languages },
    authors: [{ name: `${AUTHOR_NAME}, ${AUTHOR_TITLE}` }],
    openGraph: { title, description, url, images: [ogImage], type: "article", locale: "hi_IN" },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    robots: {
      index: indexable, follow: true,
      googleBot: { index: indexable, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

export default async function Page(props: Params) {
  const params = await props.params;
  const p = parse(params.path);
  if (!p) notFound();

  const city = p.citySlug ? ALL_CITIES.find(c => c.slug === p.citySlug) ?? null : null;
  if (p.citySlug && !city) notFound();

  const festival = await resolveFestival(p.slug, "hi");
  if (!festival) notFound();

  // v1.8 — only festivals of the next ~3 months are public
  if (!city && !isFestivalInIndexWindow(festival.date)) notFound();

  // v1.5 — retired Hindi city copy → the city's row on the national Hindi page
  if (city && !isCityPageIndexable(`/hi/${city.slug}/${p.slug}`)) {
    permanentRedirect(`/hi/${p.slug}#${city.slug}`);
  }

  // A regional festival renders only where it is observed.
  if (city && festival.festival_scope === "regional" && festival.home_states?.length &&
      !festival.home_states.includes(city.state)) notFound();

  return <FestivalPillar festival={festival} city={city} lang="hi" />;
}

// END — app/hi/[...path]/page.tsx v1.8 | Trikaal Vaani | Rohiit Gupta
