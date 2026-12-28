import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  ADMIN_NO_STORE_HEADERS,
  isAdminRequest,
  isSameOriginRequest,
} from "@/lib/auth/admin-request";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

const MAX_OBSERVACAO_LENGTH = 2000;

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json(
      { error: "Origem não autorizada." },
      { status: 403, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  if (!(await isAdminRequest(request))) {
    return NextResponse.json(
      { error: "Não autorizado." },
      { status: 401, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  let body: { observacoes?: unknown };
  try {
    body = (await request.json()) as { observacoes?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Dados inválidos." },
      { status: 400, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  const { id } = await context.params;
  const observacoes =
    typeof body.observacoes === "string" ? body.observacoes.trim() : "";

  if (observacoes.length > MAX_OBSERVACAO_LENGTH) {
    return NextResponse.json(
      { error: `Observação excede o limite de ${MAX_OBSERVACAO_LENGTH} caracteres.` },
      { status: 400, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  const supabase = getSupabaseAdminClient();
  const { error } = await supabase
    .from("leads")
    .update({ observacoes, atualizado_em: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    console.error("[CRM] Falha ao salvar observação", error.message);
    return NextResponse.json(
      { error: "Não foi possível salvar a observação." },
      { status: 500, headers: ADMIN_NO_STORE_HEADERS },
    );
  }

  return NextResponse.json({ ok: true }, { headers: ADMIN_NO_STORE_HEADERS });
}
