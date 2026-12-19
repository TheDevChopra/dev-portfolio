import { NextResponse, type NextRequest } from "next/server";
import { redis } from "@/lib/redis";

// Guards /bhavna (served from the separate bhavna Vercel project, see next.config.ts).
// The first device that opens it claims it; every other device gets a private page.
// Every open, and the answer buttons, are logged to Redis:
//   bhavna:device  the claimed device id (delete it to let a new device claim the page)
//   bhavna:visits  one JSON entry per open: time, IP, city, region, country, browser, allowed
//   bhavna:events  one JSON entry per tap on Accepted, Need time, the song or WhatsApp
// Needs Upstash Redis connected to this Vercel project. Without it the page is served unguarded.

const COOKIE = "bh_id";
const EVENTS = new Set(["accepted", "need-time", "song", "whatsapp"]);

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
  if (!redis) return NextResponse.next();

  const path = req.nextUrl.pathname.replace(/\/$/, "");
  const known = req.cookies.get(COOKIE)?.value;
  const id = known && /^[a-f0-9-]{36}$/.test(known) ? known : null;
  const blocked = () =>
    path === "/bhavna"
      ? new NextResponse(privatePage, { status: 403, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } })
      : new NextResponse(null, { status: 403 });

  // A cookie set on the forwarded page is dropped, so a new device first gets its id
  // on a redirect back to the same page. ?k=1 marks that hop, to stop a loop where cookies are off.
  if (!id) {
    if (path !== "/bhavna" || req.nextUrl.searchParams.has("k")) return blocked();
    const res = NextResponse.redirect(new URL("/bhavna?k=1", req.url), 307);
    res.cookies.set(COOKIE, crypto.randomUUID(), { httpOnly: true, secure: true, sameSite: "lax", path: "/bhavna", maxAge: 60 * 60 * 24 * 365 });
    res.headers.set("Cache-Control", "no-store");
    return res;
  }
  if (path === "/bhavna" && req.nextUrl.searchParams.has("k")) {
    return NextResponse.redirect(new URL("/bhavna", req.url), 307);
  }

  try {
    const [, owner] = await redis.pipeline().set("bhavna:device", id, { nx: true }).get<string>("bhavna:device").exec();
    const allowed = owner === id;

    if (path === "/bhavna/__t") {
      const e = await req.text().then((t) => (JSON.parse(t) as { e?: string }).e).catch(() => undefined);
      if (allowed && e && EVENTS.has(e)) {
        await redis.lpush("bhavna:events", { event: e, ...visitor(req, id) });
      }
      return new NextResponse(null, { status: 204 });
    }

    if (path === "/bhavna") {
      await redis.lpush("bhavna:visits", { ...visitor(req, id), allowed });
    }

    if (!allowed) {
      return blocked();
    }
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  } catch (err) {
    console.error("bhavna guard", err);
    return NextResponse.next();
  }
}

export const config = { matcher: ["/bhavna", "/bhavna/:path*"] };
