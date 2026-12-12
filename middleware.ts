/**
 * ============================================================================
 * 🔱 TRIKAL VAANI — CEO PROTECTION HEADER 🔱
 * ============================================================================
 * File:        middleware.ts
 * Version:     v1.3 — FRESH START: removed page families answer 410 Gone
 * Date:        2026-12-12
 * Previous:    v1.2 (2026-09-05) — matcher fix: ':pair' never matched on Next 13.5.1
 *
 * v1.3 (12 Dec 2026, approved by Rohiit: "remove ... keep good pages only",
 *   option "Site se hatao, data rakho"). After Google's 4th rejection the
 *   unreviewed AI page families are taken OFF the site. Data stays in Supabase;
 *   nothing is deleted. These paths now answer 410 Gone + X-Robots-Tag noindex:
 *     /compatibility/*, /hi/compatibility/*          (288 rashi-pair pages)
 *     /learn and /learn/* except lib/index-policy LEARN_INDEX_KEEP
 *     /swapna/<symbol>, /swapna/category/*           (/swapna and /swapna/reading stay)
 *     /panchang/<date>...                            (/panchang itself stays)
 *     /<city>, /<city>/*, /hi/<city>/*  for the 10 cities in app/data/cities.json
 *   A page comes back only by adding it to a keep-list after Rohiit's review.
 * Owner:       Rohiit Gupta, Chief Vedic Architect
 *
 * WHY THIS FILE EXISTS:
 *   next.config.js `redirects()` ALWAYS forwards the original request's
 *   query string to the destination (this is documented, unconditional
 *   Next.js behaviour — there is no config option to strip it). That made
 *   the old /learn/sibling-prediction-astrology?lang=hi redirect land on
 *   /blog/kitne-bhai-bahan-honge-kundali-se?lang=hi instead of the clean
 *   URL. The page still rendered correctly (200) either way — this was
 *   purely cosmetic — but Rohiit asked for the exact clean URL.
 *
 *   Middleware runs before next.config.js redirects and lets us build the
 *   destination URL manually (new URL(pathname, origin)) WITHOUT copying
 *   the incoming search params, which is the only way to actually drop
 *   ?lang=hi during the redirect.
 *
 *   The `matcher` below scopes this middleware to only the paths it needs
 *   (v1.1 added the compatibility pair pages) — it does not run on any other
 *   request, so there is zero performance impact anywhere else on the site.
 *
 * ACTION NEEDED IN next.config.js:
 *   The now-redundant entry added in v1.5 (source:
 *   '/learn/sibling-prediction-astrology' with the ?lang=hi `has` match)
 *   should be REMOVED from next.config.js's redirects() array, since this
 *   middleware now owns that redirect and having both is dead/confusing
 *   config. A matching v1.6 next.config.js is provided separately with
 *   that one entry removed — everything else unchanged.
 * ============================================================================
 */
import { NextRequest, NextResponse } from 'next/server';
import { LEARN_INDEX_KEEP } from './lib/index-policy'; // v1.3

// v1.3 — the 10 city slugs of app/data/cities.json (city hubs + city copies).
const CITIES = ['delhi', 'mumbai', 'noida', 'gurgaon', 'bangalore', 'hyderabad', 'pune', 'kolkata', 'chennai', 'ahmedabad'];

/** v1.3 — true when this path belongs to a family taken off the site. */
function isGone(pathname: string): boolean {
  const p = pathname.replace(/\/+$/, '') || '/';
  const seg = p.split('/').filter(Boolean);
  if (seg[0] === 'compatibility' && seg.length >= 2) return true;
  if (seg[0] === 'hi' && seg[1] === 'compatibility') return true;
  if (seg[0] === 'learn') {
    if (seg.length === 1) return true; // the /learn hub lists every removed page
    return !(seg.length === 2 && LEARN_INDEX_KEEP.has(seg[1]));
  }
  if (seg[0] === 'swapna' && seg.length >= 2 && seg[1] !== 'reading') return true;
  if (seg[0] === 'panchang' && seg.length >= 2) return true;
  if (CITIES.includes(seg[0])) return true;
  if (seg[0] === 'hi' && seg.length >= 2 && CITIES.includes(seg[1])) return true;
  return false;
}

