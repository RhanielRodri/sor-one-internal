import { Container } from "@/components/public/container";

const steps = [
  {
    number: "01",
    title: "Diagnóstico da operação",
    text: "Mapeamos como os clientes chegam hoje, onde ocorrem gargalos e qual entrega resolve o maior problema primeiro.",
    deliverable: "Recomendação inicial de módulos",
  },
  {
    number: "02",
    title: "Proposta com escopo fechado",
    text: "Formalizamos exatamente o que entra na primeira entrega, o prazo, o investimento e as integrações — sem surpresa no caminho.",
    deliverable: "Proposta clara e plano de entrega",
  },
  {
    number: "03",
    title: "Implantação e homologação",
    text: "Configuramos o sistema com os dados, serviços e regras do seu negócio e testamos ponta a ponta com você antes de abrir ao público.",
    deliverable: "Ambiente validado em cenários reais",
  },
  {
    number: "04",
    title: "Publicação e acompanhamento",
    text: "Colocamos no ar com orientação prática de uso para a equipe e caminho aberto para evoluções planejadas conforme o negócio cresce.",
    deliverable: "Operação rodando no domínio oficial",
  },
];

export function Methodology() {
  return (
    <section
      id="metodologia"
      className="scroll-mt-24 border-b border-[var(--border-soft)] bg-[var(--bg-soft)] py-20 sm:py-24"
    >
      <Container className="max-w-[80rem]">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="reveal m-0 text-xs font-bold uppercase tracking-[0.2em] text-[var(--sor-champagne)]">
              Como funciona
            </p>
            <h2 className="reveal mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
              Quatro etapas objetivas, do diagnóstico ao ar.
            </h2>
            <p className="reveal mt-5 max-w-md text-base leading-relaxed text-[var(--sor-text-muted)]">
              Sem reunião interminável e sem projeto eterno. Cada etapa tem um
              entregável visível — e nada é considerado pronto sem validação
              real.
            </p>
          </div>

          <ol data-reveal-group className="relative m-0 grid list-none gap-0 p-0">
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-[19px] top-6 w-px bg-[linear-gradient(to_bottom,rgba(201,168,106,0.4),rgba(201,168,106,0.06))]"
            />
            {steps.map((step) => (
              <li key={step.number} className="reveal relative flex gap-5 pb-9 last:pb-0 sm:gap-7">
                <span className="z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--champagne-border)] bg-[var(--bg)] font-mono text-xs font-bold text-[var(--sor-champagne)]">
                  {step.number}
                </span>
                <div className="min-w-0 pt-1">
                  <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--text)]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[var(--text-muted-2)]">
                    {step.text}
                  </p>
                  <p className="mt-2.5 inline-flex flex-wrap items-center gap-2 text-[12px]">
                    <span className="rounded-full border border-[var(--border-soft)] px-2.5 py-0.5 font-bold uppercase tracking-[0.1em] text-[var(--text-soft-2)]">
                      Entregável
                    </span>
                    <span className="font-semibold text-[var(--sor-text-muted)]">
                      {step.deliverable}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
