import { Container } from "@/components/public/container";

const steps = [
  {
    number: "01",
    title: "Diagnóstico rápido",
    text: "Você responde em 2 minutos como atende hoje e identificamos o gargalo prioritário.",
  },
  {
    number: "02",
    title: "Escopo fechado",
    text: "Enviamos proposta clara com módulos, prazo e investimento definidos antes de começar.",
  },
  {
    number: "03",
    title: "Implantação validada",
    text: "Configuramos com os dados do seu negócio e testamos tudo com você antes de abrir.",
  },
  {
    number: "04",
    title: "Operação no ar",
    text: "Publicamos no seu domínio com orientação prática e liberdade para evoluir por etapas.",
  },
];

export function Methodology() {
  return (
    <section
      id="metodologia"
      className="scroll-mt-24 border-b border-[var(--border-soft)] bg-[var(--bg-soft)] py-16 sm:py-20"
    >
      <Container className="max-w-[80rem]">
        <div className="max-w-2xl">
          <p className="reveal m-0 text-xs font-bold uppercase tracking-[0.2em] text-[var(--sor-champagne)]">
            Como funciona
          </p>
          <h2 className="reveal mt-3 text-balance text-3xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
            Quatro etapas, do diagnóstico ao ar.
          </h2>
        </div>

        <ol
          data-reveal-group
          className="m-0 mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step) => (
            <li
              key={step.number}
              className="reveal rounded-2xl border border-[var(--border-soft)] bg-[var(--card-deep)] p-6"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--champagne-border)] bg-[var(--champagne-dim)] font-mono text-xs font-bold text-[var(--sor-champagne)]">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-extrabold tracking-[-0.02em] text-[var(--text)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted-2)]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
