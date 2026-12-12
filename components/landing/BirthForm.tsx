// (1 Oct 2026 — Trikaal Vaani ka core tagline (Rohiit ne chuna): "Granth ka Gyaan · Rohiit ka Margdarshan · AI ki Shakti" / "Rooted in Granth · Guided by Rohiit · Powered by AI")
/**
 * ============================================================
 * TRIKAAL VAANI — BirthForm
 * v11.4 (12 Dec 2026) — Rohiit approved 12 Dec 2026: no false review claim ("Reviewed/Verified by Rohiit" → "Published by" / "Guided by Rohiit" / "Method by") — slogan now "Rooted in Granth · Guided by Rohiit · Powered by AI". Nothing else changed.
 * (previous) v11.3 (24 Nov 2026) — WEBSITE SE "VOICE ₹11" CARD HATAYA (Rohiit: option A).
 *   Website par Voice tier ka Razorpay/PayPal payment lene ke baad /voice?…
 *   par bhejta tha — wo page repo mein hai hi nahi (404): grahak ka paisa
 *   kat-ta, jawab nahi milta. Ab website par sirf Free + Deep Reading cards
 *   (2 column). Voice website par floating Trikaal Voice mic widget se hi
 *   bikta hai (jo poora chalta hai). Play Store app mein Voice card WAISE HI
 *   hai — wahan v10.8 handoff widget tak sahi chalta hai.
 *   Bachaav: handleRazorpayPayment / handlePayPalPaid mein tier 'voice' aaye
 *   to paisa lene se PEHLE saaf message aur return.
 *   Deep Reading, Free, validate, Play — EK LINE NAHI BADLI.
 *   Build marker → "BF v11.3 · 24-Nov-2026".
 *
 * v11.2 (11 Nov 2026) — REPORT PAR JAANA AB POORA PAGE LOAD (Rohiit approved).
 *   Reading save hone ke baad router.push('/report/<slug>') page ko "Application
 *   error" de raha tha: in-app navigation mein [slug] chunk ka address do baar
 *   encode hota hai (%255Bslug%255D → 404 → ChunkLoadError). Live par reproduce
 *   kiya (13:08 Rohiit ki test reading save hui, phir crash). Ab
 *   window.location.assign — seedha load par page theek khulta hai.
 *   Payment code, validate, body — EK LINE NAHI BADLI.
 *   Build marker → "BF v11.2 · 11-Nov-2026".
 *
 * v11.1 (11 Nov 2026) — VAULT FIX (Rohiit approved, option A "secure").
 *   Logged-in grahak ki reading uske "My Vault" mein nahi jaati thi — form
 *   kabhi bata hi nahi raha tha ki user kaun hai (predictions mein 70 din,
 *   1,104 rows, user_id = 0). Ab agar user Sign In hai to uska Supabase
 *   login token (`accessToken`) predict body mein jaata hai. Server us token
 *   ko KHUD Supabase se verify karta hai (create-order v1.2, predict v16.4) —
 *   browser ka bheja userId kabhi maana nahi jaata. Sign In nahi hai to key
 *   jaati hi nahi → body bilkul pehle jaisi.
 *   handleRazorpayPayment, handlePayPalPaid, validate, Play — EK LINE NAHI BADLI.
 *   Build marker → "BF v11.1 · 11-Nov-2026".
 *
 * v11.0 (8 Nov 2026) — "Maa Shakti ko Arzi" AB RAZORPAY SE (Rohiit ka faisla).
 *   Form ke neeche wala WhatsApp-only dabba hata kar naya
 *   components/landing/MaaArziPay.tsx lagaya: khaali amount box (koi amount
 *   nahi dikhta, koi limit nahi), Razorpay checkout bina UPI ke, redirect
 *   mode → /api/dakshina-callback. Dabba SIRF homepage ('/') par dikhta hai
 *   (component khud check karta hai) aur Play app mein pehle ki tarah nahi.
 *   Payment code, validate, Razorpay/PayPal/Play — EK LINE NAHI BADLI.
 *   Build marker → "BF v11.0 · 08-Nov-2026".
 *
 * v10.9 (11 Oct 2026) — LOT 3: "Maa Shakti ko Arzi" dabba PLAY STORE APP mein HIDE.
 *   Rohiit ka faisla (11 Oct 2026, LOT 3): "Maa Shakti ko Arzi ... Dakshina hai" —
 *   form ke neeche wala "🙏 Prediction ke baad — Maa Shakti ko Arzi karein" dabba
 *   (WhatsApp link ke saath) app mein NAHI dikhega. Sirf us dabbe par
 *   {!inPlayApp && …} lagaya (wahi inPlayApp jo v10.7 se hai). Website par
 *   inPlayApp hamesha false → dabba BYTE-FOR-BYTE pehle jaisa. Payment code,
 *   validate, Razorpay/PayPal/Play — EK LINE NAHI BADLI. Gemini: is file mein nahi.
 *   Build marker → "BF v10.9 · 11-Oct-2026".
 *
 * v10.8 (11 Oct 2026) — VOICE (₹11) AB PLAY STORE APP MEIN BHI (Google Play).
 *   Rohiit ne 11 Oct 2026 ko locked files edit karne ki permission di.
 *   v10.7 ka temporary message ("Voice Reading abhi app mein uplabdh nahi
 *   hai") HATAYA. Ab app mein ₹11 Voice:
 *     Google Play sheet (voice_1q_11) → purchase token →
 *     handOffPlayVoicePurchase() (TrikalVoice v3.6) → floating Trikaal Voice
 *     widget khulta hai, /api/verify-voice-pack (v1.2) Google se verify
 *     karke widget ke session par 1-sawaal ka ACTIVE voice_packs pack banata
 *     hai — wahi pack jo mic se ₹11 khareedne par milta hai — aur janm
 *     details pehle se bhar kar seedha "sawaal bolo" par le jaata hai.
 *   Kyun widget: sawaal poochne ka asli raasta sirf wahi hai (voice_packs
 *   balance → PATCH consume). Website ka ₹11 Razorpay path /voice?… par
 *   bhejta hai jo page repo mein HAI HI NAHI (404) — use is file mein NAHI
 *   chheda (orchestrator ko report kiya).
 *   NEXT_PUBLIC_ENABLE_VOICE band ho to widget mount hi nahi hota — tab app
 *   mein paisa lene SE PEHLE saaf message, Play sheet nahi khulti.
 *   Website: handleRazorpayPayment, handlePayPalPaid, validate, Deep Reading
 *   Play path — EK LINE NAHI BADLI. Gemini: is file mein koi model nahi.
 *   Build marker → "BF v10.8 · 11-Oct-2026".
 *
 * v10.7 (11 Oct 2026) — GOOGLE PLAY BILLING, SIRF PLAY STORE APP KE ANDAR.
 *   Rohiit ke 11 Oct ke faisle: (1) button ka look + text same, (2) neeche ki
 *   line "Secure payment via Google Play", (3) daam same ₹51, (4) Dakshina app
 *   mein hide (wo is file mein nahi hai), (5) app mein PayPal/dollar nahi.
 *   Kab chalta hai: NEXT_PUBLIC_PLAY_BILLING=true HO aur page Play Store app
 *   (TWA) ke andar khula HO — lib/play-billing.ts isPlayBillingAvailable().
 *   Website (Chrome, iPhone, desktop, Add-to-Home-screen) par inPlayApp
 *   HAMESHA false → Razorpay, PayPal, free — sab BYTE-FOR-BYTE pehle jaisa.
 *   App mein:
 *     - Deep Reading: Google Play sheet → purchase token → /api/predict ko
 *       `playVerification` (server Google se verify karta hai, v16.2).
 *     - Voice (₹11): Play abhi nahi bana — saaf message, Razorpay NAHI khulta.
 *     - Provider ka naam "Razorpay" ki jagah "Google Play" (jhoot na likhe).
 *     - /api/predict 409 PLAY_ALREADY_USED de to seedha purani report kholta hai.
 *   handleRazorpayPayment, handlePayPalPaid, validate — EK LINE NAHI BADLI.
 *   Build marker → "BF v10.7 · 11-Oct-2026" (app mein " · PLAY" bhi).
 *
 * v10.6 (27 Sep 2026) — EK BADLAAV: Deep Reading (₹51) Razorpay REDIRECT MODE.
 *   Mobile par UPI app se lautne par tab reload ho jaata tha → onSuccess kabhi
 *   nahi chalta tha → report nahi banti thi (26-27 Sep: verify-payment 2 din
 *   mein sirf 1 baar chala). Ab sirf 'paid' tier par openRazorpayCheckout ko
 *   `callbackUrl` jaata hai → Razorpay khud customer ko
 *   /api/razorpay-callback par bhejta hai, server report bana kar
 *   /report/<slug> par redirect karta hai.
 *   Voice (₹11), PayPal, free tier, validate, buildPredictionBody,
 *   create-order body — kuch nahi badla. onSuccess code wahi hai (voice ke
 *   liye chalta hai; paid par redirect mode mein Razorpay use call nahi karta).
 *   Build marker → "BF v10.6 · 27-Sep-2026".
 *
 * v10.5 (27 Sep 2026) — CEO FAISLA: VISHAY NA HO TO "POORI KUNDALI".
 *   Homepage par form ke paas vishay chunne ka koi box nahi tha; 6 Sep ka
 *   domain guard seedha form bharne wale har grahak ko rok deta tha. Guard
 *   hataya. Vishay khaali ho to ab general_kundali ("Poori Kundali") jaata
 *   hai (pehle galti se Karz Mukti). Service pages apna vishay khud bhejte
 *   hain — unpar koi asar nahi. Payment code bilkul same.
 *   Screen par dikhne wala build marker "BF v9.1 · 29-Aug-2026" (stale) →
 *   "BF v10.5 · 27-Sep-2026", taaki deploy hui file pehchani ja sake.
 *
 * v10.4 (27 Sep 2026) — EK BADLAAV (sirf handleRazorpayPayment, create-order call):
 *
 *   27 Sep 10:39am: 9250886991 ne ₹51 pay kiya, UPI app se wapas aate hi tab
 *   reload hua, onSuccess chala hi nahi → /api/predict kabhi call nahi hua.
 *   Paisa gaya, report zero, birth data kahin nahi.
 *
 *   Ab 'paid' tier par /api/create-order ko `predictBody:
 *   buildPredictionBody(null, null)` bhi bheja jaata hai (wahi body jo
 *   /api/predict ko jaati hai, bina payment proof ke). Server use
 *   paid_order_intents mein rakhta hai; /api/cron/paid-recovery har 5 min
 *   missing report khud banata hai. Voice (₹11) ka body bilkul pehle jaisa.
 *   onSuccess, verify, callPredictAPI, PayPal path — kuch nahi badla.
 *
 * v10.3 (20 Sep 2026) — CHHAH BADLAAV, ek hi commit mein:
 *
 *   -1. "Bhrigu Nandi Nadi" ka naam CHAAR jagah se hataya — badge, SEO ka
 *      chhupa text (do jagah), aur footer. Wo AUR "Bhrigu Sutram" DO ALAG
 *      paddhatiyan hain. Engine mein Bhrigu SUTRAM hai — bhav_phala ki 571
 *      rows usi se aati hain. Bhrigu Nandi Nadi KISI ENGINE MEIN NAHI hai;
 *      wo sirf Gemini ke prompt mein likha tha, aur Gemini band hai. Ab
 *      wahi naam likhe hain jo sach mein chalte hain.
 *      ⚠️ Ye naam doosri file mein bhi ho sakta hai — ABHI SIRF YAHAN badla.
 *
 *   -2. FREE card ka "What to do this week" hataya. Granth ki reading dasha
 *      ke daur aur gochar ki khidkiyan deti hai — "is hafte kya karein"
 *      NAHI. Wo Gemini-yug ka waada tha. Ab wahi likha hai jo free mein
 *      SACH MEIN milta hai: chalta hua daur, aur teen mukhya bhav shlok
 *      ke saath.
 *
 * v10.2 (20 Sep 2026) — CHAAR BADLAAV:
 *
 *   0. PURANE WAADE HATAYE — "900-word analysis" aur "5 personalized upay"
 *      CHAAR jagah likhe the: tier ka description (571), paid card ke
 *      features (766), dono checkout ki copy (796), aur SEO ka chhupa
 *      text (1319). Gemini band hone ke baad wo 900-word analysis BANTA HI
 *      NAHI, aur 5-upay remedy_master se aata tha jo bhi band hai. Yani
 *      grahak ₹51 de kar wo cheez maang sakta tha jo banti hi nahi.
 *      Report ke ANDAR se ye 17 Sep ko hata diye gaye the, par YAHAN AUR
 *      NAU AUR JAGAH reh gaye the. Ab BirthForm ke chaaron theek hain.
 *      ⚠️ Baaki 9 jagah (doosri file) ABHI BAAKI hai.
 *      Naya waada wahi hai jo SACH MEIN milta hai: "har line par granth ka
 *      apna shlok — koi AI ka likha nibandh nahi."
 *
 * v10.1 (20 Sep 2026) — TEEN BADLAAV:
 *
 *   1. PAISE KE BAAD WALI GALTI PAR AB PAYMENT ID DIKHTA HAI.
 *      Pehle agar payment SAFAL ho jaata aur uske BAAD /api/predict fail
 *      hota, to grahak ko sirf "Network error. Please check your connection."
 *      dikhta tha — aur bas. Uske paise ja chuke the, par screen par na
 *      order-id, na "aapka paisa surakshit hai", na support ko bhejne layak
 *      koi number. Ab payment ka id saaf dikhta hai, is baat ke saath ki
 *      paisa MIL GAYA hai aur reading dobara banayi ja sakti hai.
 *      (paidRef state · callPredictAPI mein set · apiError ke neeche)
 *
 *   2. toxic-boss se DOOSRI KUNDALI HATI. DUAL_CHART_DOMAINS ab sirf
 *      ['genz_ex_back']. Session 12 ki khoj: "unka grah aapke bhav mein"
 *      jaisa niyam CHHAH granthon mein hai hi nahi; do kundali ka ekmaatra
 *      shastriya tareeka MELAPAKA (36 guna) hai, jo VIVAH ke liye hai. Boss
 *      ke saath uska koi matlab nahi. DB mein bhi:
 *      calc_varga_map.toxic-boss-radar.do_chart = false
 *
 *   3. "Your biggest concern right now" wala khana POORA
 *   HATAYA (Rohiit ka faisla). Wo GEMINI ke liye tha — uske prompt mein uska
 *   60% weight tha. Gemini ab band hai (USE_GRANTH_ONLY), yani wo khana ek
 *   JHOOTHA WAADA reh gaya tha: label kehta tha "makes reading sharper", par
 *   reading ab granth ki shartein laga kar banti hai aur us likhe hue se
 *   BILKUL nahi badalti.
 *   Saath mein gaye: suggestDomain(), DOMAIN_HINTS, aur domainSuggestion wali
 *   hint ("aapki baat SHAADI ki lagti hai par aapne KARIYAR chuna").
 *   ⚠️ app/api/predict/route.ts NAHI badli — wahan situationNote OPTIONAL hai
 *   aur ??'' ka fallback hai, to undefined aane par bhi sab chalta hai.
 *
 * v9.1 (29 Aug 2026)
 *   0. INTERNATIONAL PAYMENT — every price on this form is now currency-aware.
 *      Foreign visitors were being shown PayPal's $7 button directly beneath a
 *      tier card that still read ₹51, with "Razorpay-secured" underneath it:
 *      one product, two prices, one screen. The geo check drives the tier
 *      cards, the trust copy, the submit label and the footer lines together,
 *      and PayPal's buttons replace the Razorpay strip. The rupee path —
 *      handleRazorpayPayment and everything it calls — is byte-for-byte v9.0.
 *      A build marker is rendered above the tier cards so it is never again a
 *      guess whether this file is the one deployed.
 *
 * v9.0 (23 Aug 2026)
 *   1. DOMAIN MISMATCH HINT — the domain tile is picked on the previous screen
 *      and situationNote was typed here; the two were never compared. A client
 *      chose "Karz Mukti (Debt)", wrote "MD seat 2029", and received a
 *      debt-titled report full of debt houses about her medical entrance. The
 *      hint is a suggestion with a link, never a block — their choice still wins,
 *      and it stays silent when the note matches the chosen domain, when both
 *      topics appear, or when the note is short or vague.
 *   2. WAITING UX — the paid flow displayed "Razorpay popup khul raha hai..."
 *      for the entire 40-second generation because paymentLoading stays true
 *      long after the popup closes; clients messaged asking if it had hung. The
 *      paid flow now walks its own step list like the free flow, steps advance
 *      every 6s instead of 18s, and an elapsed clock plus "bas 2 minute" sets
 *      the expectation. Also tells them not to close the page.
 * ============================================================
 */


