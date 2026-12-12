/**
 * ============================================================================
 * 🔱 TRIKAAL VAANI — CEO PROTECTION HEADER 🔱
 * ============================================================================
 * File:        components/SiteFooter.tsx
 * Version: 2.10 (12 Dec 2026) — Rohiit approved 12 Dec 2026: no false review claim ("Reviewed/Verified by Rohiit" → "Published by" / "Guided by Rohiit" / "Method by"). Nothing else changed.
 * (previous) Version: 2.9 (26 Nov 2026) — Instagram link fixed: @trikalvaani -> @thetrikalvaani (Rohiit's real handle). Rohiit approved. Nothing else changed.
 * (previous) Version: 2.8 (26 Nov 2026) — Research links: 4 broken links (vedic-vs-western 404, shani-gochar-2026 noindex, rahu-ketu-axis redirect, /trikaal-vaani 404) replaced with Editorial Policy, Founder, Rahu-Ketu Gochar 2026, Shani Gochar 2027 (Rohiit approved 26 Nov 2026). Nothing else changed.
 * (previous) Version: 2.7 (11 Nov 2026) — "15+ years" -> "16+ years" (Rohiit, 11 Nov 2026); "Editorial Policy" link added to the legal row.
 * (previous) Version: 2.6 (1 Oct 2026 — Trikaal Vaani ka core tagline (Rohiit ne chuna): "Granth ka Gyaan · Rohiit ka Margdarshan · AI ki Shakti" / "Rooted in Granth · Guided by Rohiit · Powered by AI") — "72+ seekers" counter removed (CEO conversion audit)
 * Owner:       Rohiit Gupta, Chief Vedic Architect
 *
 * CHANGES vs v2.4 (CEO-approved):
 *   ✅ FIX-1: "{count}+ seekers" badge REMOVED from the Rohiit Gupta
 *      card. A small visible number (72) signals "new/unproven" to a
 *      visitor deciding whether to pay — it was hurting trust, not
 *      building it. Counter can return later once the real number is
 *      impressive (1,000+).
 *      Also removed: /api/stats fetch, useState/useEffect, Users icon
 *      import, and 'use client' directive (no client hooks remain —
 *      footer is now a pure server component = less JS shipped).
 *      Replaced badge line with verifiable credential:
 *      "15+ years · Parashara BPHS tradition".
 *   PROTECTED (untouched): all nav links, Rohiit Gupta card photo,
 *      WhatsApp CTA, email block, entity consolidation block, MSME
 *      number, legal footer links, Instagram, all styling, v2.4 fixes.
 *
 * CHANGES vs v2.3 (v2.4, retained):
 *   ✅ "256-bit Encrypted AI Prediction" removed — false claim.
 *   ✅ "world's leading" superlative removed.
 *   ✅ "© Trikaal Vaani Global" → "© Trikaal Vaani".
 * ============================================================================
 */

import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin, Instagram, ExternalLink, Mail, ShieldCheck, MessageCircle } from 'lucide-react';

const GOLD = '#D4AF37';
const GOLD_RGBA = (a: number) => `rgba(212,175,55,${a})`;

