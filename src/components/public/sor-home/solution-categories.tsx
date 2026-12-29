import { Container } from "@/components/public/container";

const pillars = [
  {
    number: "01",
    title: "Sites e catálogos que convertem",
    summary:
      "Páginas rápidas para negócios locais e catálogos B2B que organizam pedidos e cotações sem conversa solta.",
    highlights: "Landing enxuta · Catálogo por SKU · Painel comercial",
  },
  {
    number: "02",
    title: "Agendamento sem WhatsApp manual",
    summary:
      "O cliente escolhe serviço, profissional e horário sozinho — enquanto a equipe acompanha tudo em um painel próprio.",
    highlights: "Agenda online · Gestão de horários · Autoatendimento",
  },
  {
    number: "03",
    title: "Atendimento com IA e triagem",
    summary:
      "Chat inteligente que entende o problema, coleta contexto sem inventar preço e encaminha o caso pronto para sua equipe.",
    highlights: "Triagem guiada · Regras de negócio · Controle humano",
  },
];

export function SolutionCategories() {
  return (
    <section
      id="solucoes"
      className="scroll-mt-24 border-b border-[var(--border-soft)] bg-[var(--bg-soft)] py-16 sm:py-20"
    >
      <Container className="max-w-[80rem]">
        <div className="max-w-2xl">
          <p className="reveal m-0 text-xs font-bold uppercase tracking-[0.2em] text-[var(--sor-champagne)]">
            O que implantamos
          </p>
          <h2 className="reveal mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
            Três frentes diretas para tirar a operação do improviso.
          </h2>
          <p className="reveal mt-4 text-base leading-relaxed text-[var(--sor-text-muted)]">
            Nada de pacote inchado: começamos pelo gargalo que mais trava seu
            atendimento hoje e evoluímos só quando o negócio pedir.
          </p>
        </div>

        <div
          data-reveal-group
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="reveal flex flex-col justify-between rounded-2xl border border-[var(--border-soft)] bg-[var(--card-deep)] p-7 transition-colors hover:border-[var(--champagne-border)]"
            >
              <div>
                <span className="font-mono text-xs font-bold tracking-[0.14em] text-[var(--sor-champagne)]">
                  {pillar.number}
                </span>
                <h3 className="mt-3 text-xl font-extrabold tracking-[-0.02em] text-[var(--text)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted-2)]">
                  {pillar.summary}
                </p>
              </div>
              <p className="m-0 mt-6 border-t border-[var(--border-soft)] pt-4 text-xs font-medium text-[var(--sor-text-soft)]">
                {pillar.highlights}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