"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { loadRazorpayScript, openRazorpayCheckout } from "@/lib/razorpay-helper"
import PayPalCheckout, { type PayPalProof } from "@/components/payment/PayPalCheckout"
import { isPlayBillingAvailable, purchaseWithPlay, PLAY_PRODUCT_DEEP } from "@/lib/play-billing" // v10.7
import { PLAY_PRODUCTS } from "@/lib/play-billing"                                  // v10.8
import { handOffPlayVoicePurchase } from "@/components/Trikal/TrikalVoice"          // v10.8
import MaaArziPay from "@/components/landing/MaaArziPay"                              // v11.0
import { supabase } from "@/lib/supabase"                                             // v11.1 vault

// ── OneSignal tagging helper (v9.8) ──────────────────────────────────────────
// Safe, deferred. Does nothing on server. Used for abandoned-kundali Journey.
function tagOneSignal(tags: Record<string, string>) {
  if (typeof window === 'undefined') return
  const w = window as any
  w.OneSignalDeferred = w.OneSignalDeferred || []
  w.OneSignalDeferred.push(async (OneSignal: any) => {
    try { await OneSignal.User.addTags(tags) } catch { /* no-op */ }
  })
}

// ── Meta Pixel event helper (v10.3) ──────────────────────────────────────────
// Safe wrapper — no-op if pixel not yet loaded. No imports needed.
// Events: 'Lead' (free submit), 'Purchase' (paid), 'InitiateCheckout' (tier select)
function trackFB(event: string, params?: Record<string, string | number>) {
  try {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      ;(window as any).fbq('track', event, params)
    }
  } catch { /* no-op */ }
}

// ── Types ─────────────────────────────────────────────────────────────────────

export type PredictionTier = 'free' | 'paid' | 'voice'

export interface BirthFormFields {
  name:                string
  dateOfBirth:         string
  timeOfBirth:         string
  unknownTime:         boolean
  gender:              "male" | "female" | "other" | ""
  placeQuery:          string
  city:                string
  latitude:            number | ""
  longitude:           number | ""
  timezoneOffset:      number
  ayanamsa:            "lahiri"
  language:            "hindi" | "hinglish" | "english"
  jobCategory:         string
  mobile:              string
  countryCode:         string
  countryDigits:       number
  currentCity:         string
  relationshipStatus:  string
  person2Name:         string
  person2Mobile:       string
  person2CountryCode:  string
  person2Dob:          string
  person2Tob:          string
  person2Place:        string
  person2City:         string
  person2Lat:          number | ""
  person2Lng:          number | ""
  person2CurrentCity:  string
}

interface SelectedCategory {
  id:      string
  label:   string
  color:   string
  isDual?: boolean
}

interface BirthFormProps {
  selectedCategory?: SelectedCategory | null
  onSubmit?:         (fields: BirthFormFields) => void | Promise<void>
  loading?:          boolean
  submitLabel?:      string
  className?:        string
}

interface PlaceSuggestion {
  place_id:       string
  description:    string
  main_text:      string
  secondary_text: string
}

interface Country {
  name:   string
  code:   string
  dial:   string
  digits: number
  flag:   string
}

const COUNTRIES: Country[] = [
  { name: 'India',          code: 'IN', dial: '+91',  digits: 10, flag: '🇮🇳' },
  { name: 'USA',            code: 'US', dial: '+1',   digits: 10, flag: '🇺🇸' },
  { name: 'UK',             code: 'GB', dial: '+44',  digits: 10, flag: '🇬🇧' },
  { name: 'UAE / Dubai',    code: 'AE', dial: '+971', digits: 9,  flag: '🇦🇪' },
  { name: 'Canada',         code: 'CA', dial: '+1',   digits: 10, flag: '🇨🇦' },
  { name: 'Australia',      code: 'AU', dial: '+61',  digits: 9,  flag: '🇦🇺' },
  { name: 'Singapore',      code: 'SG', dial: '+65',  digits: 8,  flag: '🇸🇬' },
  { name: 'Nepal',          code: 'NP', dial: '+977', digits: 10, flag: '🇳🇵' },
  { name: 'Bangladesh',     code: 'BD', dial: '+880', digits: 10, flag: '🇧🇩' },
  { name: 'Pakistan',       code: 'PK', dial: '+92',  digits: 10, flag: '🇵🇰' },
  { name: 'Sri Lanka',      code: 'LK', dial: '+94',  digits: 9,  flag: '🇱🇰' },
  { name: 'Germany',        code: 'DE', dial: '+49',  digits: 10, flag: '🇩🇪' },
  { name: 'France',         code: 'FR', dial: '+33',  digits: 9,  flag: '🇫🇷' },
  { name: 'Netherlands',    code: 'NL', dial: '+31',  digits: 9,  flag: '🇳🇱' },
  { name: 'New Zealand',    code: 'NZ', dial: '+64',  digits: 9,  flag: '🇳🇿' },
  { name: 'South Africa',   code: 'ZA', dial: '+27',  digits: 9,  flag: '🇿🇦' },
  { name: 'Malaysia',       code: 'MY', dial: '+60',  digits: 9,  flag: '🇲🇾' },
  { name: 'Mauritius',      code: 'MU', dial: '+230', digits: 8,  flag: '🇲🇺' },
  { name: 'Bahrain',        code: 'BH', dial: '+973', digits: 8,  flag: '🇧🇭' },
  { name: 'Kuwait',         code: 'KW', dial: '+965', digits: 8,  flag: '🇰🇼' },
  { name: 'Qatar',          code: 'QA', dial: '+974', digits: 8,  flag: '🇶🇦' },
  { name: 'Oman',           code: 'OM', dial: '+968', digits: 8,  flag: '🇴🇲' },
  { name: 'Saudi Arabia',   code: 'SA', dial: '+966', digits: 9,  flag: '🇸🇦' },
  { name: 'Kenya',          code: 'KE', dial: '+254', digits: 9,  flag: '🇰🇪' },
  { name: 'Nigeria',        code: 'NG', dial: '+234', digits: 10, flag: '🇳🇬' },
  { name: 'Japan',          code: 'JP', dial: '+81',  digits: 10, flag: '🇯🇵' },
  { name: 'Hong Kong',      code: 'HK', dial: '+852', digits: 8,  flag: '🇭🇰' },
]

// ── Dynamic Segment Calculator ────────────────────────────────────────────────

export function calculateDynamicSegment(dob: string, gender: string): string {
  if (!dob) return 'millennial_general'
  const age = new Date().getFullYear() - new Date(dob).getFullYear()
  const g = gender || 'other'
  if (age >= 16 && age <= 29) {
    if (g === 'male')   return 'young_male'
    if (g === 'female') return 'young_female'
    return 'young_general'
  }
  if (age >= 30 && age <= 45) {
    if (g === 'male')   return 'mid_male'
    if (g === 'female') return 'mid_female'
    return 'mid_general'
  }
  if (age >= 46 && age <= 55) {
    if (g === 'male')   return 'senior_male'
    if (g === 'female') return 'senior_female'
    return 'senior_general'
  }
  if (age >= 56 && age <= 65) {
    if (g === 'male')   return 'elder_male'
    if (g === 'female') return 'elder_female'
    return 'elder_general'
  }
  if (age > 65) return 'elder_general'
  if (age < 16) return 'young_general'
  return 'millennial_general'
}

function detectLegacySegment(dob: string): 'genz' | 'millennial' | 'genx' {
  if (!dob) return 'millennial'
  const age = new Date().getFullYear() - new Date(dob).getFullYear()
  if (age <= 31) return 'genz'
  if (age <= 46) return 'millennial'
  return 'genx'
}

// ── Google Maps API Functions — v9.1 NEW PLACES API (UNCHANGED) ──────────────

async function fetchPlaceSuggestions(query: string): Promise<PlaceSuggestion[]> {
  if (query.length < 3) return []
  try {
    const res = await fetch(
      `/api/maps-proxy?url=${encodeURIComponent('https://places.googleapis.com/v1/places:autocomplete')}`,
      {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input:                query,
          includedPrimaryTypes: ['locality', 'administrative_area_level_3'],
          languageCode:         'en',
        }),
      }
    )
    if (!res.ok) return []
    const data = await res.json()
    return (data.suggestions ?? [])
      .filter((s: any) => s.placePrediction)
      .map((s: any) => ({
        place_id:       s.placePrediction.placeId ?? '',
        description:    s.placePrediction.text?.text ?? '',
        main_text:      s.placePrediction.structuredFormat?.mainText?.text
                        ?? s.placePrediction.text?.text ?? '',
        secondary_text: s.placePrediction.structuredFormat?.secondaryText?.text ?? '',
      }))
  } catch { return [] }
}

async function fetchPlaceDetails(placeId: string): Promise<{ lat: number; lng: number; city: string } | null> {
  if (!placeId) return null
  try {
    const fields = 'location,displayName'
    const url    = `https://places.googleapis.com/v1/places/${placeId}?fields=${fields}`
    const res    = await fetch(`/api/maps-proxy?url=${encodeURIComponent(url)}`)
    if (!res.ok) return null
    const data = await res.json()
    const lat  = data.location?.latitude  ?? null
    const lng  = data.location?.longitude ?? null
    const city = data.displayName?.text   ?? ''
    if (lat === null || lng === null) return null
    return { lat, lng, city }
  } catch { return null }
}

async function fetchTimezone(lat: number, lng: number): Promise<number> {
  try {
    const ts  = Math.floor(Date.now() / 1000)
    const url = `https://maps.googleapis.com/maps/api/timezone/json?location=${lat},${lng}&timestamp=${ts}`
    const res = await fetch(`/api/maps-proxy?url=${encodeURIComponent(url)}`)
    if (!res.ok) return 5.5
    const data = await res.json()
    if (data.status !== 'OK') return 5.5
    const totalOffset = (data.rawOffset + data.dstOffset) / 3600
    return Math.round(totalOffset * 4) / 4
  } catch { return 5.5 }
}

