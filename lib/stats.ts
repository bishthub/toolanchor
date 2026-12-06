/**
 * Visitor analytics: Umami on Hermit (stats.oneobit.com), self-hosted, no cookies.
 * The browser never talks to stats.oneobit.com: it loads the tracker from /ux/u.js and posts to /ux/api/send on
 * this domain, and the server forwards (app/ux routes call the two functions below), so ad-blockers that list
 * analytics hosts do not drop visits. The same pair runs in articles-max (packages/core/src/stats.ts), oneobit.com
 * and introwire.com; a change to one belongs in all.
 * The website id is public by design (it is in every page's HTML); it only names which site an event belongs to.
 */
export const STATS_HOST = "https://stats.oneobit.com";

/** Only this hostname counts, so the staging host and local runs stay out. */
export const STATS_DOMAIN = "toolanchor.com";
export const STATS_WEBSITE_ID = "9ebcb82f-a611-4ac0-bcb1-af2d301e750b";

/** The tracker tag's attributes: `<script defer {...TRACKER_ATTRS} />`. */
export const TRACKER_ATTRS = {
  src: "/ux/u.js",
  "data-website-id": STATS_WEBSITE_ID,
  "data-domains": STATS_DOMAIN,
} as const;

/** The visitor's address as Cloudflare and Hermit's proxy report it. */
function visitorIp(h: Headers): string {
  return (h.get("cf-connecting-ip") ?? h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "unknown")
    .trim()
    .slice(0, 64);
}

/** Per-visitor answers: never kept by the edge cache or the browser. */
const NO_STORE = { "cache-control": "no-store, private" } as const;

/** The tracker script, shared by every request in this process for an hour (it is the same file for everyone). */
let script: { body: string; at: number } | null = null;

/**
 * GET /ux/u.js: the Umami tracker, served from this domain. It posts to the folder it was loaded from, so
 * /ux/u.js sends to /ux/api/send. If Umami is down the page gets an empty script, never a console error.
 */
export async function statsScript(): Promise<Response> {
  if (!script || Date.now() - script.at > 3600e3) {
    const body = await fetch(`${STATS_HOST}/script.js`, { signal: AbortSignal.timeout(5_000) })
      .then((r) => (r.ok ? r.text() : ""))
      .catch(() => "");
    if (body) script = { body, at: Date.now() };
    else if (!script) {
      return new Response("", { headers: { "content-type": "application/javascript; charset=utf-8", ...NO_STORE } });
    }
  }
  return new Response(script.body, {
    headers: { "content-type": "application/javascript; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}

/** The tracker's envelope, or null. */
function parseBody(v: unknown): { type: "event" | "identify"; payload: Record<string, unknown> } | null {
  if (typeof v !== "object" || v === null) return null;
  const type: unknown = Reflect.get(v, "type");
  const payload: unknown = Reflect.get(v, "payload");
  if (type !== "event" && type !== "identify") return null;
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) return null;
  return { type, payload: Object.fromEntries(Object.entries(payload)) };
}

/**
 * POST /ux/api/send: forwards the tracker's events to Umami. The request to stats.oneobit.com leaves from a Hermit
 * node, so Umami would read the node's address as the visitor's: the visitor's own address and browser go in the
 * payload instead (Umami's `ip` and `userAgent` fields), and Umami derives the country from them. Umami keeps no
 * IP address; it uses it for the country and a salted session hash.
 */
export async function statsSend(req: Request): Promise<Response> {
  const text = await req.text();
  if (text.length > 16_000) return new Response(null, { status: 413, headers: NO_STORE });
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400, headers: NO_STORE });
  }
  const parsed = parseBody(json);
  if (!parsed) return new Response(null, { status: 400, headers: NO_STORE });

  const ua = req.headers.get("user-agent") ?? "";
  const body = { type: parsed.type, payload: { ...parsed.payload, ip: visitorIp(req.headers), userAgent: ua } };
  const cache = req.headers.get("x-umami-cache");
  try {
    const res = await fetch(`${STATS_HOST}/api/send`, {
      method: "POST",
      headers: { "content-type": "application/json", "user-agent": ua, ...(cache ? { "x-umami-cache": cache } : {}) },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });
    return new Response(await res.text(), {
      status: res.status,
      headers: { "content-type": "application/json; charset=utf-8", ...NO_STORE },
    });
  } catch {
    return new Response(null, { status: 204, headers: NO_STORE });
  }
}
