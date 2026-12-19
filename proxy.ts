import { NextResponse, type NextRequest } from "next/server";

// Guards /bhavna (served from the separate bhavna Vercel project, see next.config.ts).
// The first device that opens it claims it; every other device gets a private page.
// Every open, and the answer buttons, are logged to Redis:
//   bhavna:device  the claimed device id (delete it to let a new device claim the page)
//   bhavna:visits  one JSON entry per open: time, IP, city, region, country, browser, allowed
//   bhavna:events  one JSON entry per tap on Accepted, Need time, the song or WhatsApp
// Needs Upstash Redis connected to this Vercel project. Without it the page is served unguarded.

const COOKIE = "bh_id";
const kvUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const kvToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const EVENTS = new Set(["accepted", "need-time", "song", "whatsapp"]);

async function redis(cmds: (string | number)[][]) {
  const r = await fetch(`${kvUrl}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${kvToken}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()) as { result?: unknown; error?: string }[];
}

function visitor(req: NextRequest, id: string) {
  const h = req.headers;
  const dec = (v: string | null) => {
    try {
      return v ? decodeURIComponent(v) : "";
    } catch {
      return v ?? "";
    }
  };
  return {
    at: new Date().toISOString(),
    ip: (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "",
    city: dec(h.get("x-vercel-ip-city")),
    region: h.get("x-vercel-ip-country-region") ?? "",
    country: h.get("x-vercel-ip-country") ?? "",
    browser: (h.get("user-agent") ?? "").slice(0, 200),
    device: id.slice(0, 8),
  };
}

const privatePage = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Private</title>
<style>body{margin:0;min-height:100svh;display:grid;place-items:center;background:#ffe1ea;color:#4a1030;font:18px/1.5 system-ui,sans-serif;text-align:center;padding:24px}h1{font-size:30px;margin:0 0 8px;color:#d6185f}</style></head>
<body><div><h1>This page is private.</h1><p>It was made for one person only.</p></div></body></html>`;

export async function proxy(req: NextRequest) {
  if (!kvUrl || !kvToken) return NextResponse.next();

  const path = req.nextUrl.pathname.replace(/\/$/, "");
  const known = req.cookies.get(COOKIE)?.value;
  const id = known && /^[a-f0-9-]{36}$/.test(known) ? known : crypto.randomUUID();
  const withCookie = (res: NextResponse) => {
    if (id !== known) {
      res.cookies.set(COOKIE, id, { httpOnly: true, secure: true, sameSite: "lax", path: "/bhavna", maxAge: 60 * 60 * 24 * 365 });
    }
    return res;
  };

  try {
    const [, owner] = await redis([
      ["SET", "bhavna:device", id, "NX"],
      ["GET", "bhavna:device"],
    ]);
    const allowed = owner.result === id;

    if (path === "/bhavna/__t") {
      const e = await req.text().then((t) => (JSON.parse(t) as { e?: string }).e).catch(() => undefined);
      if (allowed && e && EVENTS.has(e)) {
        await redis([["LPUSH", "bhavna:events", JSON.stringify({ event: e, ...visitor(req, id) })]]);
      }
      return withCookie(new NextResponse(null, { status: 204 }));
    }

    if (path === "/bhavna") {
      await redis([["LPUSH", "bhavna:visits", JSON.stringify({ ...visitor(req, id), allowed })]]);
    }

    if (!allowed) {
      return withCookie(
        path === "/bhavna"
          ? new NextResponse(privatePage, { status: 403, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } })
          : new NextResponse(null, { status: 403 }),
      );
    }
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "private, no-store");
    return withCookie(res);
  } catch (err) {
    console.error("bhavna guard", err);
    return NextResponse.next();
  }
}

export const config = { matcher: ["/bhavna", "/bhavna/:path*"] };
