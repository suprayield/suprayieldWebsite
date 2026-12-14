import { NextResponse } from "next/server";

/**
 * Looks up a just-booked Calendly event so the success screen can show the
 * confirmed date/time. Server-side only: CALENDLY_API_TOKEN never reaches the browser.
 * Only Calendly scheduled_event URIs are accepted (no open proxy / SSRF).
 * If the token is not configured this returns 501 and the UI simply omits details.
 */
const URI_RE = /^https:\/\/api\.calendly\.com\/scheduled_events\/[A-Za-z0-9_-]+$/;

export async function GET(req: Request) {
  const token = process.env.CALENDLY_API_TOKEN;
  if (!token) return NextResponse.json({ error: "not_configured" }, { status: 501 });

  const uri = new URL(req.url).searchParams.get("uri") ?? "";
  if (!URI_RE.test(uri)) return NextResponse.json({ error: "invalid_uri" }, { status: 400 });

  try {
    const res = await fetch(uri, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return NextResponse.json({ error: "lookup_failed" }, { status: 502 });
    const { resource } = await res.json();
    if (resource?.status !== "active") return NextResponse.json({ error: "not_active" }, { status: 409 });

    const start = new Date(resource.start_time).getTime();
    const end = new Date(resource.end_time).getTime();
    return NextResponse.json({
      start: resource.start_time,
      end: resource.end_time,
      minutes: Math.round((end - start) / 60000),
    });
  } catch {
    return NextResponse.json({ error: "lookup_failed" }, { status: 502 });
  }
}
