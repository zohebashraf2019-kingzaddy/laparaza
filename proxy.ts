import { NextResponse, type NextRequest } from "next/server";

/** Addresses from the old website, so saved links and Google results keep working. */
const old: Record<string, string> = { "/signature-drinks": "/drinks", "/order-now": "/order" };

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (/^\/(en|es)(\/|$)/.test(pathname)) return NextResponse.next();
  const saved = req.cookies.get("lang")?.value;
  const locale = saved === "en" || saved === "es" ? saved
    : /^es\b/i.test(req.headers.get("accept-language") ?? "") ? "es" : "en";
  const url = req.nextUrl.clone();
  const clean = pathname.replace(/\/$/, "");
  url.pathname = `/${locale}${old[clean] ?? clean}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
