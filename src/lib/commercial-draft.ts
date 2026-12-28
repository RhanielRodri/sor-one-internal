import { SOLUTION_MODULES, SOLUTION_NAMES } from "@/lib/diagnostic/options";
import type { Lead, LeadHistory, LeadStatus } from "@/lib/lead-types";

const DAY = 86_400_000;

export function buildCommercialDraft(
  lead: Lead,
  status: LeadStatus,
  history: LeadHistory[],
) {
  if (!["diagnostico_solicitado", "em_analise", "contato_iniciado", "proposta_enviada", "sem_retorno"].includes(status)) {
    return null;
  }
  if (!lead.consentimento_em || !Number.isFinite(Date.parse(lead.consentimento_em))) {
    return { note: "Sem autorização de contato registrada para este diagnóstico." };
  }

  const solution = (Object.keys(SOLUTION_NAMES) as Array<keyof typeof SOLUTION_NAMES>)
    .find((key) => SOLUTION_NAMES[key] === lead.solucao_recomendada);
  const firstName = lead.nome.trim().split(/\s+/)[0];
  const hello = firstName ? "Olá, " + firstName + "!" : "Olá!";

  if (status === "diagnostico_solicitado" || status === "em_analise") {
    const context = solution
      ? "A recomendação inicial é trabalhar com " + SOLUTION_NAMES[solution].toLowerCase() + ". Podemos confirmar o escopo juntos?"
      : "Seu diagnóstico ainda está aberto. Quer ajuda para terminar as respostas?";
    return { title: "Primeiro contato", text: hello + " Aqui é da SOR ONE. Recebemos seu diagnóstico. " + context };
  }

  if (status === "contato_iniciado") {
    if (!solution) return { note: "Conclua o diagnóstico antes de preparar uma proposta." };
    const recorded = new Set(lead.modulos_recomendados ?? []);
    const modules = (SOLUTION_MODULES[solution] as readonly string[]).filter((module) => recorded.has(module));
    if (!modules.length) return { note: "Confirme os módulos do diagnóstico antes de preparar a proposta." };
    return {
      title: "Rascunho de proposta",
      text: [
        hello + " Segue a proposta inicial da SOR ONE" + (lead.empresa?.trim() ? " para " + lead.empresa.trim() : "") + ".",
        lead.resultado_desejado ? "Objetivo informado: " + lead.resultado_desejado + "." : "",
        "Implantação sugerida: " + SOLUTION_NAMES[solution] + ".",
        "Módulos sugeridos:\n" + modules.map((module) => "• " + module).join("\n"),
        "Investimento, prazo e integrações serão confirmados após a revisão do escopo.",
        "Podemos validar juntos o que precisa entrar na implantação?",
      ].filter(Boolean).join("\n\n"),
    };
  }

  const stageRecordedAt = history.reduce((latest, item) => {
    if (String(item.lead_id) !== String(lead.id) || item.novo_status !== status) return latest;
    const date = Date.parse(item.criado_em);
    return Number.isFinite(date) ? Math.max(latest, date) : latest;
  }, -Infinity);
  const dueAt = Number.isFinite(stageRecordedAt)
    ? stageRecordedAt + (status === "proposta_enviada" ? 5 : 10) * DAY
    : undefined;

  return {
    title: "Rascunho de retorno",
    text: hello + (status === "proposta_enviada"
      ? " Aqui é da SOR ONE. Você conseguiu revisar a proposta? Se algum ponto do escopo ou do investimento ficou em aberto, posso esclarecer ou ajustar com você."
      : " Aqui é da SOR ONE. Vou deixar o diagnóstico em aberto por aqui. Se quiser retomar a conversa sobre a sua operação, é só me chamar."),
    dueAt,
  };
}
