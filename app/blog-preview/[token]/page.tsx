// ════════════════════════════════════════════════════════════════════════════
// 🔱 TRIKAAL VAANI — CEO PROTECTION HEADER
// File:    app/blog-preview/[token]/page.tsx
// Version: v1.0 (12 Dec 2026) — NEW. Approved by Rohiit 12 Dec 2026 (fresh start).
// Owner:   Rohiit Gupta, Chief Vedic Architect
//
// WHY: from app/blog/[slug]/page.tsx v4.4 an unapproved post (noindex = true)
// answers 404 to everyone. Rohiit still has to READ a draft before he says OK.
// This route shows that draft at /blog-preview/<preview_token>, where
// preview_token is the per-post random uuid in public.blog_posts.preview_token
// (added 12 Dec 2026). The Daily Blog Fix email links here.
//
// SAFETY: always robots noindex,nofollow; always dynamic (never cached);
// an unknown token = 404. The token is random per post, so a draft cannot be
// found by guessing a slug. Approved posts are simply redirected to /blog/<slug>.
// ════════════════════════════════════════════════════════════════════════════

import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import BlogArticlePage from '@/app/blog/[slug]/page';

export const dynamic = 'force-dynamic';

type Params = { params: Promise<{ token: string }> };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function postForToken(token: string): Promise<{ slug: string; noindex: boolean } | null> {
  if (!UUID_RE.test(token)) return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  try {
    const { data, error } = await createClient(url, key, { auth: { persistSession: false } })
      .from('blog_posts')
      .select('slug,noindex')
      .eq('preview_token', token)
      .eq('is_published', true)
      .limit(1);
    if (error || !data || data.length === 0) return null;
    const row = data[0] as { slug: string; noindex: boolean | null };
    return { slug: row.slug, noindex: row.noindex === true };
  } catch {
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: 'Draft preview | Trikaal Vaani' },
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

export default async function BlogPreviewPage(props: Params) {
  const { token } = await props.params;
  const hit = await postForToken(token);
  if (!hit) notFound();
  if (!hit.noindex) redirect(`/blog/${hit.slug}`); // already approved → the public page
  return (
    <>
      <div className="fixed inset-x-0 top-16 z-40 bg-amber-600 py-1 text-center text-sm font-semibold text-slate-900">
        DRAFT PREVIEW — Google ko nahi dikhta. Rohiit ji ke OK ke baad hi public hoga.
      </div>
      {await BlogArticlePage({ params: Promise.resolve({ slug: hit.slug }), preview: true })}
    </>
  );
}

// END — app/blog-preview/[token]/page.tsx v1.0 | Trikaal Vaani | Rohiit Gupta
