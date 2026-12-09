/**
 * ============================================================================
 * FILE   : worker.ts  (repo root)
 * VERSION: v1.2
 * DATE   : 9 Dec 2026
 * OWNER  : Rohiit Gupta, Chief Vedic Architect
 *
 * v1.2 (9 Dec 2026, Rohiit approved): WEEKLY R2 CACHE CLEANUP (Sunday 03:45 IST).
 *   Every deploy writes a new folder incremental-cache/<buildId>/ in R2 and old
 *   folders are never read again (~4 GB of old data by 8 Dec). The cleanup deletes
 *   ONLY old build folders. Safety: it always keeps the 2 most recently written
 *   folders (the live build + one before it) and any folder written in the last
 *   7 days. Nothing outside "incremental-cache/" is touched. No URL/SEO change.
 *
 * v1.1 (24 Nov 2026): VM HOST REWRITE. Cloudflare blocks fetch() to a bare IP
 *   (error 1003). 18 files + some secrets call the VM as 34.47.182.227. Instead
 *   of editing them all, every outgoing fetch to that IP is sent to
 *   mcp.trikalvaani.com (A record -> same VM, same port/path/protocol).
 *   Tested 24 Nov 2026: http://mcp.trikalvaani.com:8001/health -> 200 from a Worker.
 *   NOTE for domain switch: the "mcp" DNS record must stay DNS-only (grey cloud).
 *
 * WHAT: Cloudflare Worker entry for trikalvaani.com (OpenNext).
 *   - fetch  : the normal Next.js site, unchanged (.open-next/worker.js).
 *   - scheduled : the 3 crons that vercel.json ran on Vercel. Each cron calls its
 *     own /api/cron/* route through the self-reference binding with
 *     "Authorization: Bearer CRON_SECRET" (secret never leaves Cloudflare).
 *
 * SAFETY SWITCH (Rohiit approved 24 Nov 2026):
 *   Crons do NOTHING unless the secret CRON_ENABLED = "1". It is set only on the
 *   domain-switch day, when Vercel crons stop — so paid-recovery never runs
 *   twice (Vercel + Cloudflare) at the same time.
 *
 * Schedules live in wrangler.jsonc "triggers.crons" (UTC, same as vercel.json).
 * ============================================================================
 */
// @ts-ignore — generated at build time by `opennextjs-cloudflare build`
import { default as handler } from "./.open-next/worker.js";

// ── v1.1 VM host rewrite ─────────────────────────────────────────────────────
const VM_IP = "34.47.182.227";
const VM_HOST = "mcp.trikalvaani.com";
const nativeFetch = globalThis.fetch.bind(globalThis);
function rewriteVm(u: string): string {
  try {
    const url = new URL(u);
    if (url.hostname === VM_IP) { url.hostname = VM_HOST; return url.toString(); }
  } catch { /* relative or invalid URL — leave as is */ }
  return u;
}
globalThis.fetch = ((input: any, init?: any) => {
  if (typeof input === "string") return nativeFetch(rewriteVm(input), init);
  if (input instanceof URL) return nativeFetch(rewriteVm(input.toString()), init);
  if (input instanceof Request) {
    const nu = rewriteVm(input.url);
    return nativeFetch(nu === input.url ? input : new Request(nu, input), init);
  }
  return nativeFetch(input, init);
}) as typeof fetch;

// ── v1.2 weekly R2 cache cleanup ─────────────────────────────────────────────
const CLEANUP_CRON = "15 22 * * 6"; // Saturday 22:15 UTC = Sunday 03:45 IST
const CACHE_PREFIX = "incremental-cache/";
const KEEP_NEWEST = 2;
const KEEP_DAYS = 7;

async function cleanupOldCache(bucket: any) {
  // 1. List every object and group by build folder.
  const folders = new Map<string, { keys: string[]; newest: number; bytes: number }>();
  let cursor: string | undefined;
  do {
    const page = await bucket.list({ prefix: CACHE_PREFIX, cursor, limit: 1000 });
    for (const o of page.objects) {
      const id = o.key.slice(CACHE_PREFIX.length).split("/")[0];
      if (!id) continue;
      const f = folders.get(id) ?? { keys: [], newest: 0, bytes: 0 };
      f.keys.push(o.key);
      f.bytes += o.size;
      f.newest = Math.max(f.newest, new Date(o.uploaded).getTime());
      folders.set(id, f);
    }
    cursor = page.truncated ? page.cursor : undefined;
  } while (cursor);

  // 2. Keep the newest folders + anything written recently; the rest is old.
  const sorted = [...folders.entries()].sort((a, b) => b[1].newest - a[1].newest);
  const cutoff = Date.now() - KEEP_DAYS * 86400000;
  const kept = sorted.slice(0, KEEP_NEWEST).map(([id]) => id);
  const old = sorted.slice(KEEP_NEWEST).filter(([, f]) => f.newest < cutoff);

  // 3. Delete old folders, 1000 keys per call.
  let files = 0, bytes = 0;
  for (const [, f] of old) {
    for (let i = 0; i < f.keys.length; i += 1000) await bucket.delete(f.keys.slice(i, i + 1000));
    files += f.keys.length;
    bytes += f.bytes;
  }
  console.log(`[cache-cleanup] folders:${folders.size} kept:${kept.join(",")} deleted_folders:${old.length} files:${files} MB:${Math.round(bytes / 1e6)}`);
}

// cron expression (UTC) -> route
const CRON_ROUTES: Record<string, string> = {
  "30 20 * * *": "/api/cron/panchang-generate", // daily 02:00 IST
  "0 1 * * 1": "/api/cron/festival-generate",   // Monday 06:30 IST
  "*/5 * * * *": "/api/cron/paid-recovery",     // every 5 min
};

export default {
  fetch: handler.fetch,

  async scheduled(event: any, env: any, ctx: any) {
    if (event.cron === CLEANUP_CRON) {
      ctx.waitUntil(
        cleanupOldCache(env.NEXT_INC_CACHE_R2_BUCKET).catch((e: unknown) =>
          console.log(`[cache-cleanup] failed: ${String(e)}`),
        ),
      );
      return;
    }
    const path = CRON_ROUTES[event.cron];
    if (!path) {
      console.log(`[cron] no route for "${event.cron}"`);
      return;
    }
    if (env.CRON_ENABLED !== "1") {
      console.log(`[cron] skip ${path} — CRON_ENABLED not set (Vercel still live)`);
      return;
    }
    const req = new Request(`https://trikalvaani.com${path}`, {
      method: "GET",
      headers: { authorization: `Bearer ${env.CRON_SECRET}`, "user-agent": "trikalvaani-cf-cron" },
    });
    ctx.waitUntil(
      env.WORKER_SELF_REFERENCE.fetch(req).then(
        (r: Response) => console.log(`[cron] ${path} -> ${r.status}`),
        (e: unknown) => console.log(`[cron] ${path} failed: ${String(e)}`),
      ),
    );
  },
};

// Durable Object classes used by OpenNext must be re-exported from the entry.
// @ts-ignore
export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";
