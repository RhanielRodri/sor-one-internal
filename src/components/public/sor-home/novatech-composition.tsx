import { BrowserFrame } from "@/components/public/browser-frame";

const novatechJourney = [
  { stage: "Entrada", detail: "Cliente descreve o defeito do aparelho no chat web" },
  { stage: "Triagem com IA", detail: "Perguntas rápidas coletam modelo, sintoma e urgência" },
  { stage: "Registro", detail: "Solicitação gravada com protocolo e regras determinísticas" },
  { stage: "Controle humano", detail: "Orçamento final e casos ambíguos passam para a equipe" },
  { stage: "Acompanhamento", detail: "Status organizado do recebimento até a entrega" },
];

export function NovatechComposition() {
  return (
    <BrowserFrame label="NovaTech Assistência — atendimento inteligente e triagem">
      <div className="grid grid-cols-1 gap-2 p-4 sm:p-5">
        {novatechJourney.map((step, index) => (
          <div key={step.stage} className="relative">
            {index > 0 ? (
              <span
                aria-hidden="true"
                className="absolute -top-2 left-[15px] h-2 w-px bg-[rgba(217,186,123,0.3)]"
              />
            ) : null}
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border-soft)] bg-[rgba(30,39,55,0.92)] px-3.5 py-2.5">
              <span
                aria-hidden="true"
                className="grid h-2 w-2 shrink-0 place-items-center rounded-full bg-[var(--sor-champagne)]"
                style={{ marginLeft: 11, marginRight: 3 }}
              />
              <div className="min-w-0">
                <p className="m-0 text-[12px] font-bold text-[var(--text)]">{step.stage}</p>
                <p className="m-0 truncate text-[11px] text-[var(--sor-text-soft)]">
                  {step.detail}
                </p>
              </div>
              {index === 3 ? (
                <span className="ml-auto shrink-0 rounded-full border border-[rgba(20,184,166,0.35)] bg-[rgba(20,184,166,0.1)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[var(--sor-petrol)]">
                  Handoff humano
                </span>
              ) : null}
            </div>
          </div>
        ))}
        <p className="m-0 mt-1 text-center text-[10px] text-[var(--text-soft-2)]">
          Fluxo real em operação na demonstração pública
        </p>
      </div>
    </BrowserFrame>
  );
}
