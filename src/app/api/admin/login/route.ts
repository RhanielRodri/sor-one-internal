import { NextResponse } from "next/server";
import {
  ADMIN_NO_STORE_HEADERS,
  isSameOriginRequest,
} from "@/lib/auth/admin-request";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_DURATION_SECONDS,
} from "@/lib/auth/session";
import { passwordsMatch } from "@/lib/auth/password";
import {
  checkRateLimit,
  readJsonBody,
} from "@/lib/diagnostic/request-security";

type LoginRequest = {
  password?: unknown;
};

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "Origem não autorizada." },
      { status: 403, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  const rateLimit = checkRateLimit(request, "admin-login", 5, 15 * 60_000);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Muitas tentativas de login. Aguarde alguns minutos." },
      {
        status: 429,
        headers: {
          ...ADMIN_NO_STORE_HEADERS,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      },
    );
  }

  const parsed = await readJsonBody(request, 2048);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.error },
      { status: parsed.status, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  const body =
    parsed.data && typeof parsed.data === "object"
      ? (parsed.data as LoginRequest)
      : {};
  const password = typeof body.password === "string" ? body.password : "";
  const adminPassword =
    process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;

  if (!adminPassword || !sessionSecret) {
    return NextResponse.json(
      { error: "Acesso administrativo não configurado." },
      { status: 500, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  if (!passwordsMatch(password, adminPassword)) {
    return NextResponse.json(
      { error: "Senha inválida." },
      { status: 401, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  const token = await createSessionToken(sessionSecret);
  const response = NextResponse.json(
    { success: true },
    { headers: ADMIN_NO_STORE_HEADERS },
  );

  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });

  return response;
}