const GONE_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page removed | Trikaal Vaani</title><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="font-family:system-ui,sans-serif;background:#080B12;color:#e2e8f0;text-align:center;padding:64px 16px"><h1 style="color:#fcd34d">This page has been removed</h1><p>यह पेज हटा दिया गया है।</p><p><a href="/" style="color:#fcd34d">Trikaal Vaani home</a> · <a href="/calculators" style="color:#fcd34d">Free calculators</a></p></body></html>`;

export function middleware(request: NextRequest) {
  const { pathname, searchParams, origin } = request.nextUrl;

  // v1.3 — removed families answer 410 Gone before anything else
  if (isGone(pathname)) {
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex', 'cache-control': 'public, max-age=3600' },
    });
  }

  if (
    pathname === '/learn/sibling-prediction-astrology' &&
    searchParams.get('lang') === 'hi'
  ) {
    // Clean destination — no leftover query string.
    const destination = new URL('/blog/kitne-bhai-bahan-honge-kundali-se', origin);
    return NextResponse.redirect(destination, 308); // 308 = permanent, same as next.config.js redirects
  }

  // ── v1.1: compatibility Hindi consolidation (5 Sep 2026) ──────────────────
  //
  // /compatibility/{pair}?lang=hi and /hi/compatibility/{pair} served the SAME
  // Hindi page, both returned 200, and each declared itself canonical. GSC over
  // the 3 months to 2 Sep 2026 shows the ?lang=hi variants holding thousands of
  // impressions at 0.30-0.70% CTR — the classic signature of a split signal
  // that Google never consolidated.
  //
  // app/compatibility/[pair]/page.tsx v1.5 stops ADVERTISING the query URL
  // (canonical, hreflang, toggle, related links). This redirect stops it
  // EXISTING, which is what actually collapses the duplicate.
  //
  // Safe for the wrapper: app/hi/compatibility/[pair]/page.tsx imports the
  // component and calls it with searchParams {lang:'hi'} in-process. That is a
  // function call, not an HTTP request, so it never reaches middleware and
  // cannot loop.
  if (pathname.startsWith('/compatibility/') && searchParams.get('lang') === 'hi') {
    const pair = pathname.slice('/compatibility/'.length);
    // Guard against a trailing slash or a nested path producing a broken target.
    if (pair && !pair.includes('/')) {
      // new URL(...) built by hand so the ?lang=hi is NOT carried over — the
      // same reason this file exists at all (see the note above).
      const destination = new URL(`/hi/compatibility/${pair}`, origin);
      return NextResponse.redirect(destination, 308);
    }
  }

  return NextResponse.next();
}

// Scoped matcher — this middleware runs ONLY for these paths. Every other
// request on the site bypasses this file entirely, so there is no measurable
// performance cost site-wide.
//
// v1.2 (5 Sep 2026) — MATCHER FIX. v1.1 shipped '/compatibility/:pair' and the
// redirect silently never fired: verified live after deploy, /compatibility/
// {pair}?lang=hi still returned 200, and a deliberately non-existent pair
// returned the page's own 404 rather than a 308 — proving middleware was not
// being invoked on that path at all. The bare named parameter ':pair' is not
// matched by Next 13.5.1's matcher compilation. ':path*' is the form used in
// Next's own documentation and is what works here.
//
// ':path*' is broader — it also matches /compatibility/ and deeper paths like
// /compatibility/a/b. That is deliberately harmless: the handler above rejects
// anything containing a '/' and anything empty, so only real single-segment
// pair pages are ever redirected.
// v1.3 — plus the removed families (see isGone). Literal strings only: Next
// reads this array statically at build time, so no spread/map is allowed.
export const config = {
  matcher: [
    '/learn', '/learn/:path*',
    '/compatibility/:path*', '/hi/compatibility/:path*',
    '/swapna/:path*', '/panchang/:path*',
    '/delhi', '/delhi/:path*', '/hi/delhi/:path*',
    '/mumbai', '/mumbai/:path*', '/hi/mumbai/:path*',
    '/noida', '/noida/:path*', '/hi/noida/:path*',
    '/gurgaon', '/gurgaon/:path*', '/hi/gurgaon/:path*',
    '/bangalore', '/bangalore/:path*', '/hi/bangalore/:path*',
    '/hyderabad', '/hyderabad/:path*', '/hi/hyderabad/:path*',
    '/pune', '/pune/:path*', '/hi/pune/:path*',
    '/kolkata', '/kolkata/:path*', '/hi/kolkata/:path*',
    '/chennai', '/chennai/:path*', '/hi/chennai/:path*',
    '/ahmedabad', '/ahmedabad/:path*', '/hi/ahmedabad/:path*',
  ],
};