async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&result_type=locality`
    const res = await fetch(`/api/maps-proxy?url=${encodeURIComponent(url)}`)
    if (!res.ok) return ''
    const data = await res.json()
    return data.results?.[0]?.address_components?.[0]?.long_name ?? ''
  } catch { return '' }
}

// ── Numerology (UNCHANGED v9.1) ──────────────────────────────────────────────

function getMobileNumber(mobile: string): number {
  const digits = mobile.replace(/\D/g, '')
  let sum = 0
  for (const d of digits) sum += parseInt(d)
  while (sum > 9 && sum !== 11 && sum !== 22) {
    let s = 0
    for (const d of String(sum)) s += parseInt(d)
    sum = s
  }
  return sum
}

function getNumerologyCompatibility(n1: number, n2: number) {
  const COMPAT: Record<string, { score: number; label: string; description: string; color: string }> = {
    '1-1': { score: 75, label: 'Strong',      description: 'Both are leaders — power couple but watch ego clashes.', color: '#22c55e' },
    '1-2': { score: 85, label: 'Excellent',   description: 'Leader + Nurturer — perfect balance of strength and care.', color: '#22c55e' },
    '1-3': { score: 80, label: 'Strong',      description: 'Ambition + Creativity — dynamic and inspiring together.', color: '#22c55e' },
    '1-4': { score: 60, label: 'Moderate',    description: 'Leader + Builder — good foundation but different speeds.', color: '#f59e0b' },
    '1-5': { score: 70, label: 'Good',        description: 'Independence meets adventure — exciting but unstable.', color: '#f59e0b' },
    '1-6': { score: 75, label: 'Strong',      description: 'Leader + Caregiver — strong family bond.', color: '#22c55e' },
    '1-7': { score: 55, label: 'Moderate',    description: 'Action vs introspection — needs understanding.', color: '#f59e0b' },
    '1-8': { score: 80, label: 'Strong',      description: 'Two powerhouses — great for business and life.', color: '#22c55e' },
    '1-9': { score: 85, label: 'Excellent',   description: 'Leader + Humanitarian — visionary together.', color: '#22c55e' },
    '2-2': { score: 80, label: 'Strong',      description: 'Deep emotional bond — very sensitive to each other.', color: '#22c55e' },
    '2-3': { score: 85, label: 'Excellent',   description: 'Sensitivity + Joy — beautiful and harmonious.', color: '#22c55e' },
    '2-4': { score: 75, label: 'Strong',      description: 'Nurturing + Stability — solid long-term bond.', color: '#22c55e' },
    '2-5': { score: 50, label: 'Challenging', description: 'Sensitivity vs freedom — needs compromise.', color: '#ef4444' },
    '2-6': { score: 90, label: 'Excellent',   description: 'Two nurturers — deeply caring and compatible.', color: '#22c55e' },
    '2-7': { score: 70, label: 'Good',        description: 'Emotion + Wisdom — spiritually connected.', color: '#f59e0b' },
    '2-8': { score: 60, label: 'Moderate',    description: 'Heart vs ambition — balance needed.', color: '#f59e0b' },
    '2-9': { score: 80, label: 'Strong',      description: 'Sensitivity + Compassion — deeply empathetic pair.', color: '#22c55e' },
    '3-3': { score: 85, label: 'Excellent',   description: 'Double creativity — joyful and expressive together.', color: '#22c55e' },
    '3-4': { score: 60, label: 'Moderate',    description: 'Fun vs structure — different approaches to life.', color: '#f59e0b' },
    '3-5': { score: 80, label: 'Strong',      description: 'Creativity + Adventure — exciting and energetic.', color: '#22c55e' },
    '3-6': { score: 85, label: 'Excellent',   description: 'Joy + Nurturing — warm and loving family.', color: '#22c55e' },
    '3-7': { score: 65, label: 'Moderate',    description: 'Social vs philosophical — interesting but different.', color: '#f59e0b' },
    '3-8': { score: 65, label: 'Moderate',    description: 'Creativity vs materialism — needs alignment.', color: '#f59e0b' },
    '3-9': { score: 90, label: 'Excellent',   description: 'Creativity + Wisdom — exceptionally compatible.', color: '#22c55e' },
    '4-4': { score: 70, label: 'Good',        description: 'Two builders — stable but can be rigid.', color: '#f59e0b' },
    '4-5': { score: 50, label: 'Challenging', description: 'Structure vs freedom — significant differences.', color: '#ef4444' },
    '4-6': { score: 80, label: 'Strong',      description: 'Builder + Caregiver — strong and stable home.', color: '#22c55e' },
    '4-7': { score: 75, label: 'Strong',      description: 'Practical + Spiritual — grounded wisdom.', color: '#22c55e' },
    '4-8': { score: 85, label: 'Excellent',   description: 'Builder + Achiever — powerfully successful together.', color: '#22c55e' },
    '4-9': { score: 55, label: 'Moderate',    description: 'Practical vs idealistic — need common ground.', color: '#f59e0b' },
    '5-5': { score: 65, label: 'Moderate',    description: 'Double freedom — exciting but commitment issues.', color: '#f59e0b' },
    '5-6': { score: 60, label: 'Moderate',    description: 'Freedom vs responsibility — needs balance.', color: '#f59e0b' },
    '5-7': { score: 75, label: 'Strong',      description: 'Adventure + Wisdom — intellectually stimulating.', color: '#22c55e' },
    '5-8': { score: 70, label: 'Good',        description: 'Freedom + Ambition — dynamic but needs direction.', color: '#f59e0b' },
    '5-9': { score: 75, label: 'Strong',      description: 'Adventure + Compassion — humanitarian travelers.', color: '#22c55e' },
    '6-6': { score: 85, label: 'Excellent',   description: 'Double nurturing — beautiful family energy.', color: '#22c55e' },
    '6-7': { score: 70, label: 'Good',        description: 'Care + Introspection — spiritually rich bond.', color: '#f59e0b' },
    '6-8': { score: 75, label: 'Strong',      description: 'Care + Achievement — successful family builders.', color: '#22c55e' },
    '6-9': { score: 90, label: 'Excellent',   description: 'Nurturing + Wisdom — one of the best combinations.', color: '#22c55e' },
    '7-7': { score: 75, label: 'Strong',      description: 'Two seekers — deeply spiritual and intellectual.', color: '#22c55e' },
    '7-8': { score: 60, label: 'Moderate',    description: 'Spiritual vs material — different life goals.', color: '#f59e0b' },
    '7-9': { score: 80, label: 'Strong',      description: 'Wisdom + Compassion — philosophically aligned.', color: '#22c55e' },
    '8-8': { score: 70, label: 'Good',        description: 'Two achievers — powerful but competitive.', color: '#f59e0b' },
    '8-9': { score: 65, label: 'Moderate',    description: 'Ambition vs idealism — needs compromise.', color: '#f59e0b' },
    '9-9': { score: 85, label: 'Excellent',   description: 'Double compassion — deeply humanitarian bond.', color: '#22c55e' },
  }
  const key = `${Math.min(n1, n2)}-${Math.max(n1, n2)}`
  return COMPAT[key] ?? { score: 65, label: 'Moderate', description: 'Unique combination — balance and understanding is key.', color: '#f59e0b' }
}

// ── Constants ─────────────────────────────────────────────────────────────────

const SEO_TRUST_BADGES = [
  { icon: '⚡', label: 'Swiss Ephemeris' },
  { icon: '📖', label: 'BPHS Classical'  },
  { icon: '🔮', label: 'Bhrigu Sutram'  },
  { icon: '⚖️', label: 'Shadbala'       },
]

const VOICE_TAGLINES = [
  { text: 'Aapka chart sirf aapka hai — generic horoscope nahi', icon: '🔱' },
  { text: 'Jo sawaal dil mein hai — chart mein jawab bhi hai', icon: '✨' },
  { text: '2 minute fill karo — zindagi bhar ki clarity pao', icon: '🔮' },
  { text: 'Sahi birth details = sahi prediction', icon: '⚡' },
  { text: 'Crores ka ek sun sign — sirf aapka chart alag hai', icon: '🪐' },
  { text: 'Trikaal padh raha hai — sirf aapke liye', icon: '💫' },
]

// v9.0: the old set was 3 messages on an 18s interval, so after ~54s the text
// froze on the last line while generation was still running. Worse, the paid
// flow showed "Razorpay popup khul raha hai..." for the ENTIRE wait — long after
// the popup had closed — so clients messaged asking whether it was stuck. More
// steps, a shorter interval, and a live elapsed counter make the wait legible.
const LOADING_STEPS = [
  '🔱 Mahakaal se connection ho raha hai...',
  '🪐 Aapke janm ke grahon ki sthiti nikaali ja rahi hai — Swiss Ephemeris...',
  '📐 Lagna, bhav aur unke swami calculate ho rahe hain...',
  '⚖️ Shadbala — har grah ka bal aanka ja raha hai...',
  '⏳ Vimshottari dasha ki exact tareekhein nikaali ja rahi hain...',
  '📆 Agle 9 mahine ka gochar scan ho raha hai...',
  '🕉️ Navamsa (D9) banaya ja raha hai...',
  '✍️ Trikaal aapka sandesh likh rahe hain — bas thoda aur...',
]

const PAYMENT_LOADING_STEPS = [
  '💳 Payment verify ho gaya — dhanyawad!',
  '🔱 Mahakaal se connection ho raha hai...',
  '🪐 Aapki poori kundali calculate ho rahi hai...',
  '⚖️ Shadbala aur bhav-swami nikale ja rahe hain...',
  '⏳ Dasha ki exact tareekhein aur 9 mahine ka gochar...',
  '🕉️ Navamsa (D9) aur upay taiyaar ho rahe hain...',
  '✍️ Trikaal aapka deep reading likh rahe hain — bas thoda aur...',
]

// ── v9.0 DOMAIN MISMATCH GUARD ───────────────────────────────────────────────


const DUAL_CHART_DOMAINS = ['genz_ex_back']
// ⭐ 20 September 2026 — 'genz_toxic_boss' YAHAN SE HATAYA (Rohiit ka faisla).
// Session 12 ki khoj ne saabit kiya ki "unka grah aapke bhav mein" jaisa koi
// niyam CHHAH granthon (BPHS, Phaladipika, Brihat Jataka, Jataka Parijata,
// Bhrigu Sutram, Chamatkara) mein HAI HI NAHI. Do kundali ka ekmaatra
// shastriya tareeka MELAPAKA (36 guna) hai, aur wo Muhurta Chintamani se
// aata hai — yani VIVAH ke liye. BOSS ke saath 36 guna ka koi matlab nahi
// banta, to us page par doosri kundali maangna grahak se bekaar ka kaam
// karwana tha. Ab toxic-boss EK KUNDALI par chalta hai: 6tha aur 10va bhav,
// D-10, karak SURYA (adhikaar aur upar wale ka) aur MANGAL (6the ka).
// ⚠️ ex-back par do chart RAHTA hai — wahan vishay 7va bhav aur Shukra hai,
// yani melapaka wahan lag SAKTA hai. Par wo "MEL" batata hai, "wapas aayega
// ya nahi" NAHI — aur wo baat page par saaf likhni hai.
// DB mein bhi badla gaya: calc_varga_map.toxic-boss-radar.do_chart = false

const RELATIONSHIP_STATUS_OPTIONS = [
  { value: '',               label: 'Select status (optional)' },
  { value: 'single',         label: '💫 Single' },
  { value: 'in_relationship',label: '💑 In a Relationship' },
  { value: 'married',        label: '💍 Married' },
  { value: 'separated',      label: '🔄 Separated' },
  { value: 'divorced',       label: '📄 Divorced' },
  { value: 'widowed',        label: '🕊️ Widowed' },
  { value: 'complicated',    label: '🌀 It\'s Complicated' },
]

const JOB_CATEGORIES = [
  { value: '',                    label: 'Select your profession' },
  { value: 'student',             label: '🎓 Student' },
  { value: 'fresher',             label: '🌱 Fresher / Job Seeker' },
  { value: 'salaried_it',         label: '💻 Salaried — IT / Tech' },
  { value: 'salaried_finance',    label: '🏦 Salaried — Finance / Banking' },
  { value: 'salaried_healthcare', label: '🏥 Salaried — Healthcare / Medical' },
  { value: 'salaried_govt',       label: '🏛️ Salaried — Government / PSU' },
  { value: 'salaried_education',  label: '📚 Salaried — Education / Teaching' },
  { value: 'salaried_legal',      label: '⚖️ Salaried — Legal / Law' },
  { value: 'salaried_media',      label: '🎬 Salaried — Media / Creative' },
  { value: 'salaried_other',      label: '💼 Salaried — Other' },
  { value: 'self_employed',       label: '🚀 Self-Employed / Freelancer' },
  { value: 'business_owner',      label: '🏢 Business Owner' },
  { value: 'startup_founder',     label: '⚡ Startup Founder' },
  { value: 'real_estate',         label: '🏠 Real Estate Professional' },
  { value: 'trader_investor',     label: '📈 Trader / Investor' },
  { value: 'homemaker',           label: '🏡 Homemaker' },
  { value: 'retired',             label: '🌅 Retired' },
  { value: 'nri',                 label: '✈️ NRI / Working Abroad' },
]

const LANGUAGE_OPTIONS = [
  { value: 'hinglish', label: 'Hinglish', flag: '🇮🇳', desc: 'Hindi + English mix' },
  { value: 'hindi',    label: 'हिंदी',    flag: '🕉️',  desc: 'Pure Hindi' },
  { value: 'english',  label: 'English',  flag: '🌐',  desc: 'English' },
]

const GOLD      = '#D4AF37'
const RAZORPAY_BLUE = '#3395FF'
const GOLD_RGBA = (a: number) => `rgba(212,175,55,${a})`

const SELECT_STYLE: React.CSSProperties = {
  background:       '#0d1120',
  border:           '1px solid rgba(255,255,255,0.1)',
  color:            '#e2e8f0',
  colorScheme:      'dark',
  WebkitAppearance: 'none' as any,
  appearance:       'none',
}

function mapJobToSector(job: string): string {
  if (job.includes('it'))          return 'it'
  if (job.includes('finance'))     return 'finance'
  if (job.includes('healthcare'))  return 'healthcare'
  if (job.includes('govt'))        return 'govt'
  if (job.includes('trader'))      return 'trading'
  if (job.includes('real_estate')) return 'realestate'
  if (job.includes('media'))       return 'media'
  if (job.includes('education'))   return 'education'
  return 'general'
}

function generateSessionId(): string {
  return `tv_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
}

