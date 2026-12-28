import { Container } from "@/components/public/container";
import { faq } from "@/data/faq";

export function CommercialFaq() {
  return (
    <section
      id="duvidas"
      className="scroll-mt-24 border-b border-[var(--border-soft)] bg-[var(--bg)] py-20 sm:py-24"
    >
      <Container className="max-w-[80rem]">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="reveal m-0 text-xs font-bold uppercase tracking-[0.2em] text-[var(--sor-champagne)]">
              Dúvidas frequentes
            </p>
            <h2 className="reveal mt-4 text-3xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
              Respostas diretas antes de pedir o diagnóstico.
            </h2>
            <p className="reveal mt-5 max-w-md text-base leading-relaxed text-[var(--sor-text-muted)]">
              Transparência sobre prazo, escopo, custos e propriedade desde o
              primeiro contato.
            </p>
          </div>

          <div data-reveal-group className="grid gap-3">
            {faq.map((item, index) => (
              <details
                key={item.question}
                open={index === 0}
                className="reveal group rounded-2xl border border-[var(--border-soft)] bg-[var(--card-deep)] transition-colors open:border-[var(--champagne-border)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold text-[var(--text)] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--border-soft)] text-sm font-bold text-[var(--sor-champagne)] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="m-0 px-6 pb-5 text-sm leading-7 text-[var(--sor-text-muted)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