export default function SiteFooter() {
  return (
    <footer
      className="px-4 pt-14 pb-8"
      style={{ borderTop: `1px solid ${GOLD_RGBA(0.1)}` }}
    >
      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${GOLD_RGBA(0.18)} 0%, rgba(11,16,26,0.8) 100%)`,
                  border: `1px solid ${GOLD_RGBA(0.3)}`,
                }}
              >
                <Star className="w-4 h-4" style={{ color: GOLD }} />
              </div>
              <span className="font-serif font-bold text-lg text-gradient-gold">
                Trikaal Vaani
              </span>
            </Link>

            {/* ── v2.4 FIX-2: "world's leading" removed — unverified superlative
                Replaced with accurate, entity-rich, E-E-A-T compliant description ── */}
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs mb-4">
              <span className="block font-semibold mb-1" style={{ color: GOLD }}>Granth ka Gyaan · Rohiit ka Margdarshan · AI ki Shakti</span>
              <span className="block mb-2">Rooted in Granth · Guided by Rohiit · Powered by AI</span>
              Vedic Astrology platform by Rohiit Gupta, India — classical granth (BPHS, Phaladipika,
              Muhurta Chintamani) with Swiss Ephemeris precision.
            </p>

            <div
              className="flex items-center gap-3 mb-4 rounded-xl p-3 max-w-xs"
              style={{ background: 'rgba(11,16,26,0.8)', border: `1px solid ${GOLD_RGBA(0.2)}` }}
            >
              <div
                className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0"
                style={{ border: `2px solid ${GOLD_RGBA(0.5)}`, boxShadow: `0 0 16px ${GOLD_RGBA(0.3)}` }}
              >
                <Image
                  src="/Rohiit-Gupta.jpg"
                  alt="Rohiit Gupta"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <Link href="/founder" className="font-serif font-semibold text-sm text-white hover:text-yellow-200 transition-colors block truncate">
                  Rohiit Gupta
                </Link>
                <p className="text-xs text-slate-500 truncate">Chief Vedic Architect</p>
                {/* ── v2.5 FIX-1: seekers counter removed → verifiable credential ── */}
                <p className="text-xs font-semibold mt-0.5" style={{ color: GOLD_RGBA(0.85) }}>
                  16+ years · Parashara BPHS tradition
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: GOLD_RGBA(0.5) }} />
              <span>Serving India &amp; the World — Online Vedic Platform</span>
            </div>

            <a
              href="https://wa.me/919211804111?text=Namaste%20Rohiit%20ji%2C%20I%20want%20to%20book%20a%20personal%20reading"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 hover:scale-105 mt-2"
              style={{
                background: 'rgba(37,211,102,0.1)',
                border: '1px solid rgba(37,211,102,0.3)',
                color: '#25D366',
              }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp for Personal Reading
            </a>
          </div>

          {/* ── EXPLORE NAV ── */}
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: GOLD_RGBA(0.55) }}>
              Explore
            </p>
            <nav className="flex flex-col gap-2.5">
              <Link href="/#pillars" className="text-xs transition-colors hover:text-white" style={{ color: GOLD_RGBA(0.65) }}>
                Life Pillars
              </Link>
              <Link href="/#birth-form" className="text-xs transition-colors hover:text-white" style={{ color: GOLD_RGBA(0.65) }}>
                Free Analysis
              </Link>
              <Link href="/calculators" className="text-xs transition-colors hover:text-white" style={{ color: GOLD_RGBA(0.65) }}>
                Free Calculators
              </Link>
              <Link href="/blog" className="text-xs transition-colors hover:text-white" style={{ color: GOLD_RGBA(0.65) }}>
                Vedic Blog
              </Link>
              <Link href="/founder" className="text-xs transition-colors hover:text-white" style={{ color: GOLD_RGBA(0.65) }}>
                About Rohiit Gupta
              </Link>
              <Link href="/panchang" className="text-xs transition-colors hover:text-white" style={{ color: GOLD_RGBA(0.65) }}>
                Festival Calendar
              </Link>
              <Link href="/#pricing" className="text-xs transition-colors hover:text-white" style={{ color: GOLD_RGBA(0.65) }}>
                Pricing
              </Link>
              <Link href="/my-cosmic-records" className="text-xs transition-colors hover:text-white" style={{ color: GOLD_RGBA(0.65) }}>
                My Cosmic Records
              </Link>
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: GOLD_RGBA(0.55) }}>
              Research
            </p>
            <nav className="flex flex-col gap-2.5">
              <Link
                href="/#about"
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5"
              >
                Research &amp; Methodology
                <ExternalLink className="w-3 h-3 opacity-50" />
              </Link>
              {/* ── v2.8 (26 Nov 2026): 4 broken links replaced (404 / noindex / redirect) — Rohiit approved ── */}
              <Link href="/editorial-policy" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                Editorial Policy
              </Link>
              <Link href="/founder" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                Founder — Rohiit Gupta
              </Link>
              <Link href="/blog/is-rahu-ketu-transit-2026-dangerous" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                Rahu-Ketu Gochar 2026
              </Link>
              <Link href="/blog/shani-gochar-2027-meaning-guide" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                Shani Gochar 2027
              </Link>
            </nav>

            <p className="text-xs font-semibold tracking-widest uppercase mt-6 mb-3" style={{ color: GOLD_RGBA(0.55) }}>
              Connect
            </p>
            <a
              href="https://www.instagram.com/thetrikalvaani"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              @thetrikalvaani
            </a>
          </div>
        </div>

        {/* Contact Support Block */}
        <div
          className="mb-8 rounded-2xl px-5 py-5"
          style={{
            background: 'rgba(11,16,26,0.7)',
            border: `1px solid ${GOLD_RGBA(0.18)}`,
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: GOLD_RGBA(0.55) }}>
                Contact Support
              </p>
              <p className="text-sm leading-relaxed">
                For queries:{' '}
                <a
                  href="mailto:rohiit@trikalvaani.com"
                  className="inline-flex items-center gap-1.5 font-bold transition-all duration-200 hover:scale-105 hover:brightness-110"
                  style={{
                    color: '#FFF0A0',
                    background: `linear-gradient(135deg, ${GOLD_RGBA(0.18)} 0%, ${GOLD_RGBA(0.10)} 100%)`,
                    border: `1.5px solid ${GOLD_RGBA(0.55)}`,
                    borderRadius: '8px',
                    padding: '5px 14px 5px 10px',
                    textDecoration: 'none',
                    boxShadow: `0 0 22px ${GOLD_RGBA(0.28)}, inset 0 1px 0 ${GOLD_RGBA(0.18)}`,
                    letterSpacing: '0.02em',
                    fontSize: '0.875rem',
                  }}
                >
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" style={{ color: GOLD }} />
                  rohiit@trikalvaani.com
                </a>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Chief Vedic Architect:{' '}
                <Link href="/founder" style={{ color: GOLD_RGBA(0.75) }} className="font-semibold hover:text-white transition-colors">Rohiit Gupta</Link>
              </p>
            </div>

            {/* ── v2.4 FIX-1: "256-bit Encrypted AI Prediction" removed — false claim.
                Replaced with verifiable MSME + Swiss Ephemeris trust badge. ── */}
            <div
              className="flex items-center gap-2.5 px-4 py-3 rounded-xl flex-shrink-0"
              style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.18)' }}
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <div>
                <p className="text-xs font-semibold text-emerald-300 leading-tight">MSME Registered · Swiss Ephemeris Verified</p>
                <p className="text-xs text-slate-500 leading-tight mt-0.5">Rohiit Gupta, Chief Vedic Architect</p>
              </div>
            </div>
          </div>
        </div>

        {/* Entity Consolidation Signal — kept AS-IS (deliberate single-a + double-a link) */}
        <div
          className="mb-6 rounded-xl px-5 py-3.5 text-center"
          style={{
            background: 'rgba(11,16,26,0.5)',
            border: `1px solid ${GOLD_RGBA(0.12)}`,
          }}
        >
          <p className="text-xs leading-relaxed" style={{ color: GOLD_RGBA(0.7) }}>
            <strong style={{ color: GOLD }}>Trikal Vaani</strong> is also searched as{' '}
            <strong style={{ color: GOLD_RGBA(0.85) }}>Trikaal Vaani</strong>
            <span className="text-slate-500"> · </span>
            Granth ka Gyaan · Rohiit ka Margdarshan · AI ki Shakti — India&apos;s Vedic Astrology platform by Rohiit Gupta.
            <br />
            <span className="text-slate-600 text-[11px]">
              Official domain: trikalvaani.com · Also: trikaalvaani.in · trikalvaani.in · trikaalvaani.org
            </span>
          </p>
        </div>

        {/* Legal Footer */}
        <div
          className="pt-6 flex flex-col gap-4"
          style={{ borderTop: `1px solid ${GOLD_RGBA(0.07)}` }}
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            <Link href="/terms" className="text-xs font-bold transition-all duration-200 hover:text-white hover:scale-105" style={{ color: GOLD }}>
              Terms of Service
            </Link>
            <span style={{ color: GOLD_RGBA(0.3) }} className="text-xs">·</span>
            <Link href="/privacy" className="text-xs font-bold transition-all duration-200 hover:text-white hover:scale-105" style={{ color: GOLD }}>
              Privacy Policy
            </Link>
            <span style={{ color: GOLD_RGBA(0.3) }} className="text-xs">·</span>
            <Link href="/refund" className="text-xs font-bold transition-all duration-200 hover:text-white hover:scale-105" style={{ color: GOLD }}>
              Refund Policy
            </Link>
            <span style={{ color: GOLD_RGBA(0.3) }} className="text-xs">·</span>
            <Link href="/panchang" className="text-xs font-bold transition-all duration-200 hover:text-white hover:scale-105" style={{ color: GOLD }}>
              Festival Calendar
            </Link>
            <span style={{ color: GOLD_RGBA(0.3) }} className="text-xs">·</span>
            <Link href="/founder" className="text-xs font-bold transition-all duration-200 hover:text-white hover:scale-105" style={{ color: GOLD }}>
              About the Founder
            </Link>
            <span style={{ color: GOLD_RGBA(0.3) }} className="text-xs">·</span>
            <Link href="/editorial-policy" className="text-xs font-bold transition-all duration-200 hover:text-white hover:scale-105" style={{ color: GOLD }}>
              Editorial Policy
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700">
              {/* ── v2.4 FIX-3: "Global" removed — not in MSME registration ── */}
              <span>&copy; {new Date().getFullYear()} Trikaal Vaani. All rights reserved.</span>
              <span style={{ color: GOLD_RGBA(0.2) }}>·</span>
              <span>MSME: UDYAM-DL-10-0119070</span>
              <span style={{ color: GOLD_RGBA(0.2) }}>·</span>
              <span>Accurate AI Astrology</span>
              <span style={{ color: GOLD_RGBA(0.2) }}>·</span>
              <span>Vedic Shastra AI</span>
            </div>
            <p className="text-xs text-slate-700 text-center sm:text-right max-w-sm leading-relaxed">
              For educational &amp; research purposes. Not a substitute for professional advice.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}

// ============================================================================
// END — components/SiteFooter.tsx v2.9
// 🔱 Trikaal Vaani | Rohiit Gupta, Chief Vedic Architect
// MSME Registered: UDYAM-DL-10-0119070
// ============================================================================
