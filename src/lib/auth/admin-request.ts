import "server-only";
import type { NextRequest } from "next/server";
import {
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/auth/session";
import { siteUrl } from "@/lib/constants";

export const ADMIN_NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
} as const;

function getAllowedOrigins(request: Request) {
  const allowed = new Set<string>();

  try {
    const parsedUrl = new URL(request.url);
    allowed.add(parsedUrl.origin);

    const proto =
      request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
      parsedUrl.protocol.replace(":", "");
    const forwardedHost = request.headers
      .get("x-forwarded-host")
      ?.split(",")[0]
      ?.trim();
    const host = request.headers.get("host")?.trim();

    if (forwardedHost) allowed.add(`${proto}://${forwardedHost}`);
    if (host) allowed.add(`${proto}://${host}`);
  } catch {}

  try {
    allowed.add(new URL(siteUrl).origin);
  } catch {}

  return allowed;
}

export function isSameOriginRequest(request: Request) {
  const allowedOrigins = getAllowedOrigins(request);
  const origin = request.headers.get("origin");

  if (origin) {
    return allowedOrigins.has(origin);
  }

  const referer = request.headers.get("referer");
  if (!referer) {
    return true;
  }

  try {
    return allowedOrigins.has(new URL(referer).origin);
  } catch {
    return false;
  }
}

export async function isAdminRequest(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!token || !secret) {
    return false;
  }

  return verifySessionToken(token, secret);
}
