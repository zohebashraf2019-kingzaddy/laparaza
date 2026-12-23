import { NextResponse } from "next/server";
import { rules, validate, type Kind } from "@/lib/inquiry";

/* Best-effort limit per server instance. For heavy abuse, add Vercel Firewall rules. */
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60_000;
const LIMIT = 5;
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const reply = (status: number, code: string, extra = {}) => NextResponse.json({ code, ...extra }, { status });

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return reply(413, "failed");
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return reply(400, "failed"); }
  if (!body || typeof body !== "object") return reply(400, "failed");

  const kind = body.kind as Kind;
  if (kind !== "contact" && kind !== "catering") return reply(400, "failed");

  const data: Record<string, string> = {};
  for (const key of Object.keys(rules[kind])) data[key] = typeof body[key] === "string" ? (body[key] as string).trim() : "";

  const errors = validate(kind, data);
  if (Object.keys(errors).length) return reply(422, "invalid", { errors });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return reply(429, "rate");

  // Hidden field that only bots fill in.
  if (body.website) return reply(200, "ok");

  const { RESEND_API_KEY, INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !INQUIRY_TO_EMAIL || !INQUIRY_FROM_EMAIL) return reply(503, "notConfigured");

  const lang = body.locale === "es" ? "Spanish" : "English";
  const text = [`Language: ${lang}`, ...Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");
  const subject = kind === "catering"
    ? `Event request: ${oneLine(data.eventType)}, ${data.eventDate}, ${data.guests} guests`
    : `Website message from ${oneLine(data.name)}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: INQUIRY_FROM_EMAIL, to: INQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: data.email, subject, text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) { console.error("Email provider answered", res.status); return reply(502, "failed"); }
  } catch (e) {
    console.error("Email could not be sent", e);
    return reply(502, "failed");
  }
  return reply(200, "ok");
}
