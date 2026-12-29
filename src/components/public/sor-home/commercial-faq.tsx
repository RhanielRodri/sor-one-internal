import { Container } from "@/components/public/container";
import { faq } from "@/data/faq";

export function CommercialFaq() {
  return (
    <section
      id="duvidas"
      className="scroll-mt-24 border-b border-[var(--border-soft)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <Container className="max-w-4xl">
        <div className="text-center">
          <p className="reveal m-0 text-xs font-bold uppercase tracking-[0.2em] text-[var(--sor-champagne)]">
            Dúvidas frequentes
          </p>
          <h2 className="reveal mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
            Respostas diretas antes de começar.
          </h2>
        </div>

        <div data-reveal-group className="mt-10 grid gap-3">
          {faq.map((item) => (
            <details
              key={item.question}
              className="reveal group rounded-2xl border border-[var(--border-soft)] bg-[var(--card-deep)] transition-colors open:border-[var(--champagne-border)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-[15px] font-bold text-[var(--text)] [&::-webkit-details-marker]:hidden">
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
      </Container>
    </section>
  );
}