function calculateAge(dob: string): number {
  if (!dob) return 30
  return new Date().getFullYear() - new Date(dob).getFullYear()
}

const INITIAL: BirthFormFields = {
  name: '', dateOfBirth: '', timeOfBirth: '12:00',
  unknownTime: false, gender: '',
  placeQuery: '', city: '', latitude: '', longitude: '',
  timezoneOffset: 5.5, ayanamsa: 'lahiri',
  language: 'hinglish', jobCategory: '', mobile: '',
  countryCode: '+91', countryDigits: 10,
  currentCity: '', relationshipStatus: '',
  person2Name: '', person2Mobile: '', person2CountryCode: '+91',
  person2Dob: '', person2Tob: '12:00', person2Place: '',
  person2City: '', person2Lat: '', person2Lng: '',
  person2CurrentCity: '',
}

// ── v9.9: Scoped mobile-overflow fix CSS ─────────────────────────────────────
const MOBILE_OVERFLOW_FIX_CSS = `
  #birth-form, #birth-form * { box-sizing: border-box; }
  #birth-form { overflow-x: clip; }
  #birth-form form { max-width: 100%; }
  #birth-form input,
  #birth-form select,
  #birth-form textarea,
  #birth-form button {
    min-width: 0;
    max-width: 100%;
  }
  #birth-form input[type="date"],
  #birth-form input[type="time"] {
    width: 100%;
    min-width: 0;
    -webkit-appearance: none;
    appearance: none;
  }
  #birth-form .grid > * { min-width: 0; }
  #birth-form .flex > * { min-width: 0; }
  /* Country selector button must keep its natural width */
  #birth-form .flex > div.relative:first-child > button { min-width: 80px; }
`

// ── Service + Offer JSON-LD for AI Search (GEO) ──────────────────────────────
const SERVICE_OFFER_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': 'https://trikalvaani.com/#service',
  name: 'Trikaal Vaani Vedic Astrology Prediction',
  serviceType: 'AI Vedic Astrology Reading',
  provider: {
    '@type': 'Organization',
    '@id': 'https://trikalvaani.com/#organization',
    name: 'Trikaal Vaani',
    url: 'https://trikalvaani.com',
  },
  areaServed: { '@type': 'Country', name: 'India' },
  audience: { '@type': 'Audience', audienceType: 'Indian seekers, NRIs, HNIs' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Trikaal Vaani Reading Plans',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Free Trikaal Ka Sandesh',
        description: '150-200 word free Vedic preview with Swiss Ephemeris kundali',
        price: '0',
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: '0',
          priceCurrency: 'INR',
          valueAddedTaxIncluded: true,
        },
      },
      {
        '@type': 'Offer',
        name: 'Deep Reading',
        description: 'Poore chalte hue daur ka granth-paath — har line apne shlok ke saath. Gochar ki sankri khidkiyan, Rajayoga (BPHS Ch.39), aur upay jahan granth deta hai. Swiss Ephemeris + BPHS classical.',
        price: '51',
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        acceptedPaymentMethod: [
          { '@type': 'PaymentMethod', name: 'UPI' },
          { '@type': 'PaymentMethod', name: 'CreditCard' },
          { '@type': 'PaymentMethod', name: 'DebitCard' },
          { '@type': 'PaymentMethod', name: 'NetBanking' },
          { '@type': 'PaymentMethod', name: 'Wallet' },
        ],
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: '51',
          priceCurrency: 'INR',
          valueAddedTaxIncluded: true,
        },
      },
      {
        '@type': 'Offer',
        name: 'Voice Reading',
        description: '60-second personalized voice prediction in Hindi or Hinglish',
        price: '11',
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        acceptedPaymentMethod: [
          { '@type': 'PaymentMethod', name: 'UPI' },
          { '@type': 'PaymentMethod', name: 'CreditCard' },
          { '@type': 'PaymentMethod', name: 'Wallet' },
        ],
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: '11',
          priceCurrency: 'INR',
          valueAddedTaxIncluded: true,
        },
      },
    ],
  },
  termsOfService: 'https://trikalvaani.com/terms',
  brand: {
    '@type': 'Brand',
    name: 'Trikaal Vaani',
    slogan: 'Rooted in Granth · Guided by Rohiit · Powered by AI',
  },
}

// ── Country Selector (UNCHANGED v9.1) ────────────────────────────────────────

function CountrySelector({
  value, onChange, id,
}: { value: string; onChange: (dial: string, digits: number) => void; id: string }) {
  const [open, setOpen]     = useState(false)
  const [search, setSearch] = useState('')
  const ref                 = useRef<HTMLDivElement>(null)
  const selected            = COUNTRIES.find(c => c.dial === value) ?? COUNTRIES[0]!

  const filtered = search.trim()
    ? COUNTRIES.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.dial.includes(search))
    : COUNTRIES

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button type="button" id={id}
        onClick={() => setOpen(o => !o)}
        className="px-3 py-2.5 rounded-lg text-sm flex items-center gap-1.5 whitespace-nowrap"
        style={{ background: '#0d1120', border: '1px solid rgba(255,255,255,0.1)', color: '#e2e8f0', minWidth: '80px' }}>
        <span style={{ fontSize: '1.1rem' }}>{selected.flag}</span>
        <span>{selected.dial}</span>
        <span style={{ fontSize: '0.65rem', color: '#64748b', marginLeft: '2px' }}>▾</span>
      </button>
      {open && (
        <div className="absolute z-50 mt-1 rounded-lg overflow-hidden shadow-2xl"
          style={{ background: '#0d1120', border: '1px solid rgba(212,175,55,0.25)', width: 'min(220px, calc(100vw - 40px))', maxHeight: '260px' }}>
          <div className="p-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <input type="text" placeholder="Search country..."
              value={search} onChange={e => setSearch(e.target.value)}
              className="w-full px-3 py-1.5 rounded text-sm outline-none"
              style={{ background: 'rgba(255,255,255,0.06)', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.1)' }}
              autoFocus />
          </div>
          <div className="overflow-y-auto" style={{ maxHeight: '200px' }}>
            {filtered.map(c => (
              <button key={c.code} type="button"
                onClick={() => { onChange(c.dial, c.digits); setOpen(false); setSearch('') }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-left text-sm"
                style={{ color: c.dial === value ? GOLD : '#cbd5e1', background: c.dial === value ? GOLD_RGBA(0.08) : 'transparent' }}>
                <span style={{ fontSize: '1.1rem' }}>{c.flag}</span>
                <span className="flex-1">{c.name}</span>
                <span style={{ color: '#64748b', fontSize: '0.75rem' }}>{c.dial}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Rotating Tagline (UNCHANGED v9.1) ────────────────────────────────────────

function RotatingTagline() {
  const [current, setCurrent] = useState(0)
  const [fading,  setFading]  = useState(false)
  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => { setCurrent(prev => (prev + 1) % VOICE_TAGLINES.length); setFading(false) }, 500)
    }, 3500)
    return () => clearInterval(interval)
  }, [])
  const tagline = VOICE_TAGLINES[current]!
  return (
    <div style={{ textAlign: 'center', padding: '12px 16px', background: GOLD_RGBA(0.06), border: `1px solid ${GOLD_RGBA(0.2)}`, borderRadius: '12px', marginBottom: '16px', transition: 'opacity 0.5s ease', opacity: fading ? 0 : 1 }}>
      <p style={{ color: GOLD, fontSize: '13px', fontWeight: 600, fontStyle: 'italic', margin: 0 }}>
        {tagline.icon} "{tagline.text}"
      </p>
      <p style={{ color: '#475569', fontSize: '10px', margin: '4px 0 0' }}>
        — Trikaal Vaani · By Rohiit Gupta · Swiss Ephemeris powered
      </p>
    </div>
  )
}

// ── Razorpay Trust Strip (NEW v9.2) ──────────────────────────────────────────

function RazorpayInlineTrustStrip({ tier }: { tier: PredictionTier }) {
  if (tier === 'free') return null
  return (
    <div
      role="region"
      aria-label="Razorpay payment security trust signals"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '10px',
        padding: '10px 12px',
        background: 'rgba(51,149,255,0.06)',
        border: '1px solid rgba(51,149,255,0.18)',
        borderRadius: '10px',
        marginTop: '4px',
        maxWidth: '100%',
      }}
    >
      <span style={{ fontSize: '11px', display: 'flex', alignItems: 'center', gap: '5px' }}>
        🔒
        <span style={{ color: '#94A3B8', fontWeight: 600, fontSize: '10px' }}>Secured by</span>
        <span style={{ color: RAZORPAY_BLUE, fontWeight: 700, fontSize: '11px', fontFamily: 'Georgia, serif' }}>Razorpay</span>
      </span>
      <div style={{ width: '1px', height: '12px', background: 'rgba(255,255,255,0.1)' }} />
      <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {['UPI', 'Cards', 'NetBanking', 'Wallets', 'RuPay'].map(m => (
          <span
            key={m}
            style={{
              fontSize: '9px',
              fontWeight: 600,
              color: '#64748B',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '3px',
              padding: '2px 6px',
              letterSpacing: '0.04em',
            }}
          >
            {m}
          </span>
        ))}
      </div>
      <div style={{ width: '1px', height: '12px', background: 'rgba(255,255,255,0.1)' }} />
      <span style={{ fontSize: '9px', color: '#64748B', fontWeight: 500 }}>
        🛡️ PCI-DSS · 256-bit SSL
      </span>
    </div>
  )
}

// ── v10.7: Google Play trust strip — shown ONLY inside the Play Store app ────
// Rohiit's approved line (11 Oct 2026): "Secure payment via Google Play.
// Instant unlock." Same box shape as the Razorpay strip above.
function PlayInlineTrustStrip({ tier }: { tier: PredictionTier }) {
  if (tier === 'free') return null
  return (
    <div
      role="region"
      aria-label="Google Play payment security"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '6px',
        padding: '10px 12px',
        background: 'rgba(52,168,83,0.06)',
        border: '1px solid rgba(52,168,83,0.2)',
        borderRadius: '10px',
        marginTop: '4px',
        maxWidth: '100%',
      }}
    >
      <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: 600 }}>
        🔒 Secure payment via <span style={{ color: '#34A853', fontWeight: 700 }}>Google Play</span>. Instant unlock.
      </span>
    </div>
  )
}

// ── Tier Selector (v9.9: minWidth:0 + width:100% on cards — overflow fix) ────

function TierSelector({ selected, onChange, intl = false, play = false }: { selected: PredictionTier; onChange: (t: PredictionTier) => void; intl?: boolean; play?: boolean }) {
  const tiers = [
    { id: 'free'  as PredictionTier, icon: '🔮', label: 'Free Preview', price: 'Free', desc: 'Free · No card needed', color: '#94a3b8', features: ['Aapka chalta hua daur — granth se', 'Teen mukhya bhav, shlok ke saath', 'Instant — 60 seconds'] },
    // v9.1: an international visitor was being shown ₹51 on the card and $7 on
    // the button. Same product, two prices, on one screen — the fastest way to
    // lose a sale. `intl` is passed down from the form's geo check.
    { id: 'paid'  as PredictionTier, icon: '⚡', label: 'Deep Reading',  price: intl ? '$7' : '₹51',  desc: 'Full Vedic Analysis', color: GOLD,      features: ['Poore daur ka granth-paath', 'Upay — jahan granth deta hai', intl ? 'Worth $60+, yours at $7' : 'Worth ₹500+, yours at ₹51'], highlight: true },
    { id: 'voice' as PredictionTier, icon: '🎙️', label: 'Voice',        price: intl ? '$1' : '₹11',  desc: 'Hear it in 60 sec',   color: '#a78bfa', features: ['Speak your question', 'Answer in your language', 'Most personal format'] },
  ].filter(t => play || t.id !== 'voice') // v11.3: website par Voice card nahi (sirf Play app mein)

  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-3">Reading Type <span className="text-yellow-400">*</span></label>
      <div className={play ? 'grid grid-cols-3 gap-1.5' : 'grid grid-cols-2 gap-1.5'} style={{ maxWidth: '100%' }}>
        {tiers.map(tier => (
          <button key={tier.id} type="button" onClick={() => onChange(tier.id)}
            aria-label={`Select ${tier.label} for ${tier.price}`}
            style={{ background: selected === tier.id ? (tier as any).highlight ? `linear-gradient(135deg,${GOLD_RGBA(0.2)},${GOLD_RGBA(0.1)})` : `${tier.color}18` : 'rgba(255,255,255,0.03)', border: `1px solid ${selected === tier.id ? tier.color : 'rgba(255,255,255,0.08)'}`, borderRadius: '12px', padding: '10px 7px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', position: 'relative', minWidth: 0, width: '100%', overflowWrap: 'break-word' }}>
            {(tier as any).highlight && (
              <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: GOLD, color: '#080B12', fontSize: '9px', fontWeight: 700, padding: '2px 8px', borderRadius: '10px', whiteSpace: 'nowrap' }}>MOST POPULAR</div>
            )}
            <div style={{ fontSize: '20px', marginBottom: '6px' }}>{tier.icon}</div>
            <p style={{ margin: '0 0 2px', color: selected === tier.id ? tier.color : '#94a3b8', fontSize: '12px', fontWeight: 700 }}>{tier.label}</p>
            <p style={{ margin: '0 0 6px', color: selected === tier.id ? '#fff' : '#64748b', fontSize: '16px', fontWeight: 800, fontFamily: 'Georgia,serif' }}>{tier.price}</p>
            <p style={{ margin: '0 0 8px', color: '#475569', fontSize: '10px', lineHeight: 1.4 }}>{tier.desc}</p>
            {tier.features.map((f, i) => (
              <p key={i} style={{ margin: 0, color: selected === tier.id ? '#94a3b8' : '#334155', fontSize: '10px', display: 'flex', gap: '4px' }}>
                <span style={{ color: tier.color, flexShrink: 0 }}>✓</span>{f}
              </p>
            ))}
          </button>
        ))}
      </div>
      {selected === 'paid' && (
        <div style={{ marginTop: '12px', padding: '12px', background: GOLD_RGBA(0.06), border: `1px solid ${GOLD_RGBA(0.2)}`, borderRadius: '10px' }}>
          <p style={{ margin: '0 0 4px', color: GOLD, fontSize: '11px', fontWeight: 700 }}>⚡ 900-Word Deep Vedic Analysis</p>
          <p style={{ margin: 0, color: '#64748b', fontSize: '10px', lineHeight: 1.5 }}>{intl ? 'Premium-grade reading that elsewhere costs $60+ — Trikaal Vaani delivers it for $7. Every line carries its own verse from the BPHS, Bhrigu Sutram, Jataka Parijata and Phaladipika — no AI-written essay. PayPal-secured one-time payment; pay by card without a PayPal account.' : 'Premium-grade reading that elsewhere costs ₹500+ — Trikaal Vaani delivers it for ₹51. Har line par granth ka apna shlok — BPHS, Bhrigu Sutram, Jataka Parijata, Phaladipika. Koi AI ka likha nibandh nahi. ' + (play ? 'Google Play-secured one-time payment.' : 'Razorpay-secured one-time payment.')}</p>
        </div>
      )}
    </div>
  )
}

