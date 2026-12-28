import { NextResponse } from "next/server";
import {
  ADMIN_NO_STORE_HEADERS,
  isSameOriginRequest,
} from "@/lib/auth/admin-request";
import { SESSION_COOKIE_NAME } from "@/lib/auth/session";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "Origem não autorizada." },
      { status: 403, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  const response = NextResponse.json(
    { success: true },
    { headers: ADMIN_NO_STORE_HEADERS },
  );

  response.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return response;
}