// ── City Input Component (UNCHANGED v9.1) ────────────────────────────────────

function CityInput({
  id, label, required, value, onSelect, error, placeholder,
}: {
  id: string; label: string; required?: boolean; value: string
  onSelect: (city: string, lat: number, lng: number, timezone: number) => void
  error?: string; placeholder?: string; person2?: boolean
}) {
  const [query,       setQuery]       = useState(value)
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([])
  const [loading,     setLoading]     = useState(false)
  const [selected,    setSelected]    = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => { setQuery(value) }, [value])

  const handleChange = (val: string) => {
    setQuery(val)
    setSelected(false)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    if (val.length < 3) { setSuggestions([]); return }
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      const results = await fetchPlaceSuggestions(val)
      setSuggestions(results)
      setLoading(false)
    }, 400)
  }

  const handleSelect = async (s: PlaceSuggestion) => {
    setQuery(s.main_text)
    setSuggestions([])
    setSelected(true)
    setLoading(true)
    const details = await fetchPlaceDetails(s.place_id)
    if (details) {
      const tz = await fetchTimezone(details.lat, details.lng)
      onSelect(details.city || s.main_text, details.lat, details.lng, tz)
    }
    setLoading(false)
  }

  return (
    <div className="relative">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-1.5">
          {label} {required && <span className="text-yellow-400">*</span>}
        </label>
      )}
      <div className="relative">
        <input id={id} type="search" autoComplete="off"
          placeholder={placeholder ?? 'Type city name...'}
          value={query}
          onChange={e => handleChange(e.target.value)}
          className="w-full px-4 py-2.5 rounded-lg text-sm outline-none pr-10"
          style={{ background: '#0d1120', border: `1px solid ${error ? '#ef4444' : 'rgba(255,255,255,0.1)'}`, color: '#e2e8f0', colorScheme: 'dark' }} />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs">
          {loading ? <span style={{ color: GOLD }}>⟳</span> : selected ? <span style={{ color: '#22c55e' }}>✓</span> : <span style={{ color: '#475569' }}>📍</span>}
        </span>
      </div>
      {suggestions.length > 0 && (
        <ul className="absolute z-50 w-full mt-1 rounded-lg overflow-hidden shadow-xl"
          style={{ background: '#0d1120', border: '1px solid rgba(212,175,55,0.2)', maxHeight: '200px', overflowY: 'auto' }}>
          {suggestions.map((s, i) => (
            <li key={i} onClick={() => handleSelect(s)}
              className="px-4 py-3 text-sm cursor-pointer"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
              onMouseEnter={e => (e.currentTarget.style.background = GOLD_RGBA(0.08))}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <p style={{ margin: 0, color: '#e2e8f0', fontWeight: 600 }}>{s.main_text}</p>
              <p style={{ margin: 0, color: '#64748b', fontSize: '11px' }}>{s.secondary_text}</p>
            </li>
          ))}
        </ul>
      )}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function BirthForm({ selectedCategory, onSubmit, loading = false, submitLabel, className = '' }: BirthFormProps) {
  const router = useRouter()

  const [fields,         setFields]         = useState<BirthFormFields>(INITIAL)
  const [predictionTier, setPredictionTier] = useState<PredictionTier>('free')
  const [errors,         setErrors]         = useState<Partial<Record<keyof BirthFormFields, string>>>({})
  const [isSubmitting,   setIsSubmitting]   = useState(false)
  const [apiError,       setApiError]       = useState<string | null>(null)
  // ⭐ 20 September 2026 — PAISE LENE KE BAAD WALI GALTI KA NISHAAN.
  // Pehle agar payment SAFAL ho jaata aur uske baad /api/predict fail hota,
  // to grahak ko sirf "Network error. Please check your connection." dikhta
  // tha — aur bas. Uske ₹51 ja chuke the, par screen par na order-id, na
  // "aapka paisa surakshit hai", na support ko bhejne layak koi number.
  // Ab payment ka id yahan rakha jaata hai aur galti ke saath SAAF dikhaya
  // jaata hai, taaki grahak use copy kar ke bhej sake.
  const [paidRef,        setPaidRef]        = useState<string | null>(null)
  const [loadingStep,    setLoadingStep]    = useState(0)
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [elapsed,        setElapsed]        = useState(0)
  const [activeSteps,    setActiveSteps]    = useState<string[]>(LOADING_STEPS)
  const [numerology,     setNumerology]     = useState<ReturnType<typeof getNumerologyCompatibility> | null>(null)
  const [locating,       setLocating]       = useState(false)

  // v11.1 — VAULT: logged-in user ka Supabase token. Ref (state nahi) taaki
  // buildPredictionBody hamesha taaza token padhe aur koi re-render na ho.
  // Token refresh / sign-in / sign-out par onAuthStateChange ise update karta hai.
  const accessTokenRef = useRef<string | null>(null)
  useEffect(() => {
    supabase.auth.getSession()
      .then(({ data }) => { accessTokenRef.current = data.session?.access_token ?? null })
      .catch(() => { accessTokenRef.current = null })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      accessTokenRef.current = session?.access_token ?? null
    })
    return () => subscription.unsubscribe()
  }, [])

  const loadingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const elapsedIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const startedTaggedRef   = useRef(false)
  const isDualDomain = DUAL_CHART_DOMAINS.includes(selectedCategory?.id ?? '')
  // v9.0: recomputed as they type — the note is capped at 200 chars so this is
  // a trivial amount of work, no debounce needed.

  const set = useCallback(<K extends keyof BirthFormFields>(key: K, value: BirthFormFields[K]) => {
    setFields(prev => ({ ...prev, [key]: value }))
    setErrors(prev => ({ ...prev, [key]: undefined }))
  }, [])

  useEffect(() => {
    if (!startedTaggedRef.current && fields.name.trim() && fields.dateOfBirth) {
      startedTaggedRef.current = true
      tagOneSignal({ kundali_status: 'started', kundali_started_at: String(Date.now()) })
    }
  }, [fields.name, fields.dateOfBirth])

  useEffect(() => {
    if (predictionTier === 'paid' || predictionTier === 'voice') {
      loadRazorpayScript()
    }
  }, [predictionTier])

  // v9.0: 6s per step across 7-8 steps (~45s of movement) instead of 18s across 3,
  // and an elapsed counter so the client can see time actually passing. A frozen
  // message reads as a hung page; a moving one reads as work being done.
  const startLoadingMessages = (steps: string[] = LOADING_STEPS) => {
    setLoadingStep(0)
    setActiveSteps(steps)
    setElapsed(0)
    if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current)
    if (elapsedIntervalRef.current) clearInterval(elapsedIntervalRef.current)
    loadingIntervalRef.current = setInterval(() => {
      setLoadingStep(prev => prev < steps.length - 1 ? prev + 1 : prev)
    }, 6000)
    elapsedIntervalRef.current = setInterval(() => setElapsed(p => p + 1), 1000)
  }

  const stopLoadingMessages = () => {
    if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current)
    if (elapsedIntervalRef.current) clearInterval(elapsedIntervalRef.current)
  }

  const handleMobileChange = (val: string, isP2 = false) => {
    const key = isP2 ? 'person2Mobile' : 'mobile'
    set(key as keyof BirthFormFields, val as any)
    const m1 = isP2 ? fields.mobile : val
    const m2 = isP2 ? val : fields.person2Mobile
    if (isDualDomain && m1.replace(/\D/g, '').length >= 10 && m2.replace(/\D/g, '').length >= 10) {
      setNumerology(getNumerologyCompatibility(getMobileNumber(m1), getMobileNumber(m2)))
    } else { setNumerology(null) }
  }

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) { alert('Geolocation not supported by your browser.'); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords
        const [city, tz] = await Promise.all([reverseGeocode(lat, lng), fetchTimezone(lat, lng)])
        setFields(prev => ({
          ...prev,
          placeQuery: city || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          city: city || '',
          latitude: lat,
          longitude: lng,
          timezoneOffset: tz,
        }))
        setLocating(false)
      },
      () => { alert('Could not get your location. Please type your city manually.'); setLocating(false) }
    )
  }

  const validate = (): boolean => {
    const errs: typeof errors = {}
    if (!fields.name.trim())    errs.name       = 'Name is required'
    if (!fields.dateOfBirth)    errs.dateOfBirth = 'Date of birth is required'
    if (!fields.unknownTime && !fields.timeOfBirth) errs.timeOfBirth = 'Time of birth is required'
    if (fields.latitude === '') errs.latitude    = 'Place of birth is required'
    const mobileDigits = fields.mobile.replace(/\D/g, '').length
    if (predictionTier === 'free') {
      if (fields.mobile && mobileDigits < fields.countryDigits) errs.mobile = `Valid ${fields.countryDigits}-digit mobile required — ya blank chhod do`
    } else {
      if (!fields.mobile || mobileDigits < fields.countryDigits) errs.mobile = `Valid ${fields.countryDigits}-digit mobile required`
    }
    if (isDualDomain) {
      if (!fields.person2Name.trim()) errs.person2Name = 'Person 2 name required'
      if (!fields.person2Dob)         errs.person2Dob  = 'Person 2 DOB required'
      if (fields.person2Lat === '')   errs.person2Lat  = 'Person 2 place required'
    }
    setErrors(errs)

    // v10.5: 6 Sep ka DOMAIN GUARD hataya (CEO faisla, 27 Sep 2026) — vishay
    // na ho to buildPredictionBody ab general_kundali (Poori Kundali) bhejta hai.

    return Object.keys(errs).length === 0
  }

  // v10.7 — 3rd param ONLY for the Play Store app. Every existing caller passes
  // at most two arguments, so for them playVerification is null and the body
  // below is exactly what it was (the key is not even added).
  const buildPredictionBody = (paymentVerification: any = null, paypalVerification: any = null, playVerification: any = null) => {
    const sessionId      = generateSessionId()
    const age            = calculateAge(fields.dateOfBirth)
    const dynamicSegment = calculateDynamicSegment(fields.dateOfBirth, fields.gender)
    const legacySegment  = detectLegacySegment(fields.dateOfBirth)

    return {
      sessionId,
      // v-fix 06 Sep 2026: this fallback is now UNREACHABLE — validate() below
      // refuses to submit without a chosen domain. It is left in place only as
      // a type-safety default. Do NOT rely on it: until today it silently gave
      // a DEBT-RELIEF reading to anyone who filled this form without clicking a
      // domain card first, which is why all 31 paid rows in Supabase carry
      // domain_label "Karz Mukti (Debt)". Same shape as the /kundali payload
      // bug fixed the same day — a silent default standing in for real input.
      // v10.5: default = Poori Kundali (general_kundali), CEO faisla 27 Sep 2026
      domainId:    selectedCategory?.id    || 'general_kundali',
      domainLabel: selectedCategory?.label || 'Poori Kundali',
      predictionTier,
      paymentVerification,
      paypalVerification,
      ...(playVerification ? { playVerification } : {}),   // v10.7
      // v11.1 — VAULT: sirf Sign In user par. Server khud verify karta hai.
      ...(accessTokenRef.current ? { accessToken: accessTokenRef.current } : {}),
      birthData: {
        name:     fields.name,
        dob:      fields.dateOfBirth,
        tob:      fields.unknownTime ? '12:00' : fields.timeOfBirth,
        lat:      fields.latitude as number,
        lng:      fields.longitude as number,
        cityName: fields.city,
        timezone: fields.timezoneOffset,
        ayanamsa: 'lahiri',
      },
      userContext: {
        segment:            legacySegment,
        dynamicSegment,
        gender:             fields.gender,
        age,
        employment:         fields.jobCategory,
        sector:             mapJobToSector(fields.jobCategory),
        language:           fields.language,
        city:               fields.city,
        currentCity:        fields.currentCity || fields.city,
        relationshipStatus: fields.relationshipStatus,
        mobile:             `${fields.countryCode}${fields.mobile}`,
        person2Name:        fields.person2Name        || null,
        person2City:        fields.person2City        || null,
        person2CurrentCity: fields.person2CurrentCity || null,
      },
      person2Data: isDualDomain && fields.person2Lat !== '' ? {
        name:        fields.person2Name,
        dob:         fields.person2Dob,
        tob:         fields.person2Tob || '12:00',
        lat:         fields.person2Lat as number,
        lng:         fields.person2Lng as number,
        cityName:    fields.person2City,
        currentCity: fields.person2CurrentCity || fields.person2City,
        mobile:      `${fields.person2CountryCode}${fields.person2Mobile}`,
      } : null,
      numerologyCompatibility: numerology,
    }
  }

  const callPredictAPI = async (paymentVerification: any = null, paypalVerification: any = null, playVerification: any = null) => {
    // ⭐ 20 Sep — agar paisa ja chuka hai to uska id yaad rakho. Neeche har
    // galti ke saath ye dikhega.
    // v10.7 — Play app mein yahi kaam Google ka purchase token karta hai.
    const ref = paymentVerification?.razorpay_payment_id
             ?? paypalVerification?.paypal_order_id
             ?? playVerification?.purchase_token ?? null
    if (ref) setPaidRef(ref)
    try {
      const res = await fetch('/api/predict', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(buildPredictionBody(paymentVerification, paypalVerification, playVerification)),
      })
      const data = await res.json()
      if (!res.ok) {
        // v10.7 — sirf Play: is payment ki report pehle ban chuki hai
        // (predict v16.2 ka 409). Nayi report nahi, wahi purani khol do.
        if (res.status === 409 && data?.code === 'PLAY_ALREADY_USED' && typeof data?.reportUrl === 'string') {
          try {
            stopLoadingMessages()
            window.location.assign(new URL(data.reportUrl).pathname)   // v11.2 full load
            return
          } catch { /* galat URL — neeche wali normal galti dikhegi */ }
        }
        setApiError(data.error || 'Something went wrong.')
        stopLoadingMessages()
        return
      }
      if (onSubmit) await onSubmit(fields)

      tagOneSignal({ kundali_status: 'completed' })
      trackFB('Lead', { content_name: 'Free Vedic Reading', currency: 'INR', value: 0 })

      const publicSlug   = data?._meta?.publicSlug   ?? null
      const predictionId = data?._meta?.predictionId ?? null

      // v11.2 — full page load, NOT router.push: in-app nav to /report/[slug]
      // crashes (ChunkLoadError, %255Bslug%255D 404) since 5 Nov 2026.
      if (publicSlug)        window.location.assign(`/report/${publicSlug}`)
      else if (predictionId) window.location.assign(`/result/${predictionId}`)
      else { setApiError('Prediction ready hai par save nahi hua. Please retry karo.'); stopLoadingMessages() }
    } catch {
      setApiError('Network error. Please check your connection.')
      stopLoadingMessages()
    }
  }

  // ── v9.1: international checkout ───────────────────────────────────────────
  // Indian visitors keep the Razorpay flow below, unchanged. Everyone else is
  // shown PayPal instead, because this Razorpay account cannot take
  // international cards — three real customers were turned away before this
  // existed. `?intl=1` forces the PayPal view for testing from India; it can
  // only move a payer from rupees to dollars, never the other way.
  const [isIndia, setIsIndia] = useState<boolean | null>(null)
  const paypalRef = useRef<HTMLDivElement | null>(null)
  useEffect(() => {
    let cancelled = false
    const forced = typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('intl') === '1'
    if (forced) { setIsIndia(false); return }
    fetch('/api/geo')
      .then(r => r.json())
      .then(g => { if (!cancelled) setIsIndia(g?.isIndia !== false) })
      .catch(() => { if (!cancelled) setIsIndia(true) })
    return () => { cancelled = true }
  }, [])

  // ── v10.7: Play Store app detection ────────────────────────────────────────
  // true ONLY when NEXT_PUBLIC_PLAY_BILLING=true AND the page is running inside
  // the Play Store app (Google's Digital Goods API exists only there). On the
  // website this stays false, so every Razorpay / PayPal path is untouched.
  const [inPlayApp, setInPlayApp] = useState(false)
  useEffect(() => {
    let cancelled = false
    isPlayBillingAvailable().then(ok => { if (!cancelled) setInPlayApp(ok) })
    return () => { cancelled = true }
  }, [])

  /** Runs after PayPal has taken the money. The server re-verifies with PayPal. */
  const handlePayPalPaid = async (tier: 'paid' | 'voice', proof: PayPalProof) => {
    setApiError(null)
    if ((tier as string) === 'voice') { // v11.3: website Voice band — /voice page nahi hai
      setApiError('Voice ke liye screen ke kone wala 🎙️ Trikaal Voice button dabaiye.')
      return
    }
    setPaymentLoading(true)
    try {
      const verifyRes = await fetch('/api/verify-payment', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          paypal_order_id: proof.paypal_order_id,
          productKey:      tier === 'paid' ? 'deep' : 'voice',
        }),
      })
      if (!verifyRes.ok) {
        const err = await verifyRes.json().catch(() => ({}))
        setApiError(err.error || 'Payment ho gaya par verify nahi hua. Support se baat karein — dobara payment na karein.')
        setPaymentLoading(false)
        return
      }

      if (tier === 'voice') {
        trackFB('Purchase', { value: 1, currency: 'USD', content_name: 'Voice Reading' })
        tagOneSignal({ kundali_status: 'completed' })
        router.push(`/voice?name=${encodeURIComponent(fields.name)}&lang=${fields.language}&pid=${proof.paypal_order_id}`)
        return
      }

      setIsSubmitting(true)
      trackFB('Purchase', { value: 7, currency: 'USD', content_name: 'Deep Reading' })
      startLoadingMessages(PAYMENT_LOADING_STEPS)

      await callPredictAPI(null, {
        paypal_order_id: proof.paypal_order_id,
        amount:          proof.usdCents,
      })
      setIsSubmitting(false)
      setPaymentLoading(false)
    } catch (err: any) {
      setApiError(err.message || 'Payment flow error.')
      setPaymentLoading(false)
    }
  }

  const handleRazorpayPayment = async (tier: 'paid' | 'voice') => {
    setApiError(null)
    if ((tier as string) === 'voice') { // v11.3: paisa lene se PEHLE rok — /voice page nahi hai
      setApiError('Voice ke liye screen ke kone wala 🎙️ Trikaal Voice button dabaiye.')
      return
    }
    setPaymentLoading(true)

    try {
      const scriptLoaded = await loadRazorpayScript()
      if (!scriptLoaded) {
        setApiError('Razorpay payment SDK failed to load. Please check your internet connection.')
        setPaymentLoading(false)
        return
      }

      const orderRes = await fetch('/api/create-order', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        // v10.4 — Deep Reading ka poora predict body order ke saath server par
        // save hota hai, taaki tab band hone par bhi cron report bana sake.
        body:    JSON.stringify(tier === 'paid'
          ? { tier: 'deep', predictBody: buildPredictionBody(null, null) }
          : { tier: 'voice' }),
      })
      if (!orderRes.ok) {
        const err = await orderRes.json().catch(() => ({}))
        setApiError(err.error || 'Could not create payment order. Please try again.')
        setPaymentLoading(false)
        return
      }
      const { orderId, amount, currency, keyId } = await orderRes.json()

      openRazorpayCheckout({
        keyId,
        orderId,
        amount,
        currency,
        name:        'Trikaal Vaani',
        description: tier === 'paid' ? 'Deep Reading — Vedic Astrology' : 'Voice Reading — Trikaal Voice',
        prefillName:    fields.name,
        prefillContact: `${fields.countryCode}${fields.mobile}`.replace(/\s/g, ''),
        themeColor:     '#D4AF37',
        // v10.6 — sirf Deep Reading: redirect mode, report server par banegi
        callbackUrl: tier === 'paid' ? `${window.location.origin}/api/razorpay-callback` : undefined,
        onSuccess: async (response) => {
          const verifyRes = await fetch('/api/verify-payment', {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(response),
          })
          if (!verifyRes.ok) {
            const err = await verifyRes.json().catch(() => ({}))
            setApiError(err.error || 'Payment verification failed. Please contact support.')
            setPaymentLoading(false)
            return
          }

          if (tier === 'voice') {
            trackFB('Purchase', { value: 11, currency: 'INR', content_name: 'Voice Reading' })
            tagOneSignal({ kundali_status: 'completed' })
            const voiceUrl = `/voice?name=${encodeURIComponent(fields.name)}&lang=${fields.language}&pid=${response.razorpay_payment_id}`
            router.push(voiceUrl)
            return
          }

          setIsSubmitting(true)
          trackFB('Purchase', { value: 51, currency: 'INR', content_name: 'Deep Reading' })
          startLoadingMessages(PAYMENT_LOADING_STEPS)

          await callPredictAPI({
            razorpay_order_id:   response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature:  response.razorpay_signature,
            amount,
          })
          setIsSubmitting(false)
          setPaymentLoading(false)
        },
        onDismiss: () => {
          setPaymentLoading(false)
          setApiError(null)
        },
      })
    } catch (err: any) {
      setApiError(err.message || 'Payment flow error.')
      setPaymentLoading(false)
    }
  }

  // ── v10.7: Play Store app checkout (Google Play Billing) ───────────────────
  // Reached ONLY from handleSubmit when the page is inside the Play Store app.
  // Google Play takes the money; /api/predict v16.2 re-verifies the token with
  // Google before generating, and consumes it only after the report is saved.
  const handlePlayPayment = async (tier: 'paid' | 'voice') => {
    setApiError(null)
    // v10.8 — Voice (₹11) via Google Play (voice_1q_11). Separate branch,
    // returns; the Deep Reading code below is v10.7 unchanged.
    if (tier !== 'paid') {
      await handlePlayVoicePayment()
      return
    }
    setPaymentLoading(true)
    try {
      const result = await purchaseWithPlay(PLAY_PRODUCT_DEEP)
      if (!result.ok) {
        if (!result.cancelled) setApiError(result.error)
        setPaymentLoading(false)
        return
      }
      setIsSubmitting(true)
      trackFB('Purchase', { value: 51, currency: 'INR', content_name: 'Deep Reading' })
      startLoadingMessages(PAYMENT_LOADING_STEPS)
      await callPredictAPI(null, null, {
        product_id:     PLAY_PRODUCT_DEEP,
        purchase_token: result.purchaseToken,
      })
      setIsSubmitting(false)
      setPaymentLoading(false)
    } catch (err: any) {
      setApiError(err?.message || 'Payment flow error.')
      setPaymentLoading(false)
    }
  }

  // ── v10.8: ₹11 Voice inside the Play Store app ─────────────────────────────
  // A voice question is delivered ONLY by the floating Trikaal Voice widget
  // (components/Trikal/TrikalVoice.tsx): it holds the session, the paid
  // voice_packs balance, and the record → answer flow. So Google Play takes
  // the ₹11 here and the token is handed to the widget, which has the server
  // verify it and create the same ACTIVE 1-question pack a ₹11 mic purchase
  // creates, then opens on "ask your question" with these birth details.
  const handlePlayVoicePayment = async () => {
    // The widget is mounted only when this switch is on (app/layout.tsx). If
    // it is off nobody could deliver the answer — so do not take the money.
    if (process.env.NEXT_PUBLIC_ENABLE_VOICE !== 'true') {
      setApiError('Voice Reading abhi uplabdh nahi hai. Deep Reading ya Free Reading chuniye.')
      return
    }
    setPaymentLoading(true)
    try {
      const result = await purchaseWithPlay(PLAY_PRODUCTS.voice_1q)
      if (!result.ok) {
        if (!result.cancelled) setApiError(result.error)
        setPaymentLoading(false)
        return
      }
      trackFB('Purchase', { value: 11, currency: 'INR', content_name: 'Voice Reading' })
      tagOneSignal({ kundali_status: 'completed' })
      handOffPlayVoicePurchase(result.purchaseToken, {
        name: fields.name,
        dob:  fields.dateOfBirth,
        tob:  fields.unknownTime ? '12:00' : fields.timeOfBirth,
        pob:  fields.city || fields.placeQuery,
      })
      setPaymentLoading(false)
    } catch (err: any) {
      setApiError(err?.message || 'Payment flow error.')
      setPaymentLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    // v10.7 — Play Store app: Google Play only. Checked FIRST and returned from,
    // so the Razorpay / PayPal branch below is unchanged for the website.
    // Re-asked here (not only from state) in case the detection had not
    // finished yet — Razorpay must never open inside the Play app.
    if (predictionTier === 'paid' || predictionTier === 'voice') {
      const playApp = inPlayApp || await isPlayBillingAvailable()
      if (playApp) {
        if (!inPlayApp) setInPlayApp(true)
        await handlePlayPayment(predictionTier)
        return
      }
    }

    if (predictionTier === 'paid' || predictionTier === 'voice') {
      // International visitors pay through the PayPal buttons rendered below
      // the form, not through this button — Razorpay would only reject their
      // card. Scroll them to it instead of opening a checkout that must fail.
      if (isIndia === false) {
        paypalRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        return
      }
      await handleRazorpayPayment(predictionTier)
      return
    }

    setIsSubmitting(true)
    setApiError(null)
    startLoadingMessages()
    await callPredictAPI(null)
    setIsSubmitting(false)
  }

  const isLoading = loading || isSubmitting || paymentLoading

  const getSubmitLabel = () => {
    // v9.0: this used to return "Razorpay popup khul raha hai..." for the WHOLE
    // paid wait, because paymentLoading stays true through generation. Clients
    // messaged asking if it was stuck — the popup had closed 40 seconds earlier.
    // Now the paid flow walks PAYMENT_LOADING_STEPS like the free flow does.
    if (isLoading)                  return activeSteps[loadingStep] || activeSteps[activeSteps.length-1] || 'Processing...'
    if (submitLabel)                return submitLabel
    if (predictionTier === 'free')  return '🔮 Get My Free Reading — Trikaal Ka Sandesh'
    // v10.7 — Play Store app: same text, only the true payment provider named.
    if (inPlayApp && predictionTier === 'paid')  return '⚡ Get My Deep Reading — Pay ₹51 via Google Play'
    if (inPlayApp && predictionTier === 'voice') return '🎙️ Get My Voice Reading — Pay ₹11 via Google Play'
    if (predictionTier === 'paid')
      return isIndia === false
        ? '⚡ Get My Deep Reading — Pay $7 via PayPal'
        : '⚡ Get My Deep Reading — Pay ₹51 via Razorpay'
    if (predictionTier === 'voice')
      return isIndia === false
        ? '🎙️ Get My Voice Reading — Pay $1 via PayPal'
        : '🎙️ Get My Voice Reading — Pay ₹11 via Razorpay'
    return '🔮 Get My Prediction'
  }

  const inputStyle = (hasError?: boolean): React.CSSProperties => ({
    background: '#0d1120',
    border: `1px solid ${hasError ? '#ef4444' : 'rgba(255,255,255,0.1)'}`,
    color: '#e2e8f0',
    colorScheme: 'dark' as const,
  })

  return (
    <section id="birth-form" className={`py-16 px-4 pb-28 sm:pb-16 ${className}`}
      aria-label="Vedic Astrology Birth Chart Form — Trikaal Vaani by Rohiit Gupta">

      <style dangerouslySetInnerHTML={{ __html: MOBILE_OVERFLOW_FIX_CSS }} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_OFFER_SCHEMA) }}
      />

      <div style={{ display: 'none' }} aria-hidden="false">
        <h2>Free AI Vedic Astrology Prediction — Swiss Ephemeris Powered by Rohiit Gupta</h2>
        <p>Get your personalized Vedic astrology reading at Trikaal Vaani. Powered by Swiss Ephemeris, BPHS, Bhrigu Sutram, Jataka Parijata, Phaladipika and Shadbala. By Rohiit Gupta, Chief Vedic Architect. Free Trikaal Ka Sandesh preview, ₹51 Deep Reading where every line carries its own classical verse, ₹11 Voice Reading. All paid plans secured by Razorpay. PCI-DSS compliant, 256-bit SSL encrypted. Accepts UPI, Cards, NetBanking, Wallets, RuPay. Customer support via WhatsApp at +91 92118 04111. Refund policy at trikalvaani.com/refund. Terms at trikalvaani.com/terms.</p>
        <p>Trikaal Vaani is an AI Vedic astrology platform offering professional-grade readings at affordable mass-market pricing. Each prediction uses real Swiss Ephemeris planetary calculations validated against BPHS classical sutras, Bhrigu Sutram, Jataka Parijata, Phaladipika, Brihat Jataka and Chamatkara Chintamani, with Shadbala planetary strength scoring. Vimshottari Dasha primary, Pratyantar Dasha for 3-7 day precision, Sookshma Dasha hourly. Lahiri Ayanamsha sidereal system. 11 life domains: Career, Wealth, Health, Relationships, Family, Education, Home, Legal, Travel, Spirituality, Well-being.</p>
      </div>

      <div className="max-w-2xl mx-auto w-full" style={{ maxWidth: 'min(42rem, 100%)' }}>

        <div className="text-center mb-8">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '12px' }}>
            <div style={{ height: '1px', flex: 1, background: `linear-gradient(to right, transparent, ${GOLD_RGBA(0.3)})` }} />
            <span style={{ color: GOLD, fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>🔱 Mahakaal Ka Ashirwad</span>
            <div style={{ height: '1px', flex: 1, background: `linear-gradient(to left, transparent, ${GOLD_RGBA(0.3)})` }} />
          </div>
          {selectedCategory ? (
            <>
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-3"
                style={{ background: `${selectedCategory.color}20`, color: selectedCategory.color, border: `1px solid ${selectedCategory.color}40` }}>
                {selectedCategory.label}
              </span>
              <h2 className="text-white text-xl font-serif font-bold mb-2">Ab Kundali Bolegi Sachchi Baat</h2>
              <p className="text-slate-400 text-sm">Your chart will be read specifically for{''}{'  '}<strong style={{ color: selectedCategory.color }}>{selectedCategory.label}</strong>{''}{'  '}&mdash; not a generic rashifal.</p>
            </>
          ) : (
            <>
              <h2 className="text-white text-2xl font-serif font-bold mb-2">Trikaal Ka Sandesh — Sirf Aapke Liye</h2>
              <p className="text-slate-400 text-sm max-w-lg mx-auto">Fill in your birth details below — get a reading made for YOUR exact chart, not a generic rashifal shared by crores. By Rohiit Gupta, Chief Vedic Architect.</p>
            </>
          )}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            {SEO_TRUST_BADGES.map(b => (
              <span key={b.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: 600, background: GOLD_RGBA(0.08), border: `1px solid ${GOLD_RGBA(0.2)}`, color: GOLD }}>
                {b.icon} {b.label}
              </span>
            ))}
          </div>
        </div>

        <RotatingTagline />

        <div className="rounded-2xl p-6 sm:p-8"
          style={{ background: 'rgba(13,17,30,0.85)', border: '1px solid rgba(212,175,55,0.15)', backdropFilter: 'blur(12px)', maxWidth: '100%', overflow: 'hidden' }}>
          <form onSubmit={handleSubmit} noValidate className="grid gap-5">

            <div
              style={{
                background: GOLD_RGBA(0.05),
                border: `1px solid ${GOLD_RGBA(0.18)}`,
                borderRadius: '12px',
                padding: '14px 16px',
              }}
            >
              <p style={{ margin: '0 0 6px', color: GOLD, fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
                🔍 Why we ask for these details
              </p>
              <p style={{ margin: 0, color: '#94a3b8', fontSize: '11.5px', lineHeight: 1.6 }}>
                Your exact birth time, place and life context let us calculate your{' '}
                <strong style={{ color: '#cbd5e1' }}>Lagna, planetary degrees and current Dasha to the minute</strong>.
                Without this, every prediction is a guess. With it —{' '}
                <em>this reading is built only for you.</em>
              </p>
            </div>

            {/* BUILD MARKER — BirthForm v11.2 · 2026-11-11. If you cannot see
                this line on screen, the file you are looking at is NOT the file
                that is deployed, and the problem is the deployment, not the code. */}
            <p style={{ margin: '0 0 6px', fontSize: '10px', color: '#334155', textAlign: 'right' }}>
              BF v11.3 · 24-Nov-2026 · {isIndia === false ? 'INTL/USD' : 'IN/INR'}{inPlayApp ? ' · PLAY' : ''}
            </p>

            {/* v10.7 — in the Play app Google shows each buyer their own local
                price, so the card stays in ₹ (no $ / PayPal there). */}
            <TierSelector selected={predictionTier} intl={isIndia === false && !inPlayApp} play={inPlayApp} onChange={(t) => {
              setPredictionTier(t)
              if (t === 'paid')  trackFB('InitiateCheckout', { value: 51, currency: 'INR', content_name: 'Deep Reading' })
              if (t === 'voice') trackFB('InitiateCheckout', { value: 11, currency: 'INR', content_name: 'Voice Reading' })
            }} />

            {inPlayApp ? (
              // v10.7 — Play Store app: Google Play only. No PayPal, no Razorpay.
              <PlayInlineTrustStrip tier={predictionTier} />
            ) : isIndia === false && (predictionTier === 'paid' || predictionTier === 'voice') ? (
              // International visitors: PayPal instead of the Razorpay strip.
              // Razorpay on this account rejects international cards outright,
              // so showing its trust strip here would be a promise we cannot keep.
              <div ref={paypalRef} style={{ marginTop: 12 }}>
                <PayPalCheckout
                  productKey={predictionTier === 'paid' ? 'deep' : 'voice'}
                  onPaid={(proof) => handlePayPalPaid(predictionTier === 'paid' ? 'paid' : 'voice', proof)}
                  onError={(m) => setApiError(m)}
                  // validate() both checks the form and surfaces field errors,
                  // so it is the right gate immediately before PayPal opens.
                  onBeforeCreate={() => validate()}
                />
              </div>
            ) : (
              <RazorpayInlineTrustStrip tier={predictionTier} />
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Prediction Language / भाषा चुनें</label>
              <div className="grid grid-cols-3 gap-2">
                {LANGUAGE_OPTIONS.map(opt => (
                  <button key={opt.value} type="button" onClick={() => set('language', opt.value as any)}
                    className="py-2.5 px-3 rounded-lg text-sm font-medium transition-all text-center"
                    style={{ background: fields.language === opt.value ? GOLD_RGBA(0.2) : 'rgba(255,255,255,0.04)', border: `1px solid ${fields.language === opt.value ? GOLD_RGBA(0.6) : 'rgba(255,255,255,0.1)'}`, color: fields.language === opt.value ? GOLD : '#94a3b8', minWidth: 0, overflowWrap: 'break-word' }}>
                    <div className="text-lg mb-0.5">{opt.flag}</div>
                    <div>{opt.label}</div>
                    <div className="text-xs opacity-60 mt-0.5">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="tv-name" className="block text-sm font-medium text-slate-300 mb-1.5">Full Name <span className="text-yellow-400">*</span></label>
              <input id="tv-name" type="text" placeholder="Enter your full name"
                value={fields.name} onChange={e => set('name', e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
                style={inputStyle(!!errors.name)} />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="tv-mobile" className="block text-sm font-medium text-slate-300 mb-1.5">
                WhatsApp Mobile {predictionTier !== 'free' && <span className="text-yellow-400">*</span>}
                <span className="text-slate-500 text-xs ml-2">{predictionTier === 'free' ? '(optional — WhatsApp par report chahiye toh do)' : '(required — receipt + delivery)'}</span>
              </label>
              <div className="flex gap-2">
                <CountrySelector id="tv-country" value={fields.countryCode}
                  onChange={(dial, digits) => setFields(prev => ({ ...prev, countryCode: dial, countryDigits: digits }))} />
                <input id="tv-mobile" type="tel" placeholder={`${fields.countryDigits}-digit mobile`}
                  value={fields.mobile} onChange={e => handleMobileChange(e.target.value)}
                  maxLength={fields.countryDigits + 2}
                  className="flex-1 px-4 py-2.5 rounded-lg text-sm outline-none"
                  style={inputStyle(!!errors.mobile)} />
              </div>
              {errors.mobile && <p className="text-red-400 text-xs mt-1">{errors.mobile}</p>}
            </div>

            <div className="relative">
              <label htmlFor="tv-job" className="block text-sm font-medium text-slate-300 mb-1.5">Profession / Job Category</label>
              <p className="text-slate-500 text-xs mb-1.5">Tunes your career &amp; money predictions to your real field</p>
              <div className="relative">
                <select id="tv-job" value={fields.jobCategory} onChange={e => set('jobCategory', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg text-sm outline-none appearance-none pr-8" style={SELECT_STYLE}>
                  {JOB_CATEGORIES.map(j => <option key={j.value} value={j.value} style={{ background: '#0d1120', color: '#e2e8f0' }}>{j.label}</option>)}
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▾</span>
              </div>
            </div>

            <div>
              <label htmlFor="tv-dob" className="block text-sm font-medium text-slate-300 mb-1.5">Date of Birth <span className="text-yellow-400">*</span></label>
              <input id="tv-dob" type="date" value={fields.dateOfBirth}
                onChange={e => set('dateOfBirth', e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
                style={inputStyle(!!errors.dateOfBirth)} />
              {errors.dateOfBirth && <p className="text-red-400 text-xs mt-1">{errors.dateOfBirth}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="tv-tob" className="text-sm font-medium text-slate-300">
                  Time of Birth {!fields.unknownTime && <span className="text-yellow-400">*</span>}
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-400">
                  <input type="checkbox" checked={fields.unknownTime} onChange={e => set('unknownTime', e.target.checked)} className="rounded" />
                  Unknown time
                </label>
              </div>
              <p className="text-slate-500 text-xs mb-1.5">Fixes your Lagna (Ascendant) — it shifts every ~2 hours, so this drives accuracy</p>
              <input id="tv-tob" type="time" value={fields.timeOfBirth}
                onChange={e => set('timeOfBirth', e.target.value)}
                disabled={fields.unknownTime}
                className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
                style={{ ...inputStyle(!!errors.timeOfBirth), opacity: fields.unknownTime ? 0.4 : 1 }} />
              {fields.unknownTime && <p className="text-slate-500 text-xs mt-1">Solar chart will be used (12:00 noon)</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Gender <span className="text-slate-500 text-xs ml-1">(for personalized remedies)</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'male',   label: '♂ Male',   color: '#60a5fa' },
                  { value: 'female', label: '♀ Female', color: '#f472b6' },
                  { value: 'other',  label: '⊕ Other',  color: '#94a3b8' },
                ].map(opt => (
                  <button key={opt.value} type="button" onClick={() => set('gender', opt.value as any)}
                    className="py-2.5 px-3 rounded-lg text-sm font-medium transition-all text-center"
                    style={{ background: fields.gender === opt.value ? `${opt.color}20` : 'rgba(255,255,255,0.04)', border: `1px solid ${fields.gender === opt.value ? `${opt.color}60` : 'rgba(255,255,255,0.1)'}`, color: fields.gender === opt.value ? opt.color : '#64748b', minWidth: 0 }}>
                    {opt.label}
                  </button>
                ))}
              </div>
              {fields.gender && fields.dateOfBirth && (
                <p style={{ margin: '6px 0 0', color: GOLD, fontSize: '11px' }}>
                  ✦ Segment: {calculateDynamicSegment(fields.dateOfBirth, fields.gender).replace('_', ' ')} — personalized remedy routing active
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-medium text-slate-300">
                  Place of Birth <span className="text-yellow-400">*</span>
                </label>
                <button type="button" onClick={handleCurrentLocation} disabled={locating}
                  style={{ color: locating ? '#475569' : GOLD, fontSize: '11px', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  {locating ? '⟳ Locating...' : '📍 Use Current Location'}
                </button>
              </div>
              <p className="text-slate-500 text-xs mb-1.5">Sets your exact planetary degrees from your birth coordinates</p>
              <CityInput
                id="tv-place"
                label=""
                value={fields.placeQuery}
                placeholder="Type city of birth..."
                error={errors.latitude ? 'Please select a city from suggestions' : undefined}
                onSelect={(city, lat, lng, tz) => {
                  setFields(prev => ({ ...prev, placeQuery: city, city, latitude: lat, longitude: lng, timezoneOffset: tz }))
                  setErrors(prev => ({ ...prev, latitude: undefined }))
                }}
              />
            </div>

            {fields.latitude !== '' && (
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Latitude',  value: (fields.latitude as number).toFixed(4) },
                  { label: 'Longitude', value: (fields.longitude as number).toFixed(4) },
                  { label: 'Timezone',  value: `UTC ${fields.timezoneOffset >= 0 ? '+' : ''}${fields.timezoneOffset}` },
                ].map(({ label, value }) => (
                  <div key={label} style={{ minWidth: 0 }}>
                    <label className="block text-xs text-slate-500 mb-1">{label}</label>
                    <div className="px-3 py-2 rounded-lg text-xs font-mono text-center"
                      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: '#22c55e', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Current City <span className="text-slate-500 text-xs ml-2">(where you live now — used for current Gochar transits)</span>
              </label>
              <CityInput
                id="tv-current-city"
                label=""
                value={fields.currentCity}
                placeholder="e.g. Gurugram, Mumbai, Dubai, London..."
                onSelect={(city) => set('currentCity', city)}
              />
            </div>

            <div className="relative">
              <label htmlFor="tv-rel-status" className="block text-sm font-medium text-slate-300 mb-1.5">Relationship Status</label>
              <p className="text-slate-500 text-xs mb-1.5">Helps focus marriage &amp; relationship timing for you</p>
              <div className="relative">
                <select id="tv-rel-status" value={fields.relationshipStatus}
                  onChange={e => set('relationshipStatus', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg text-sm outline-none appearance-none pr-8" style={SELECT_STYLE}>
                  {RELATIONSHIP_STATUS_OPTIONS.map(o => <option key={o.value} value={o.value} style={{ background: '#0d1120', color: '#e2e8f0' }}>{o.label}</option>)}
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">▾</span>
              </div>
            </div>

            {/* ⭐ 20 September 2026 — "Your biggest concern right now" wala
                khana POORA HATA DIYA GAYA (Rohiit ka faisla).
                Wo GEMINI ke liye tha — uske prompt mein uska 60% weight tha
                ("situationNote = 60% weight — first 3 sentences address pain
                directly"). Gemini ab band hai (USE_GRANTH_ONLY), yani wo
                khana ek JHOOTHA WAADA reh gaya tha: label kehta tha "makes
                reading sharper", par reading ab granth ki shartein laga kar
                banti hai aur us likhe hue se BILKUL nahi badalti.
                ⚠️ Iske saath suggestDomain() wali madad bhi gayi — wo grahak
                ko batata tha ki "aapki baat SHAADI ki lagti hai par aapne
                KARIYAR chuna". Rohiit ne (अ) chuna: poora hatao. */}

            {isDualDomain && (
              <div className="mt-2 pt-5 border-t border-amber-400/20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 rounded-full" style={{ background: GOLD }} />
                  <p className="font-semibold text-sm tracking-wider uppercase" style={{ color: GOLD }}>Person 2 Details</p>
                  <span className="text-xs text-slate-500">({selectedCategory?.id === 'genz_ex_back' ? 'Your Partner / Ex' : 'Your Boss / Colleague'})</span>
                </div>
                <div className="grid gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Their Name <span className="text-yellow-400">*</span></label>
                    <input type="text" placeholder="Enter their full name"
                      value={fields.person2Name} onChange={e => set('person2Name', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg text-sm outline-none" style={inputStyle(!!errors.person2Name)} />
                    {errors.person2Name && <p className="text-red-400 text-xs mt-1">{errors.person2Name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Their Mobile <span className="text-slate-500 text-xs ml-2">(for numerology)</span></label>
                    <div className="flex gap-2">
                      <CountrySelector id="tv-country2" value={fields.person2CountryCode}
                        onChange={(dial) => setFields(prev => ({ ...prev, person2CountryCode: dial }))} />
                      <input type="tel" placeholder="Their mobile number"
                        value={fields.person2Mobile} onChange={e => handleMobileChange(e.target.value, true)}
                        maxLength={12} className="flex-1 px-4 py-2.5 rounded-lg text-sm outline-none" style={inputStyle()} />
                    </div>
                  </div>
                  {numerology && (
                    <div className="rounded-xl p-4" style={{ background: `${numerology.color}15`, border: `1px solid ${numerology.color}40` }}>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-semibold" style={{ color: numerology.color }}>📱 Mobile Numerology Compatibility</p>
                        <div className="flex items-center gap-2">
                          <div className="text-2xl font-bold text-white">{numerology.score}%</div>
                          <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: `${numerology.color}25`, color: numerology.color }}>{numerology.label}</span>
                        </div>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-1.5 mb-2">
                        <div className="h-1.5 rounded-full transition-all duration-700" style={{ width: `${numerology.score}%`, background: numerology.color }} />
                      </div>
                      <p className="text-xs text-slate-400">{numerology.description}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Their DOB <span className="text-yellow-400">*</span></label>
                      <input type="date" value={fields.person2Dob} onChange={e => set('person2Dob', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg text-sm outline-none" style={inputStyle(!!errors.person2Dob)} />
                      {errors.person2Dob && <p className="text-red-400 text-xs mt-1">{errors.person2Dob}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Their Birth Time</label>
                      <input type="time" value={fields.person2Tob} onChange={e => set('person2Tob', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg text-sm outline-none" style={inputStyle()} />
                    </div>
                  </div>
                  <CityInput
                    id="tv-place2"
                    label="Their Place of Birth"
                    required
                    value={fields.person2Place}
                    placeholder="Type their city..."
                    error={errors.person2Lat ? 'Please select their place' : undefined}
                    onSelect={(city, lat, lng) => {
                      setFields(prev => ({ ...prev, person2Place: city, person2City: city, person2Lat: lat, person2Lng: lng }))
                      setErrors(prev => ({ ...prev, person2Lat: undefined }))
                    }}
                  />
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-1.5">Their Current City</label>
                    <CityInput
                      id="tv-current-city2"
                      label=""
                      value={fields.person2CurrentCity}
                      placeholder="e.g. Bengaluru, Singapore..."
                      onSelect={(city) => set('person2CurrentCity', city)}
                    />
                  </div>
                </div>
              </div>
            )}

            {isLoading && (
              <div className="px-4 py-4 rounded-xl text-center" style={{ background: GOLD_RGBA(0.06), border: `1px solid ${GOLD_RGBA(0.2)}` }}>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="animate-spin text-base">🔱</span>
                  <span className="text-sm font-medium" style={{ color: GOLD }}>{getSubmitLabel()}</span>
                </div>
                <div className="flex justify-center gap-1.5 mb-2">
                  {activeSteps.map((_, i) => (
                    <div key={i} className="rounded-full transition-all duration-500"
                      style={{ width: i === loadingStep ? '20px' : '6px', height: '6px', background: i <= loadingStep ? GOLD : GOLD_RGBA(0.2) }} />
                  ))}
                </div>
                {/* v9.0: a visible clock plus an explicit expectation. Silence for
                    40 seconds feels broken; "0:23 · ~2 min" feels like progress. */}
                <p className="text-xs" style={{ color: GOLD_RGBA(0.75) }}>
                  {`${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`} · bas 2 minute — Trikaal jaldbaazi nahi karte 🙂
                </p>
                <p className="text-xs mt-1" style={{ color: '#64748b' }}>
                  Page band mat kijiye. Aapki reading isi screen par khulegi.
                </p>
              </div>
            )}

            {apiError && (
              <div className="px-4 py-3 rounded-lg text-sm text-red-300" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                {apiError}
                {/* ⭐ 20 September 2026 — PAISE KE BAAD WALI GALTI PAR PAYMENT ID.
                    Pehle grahak ke ₹51 ja chuke hote the aur screen par sirf
                    "Network error" likha hota tha — na koi number, na koi
                    raasta. Ab payment ka id saaf dikhta hai, is baat ke saath
                    ki paisa MIL GAYA hai aur reading dobara banegi. */}
                {paidRef && (
                  <div className="mt-3 pt-3" style={{ borderTop: '1px solid rgba(239,68,68,0.25)' }}>
                    <p className="text-amber-200 text-xs leading-relaxed mb-2">
                      Aapka payment HO CHUKA hai — paisa surakshit hai. Reading
                      banane mein dikkat aayi. Ye number sambhal kar rakhiye —
                      isse aapki reading dobara banayi ja sakti hai:
                    </p>
                    <p className="font-mono text-amber-300 text-sm break-all select-all"
                       style={{ background: 'rgba(0,0,0,0.3)', padding: '7px 10px', borderRadius: '6px' }}>
                      {paidRef}
                    </p>
                  </div>
                )}
              </div>
            )}

            <button type="submit" disabled={isLoading}
              aria-label={inPlayApp && predictionTier === 'paid' ? 'Pay 51 rupees with Google Play for Deep Reading' : inPlayApp && predictionTier === 'voice' ? 'Pay 11 rupees with Google Play for Voice Reading' : predictionTier === 'paid' ? 'Pay 51 rupees with Razorpay for Deep Reading' : predictionTier === 'voice' ? 'Pay 11 rupees with Razorpay for Voice Reading' : 'Get free Vedic prediction'}
              className="w-full py-4 rounded-xl text-sm font-bold transition-all duration-300"
              style={{
                background: isLoading ? GOLD_RGBA(0.3) : predictionTier === 'voice' ? 'linear-gradient(135deg,#7c3aed,#a78bfa)' : predictionTier === 'paid' ? `linear-gradient(135deg,${GOLD} 0%,#F5D76E 50%,${GOLD} 100%)` : `linear-gradient(135deg,rgba(212,175,55,0.8) 0%,${GOLD} 100%)`,
                color: isLoading ? 'rgba(255,255,255,0.5)' : predictionTier === 'voice' ? '#fff' : '#080B12',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                fontSize: '15px',
                boxShadow: isLoading ? 'none' : predictionTier === 'paid' ? `0 0 30px rgba(212,175,55,0.4)` : 'none',
              }}>
              {getSubmitLabel()}
            </button>

            {!isLoading && (
              <div style={{ textAlign: 'center' }}>
                {predictionTier === 'free'  && <p className="text-xs text-slate-600">🔒 Free forever · No card needed · No signup · Instant results</p>}
                {/* v10.7 — Play Store app lines. On the website inPlayApp is
                    false and the two original lines below render unchanged. */}
                {inPlayApp && predictionTier === 'paid'  && <p className="text-xs text-slate-600">🔒 ₹51 one-time · Same depth as ₹500+ readings elsewhere · Secured by <span style={{color: '#34A853', fontWeight: 700}}>Google Play</span> · Instant access</p>}
                {inPlayApp && predictionTier === 'voice' && <p className="text-xs text-slate-600">🎙️ ₹11 one-time · Speak your question, hear the answer · Secured by <span style={{color: '#34A853', fontWeight: 700}}>Google Play</span></p>}
                {!inPlayApp && predictionTier === 'paid'  && (isIndia === false
                  ? <p className="text-xs text-slate-600">🔒 $7 one-time · Same depth as $60+ readings elsewhere · Secured by <span style={{color: '#0070BA', fontWeight: 700}}>PayPal</span> · Instant access</p>
                  : <p className="text-xs text-slate-600">🔒 ₹51 one-time · Same depth as ₹500+ readings elsewhere · Secured by <span style={{color: RAZORPAY_BLUE, fontWeight: 700}}>Razorpay</span> · Instant access</p>)}
                {!inPlayApp && predictionTier === 'voice' && (isIndia === false
                  ? <p className="text-xs text-slate-600">🎙️ $1 one-time · Speak your question, hear the answer · Secured by <span style={{color: '#0070BA', fontWeight: 700}}>PayPal</span></p>
                  : <p className="text-xs text-slate-600">🎙️ ₹11 one-time · Speak your question, hear the answer · Secured by <span style={{color: RAZORPAY_BLUE, fontWeight: 700}}>Razorpay</span></p>)}
              </div>
            )}

            <p className="text-center text-xs text-slate-600">🔒 Your data is private and secure. Never shared. PCI-DSS compliant payments.</p>
          </form>
        </div>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <p style={{ color: '#334155', fontSize: '11px', lineHeight: 1.7, maxWidth: '480px', margin: '0 auto 12px' }}>
            Powered by <strong style={{ color: '#475569' }}>Swiss Ephemeris</strong> — the same engine used by professional astrologers worldwide.
            Validated against <strong style={{ color: '#475569' }}>BPHS</strong>, <strong style={{ color: '#475569' }}>Bhrigu Sutram</strong> and <strong style={{ color: '#475569' }}>Shadbala</strong>.
            Payments secured by {inPlayApp
              ? <strong style={{ color: '#34A853' }}>Google Play</strong>
              : <strong style={{ color: RAZORPAY_BLUE }}>Razorpay</strong>}.
          </p>
          {/* v11.0 — Maa Shakti ko Arzi: ab Razorpay dakshina (sirf homepage, Play app mein nahi) */}
          {!inPlayApp && <MaaArziPay />}
          <p style={{ color: '#1e293b', fontSize: '10px', margin: 0 }}>By Rohiit Gupta, Chief Vedic Architect · trikalvaani.com · 🔱 Mahakaal Ka Ashirwad</p>
        </div>
      </div>
    </section>
  )
}
// END — components/landing/BirthForm.tsx v11.2
