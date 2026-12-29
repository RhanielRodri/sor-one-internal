import Link from "next/link";
import { Container } from "@/components/public/container";
import { OperationalFlow } from "./operational-flow";

const trustSignals = [
  "5 demonstrações públicas ao vivo",
  "Escopo e prazo fechados antes de começar",
  "Controle humano e entrega validada",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-soft)] bg-[var(--bg)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 72% 30%, rgba(217,186,123,0.08), transparent 70%), radial-gradient(ellipse 40% 35% at 18% 80%, rgba(20,184,166,0.06), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(rgba(217,186,123,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(217,186,123,0.04) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 20%, black, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 20%, black, transparent 78%)",
        }}
      />

      <Container className="relative max-w-[80rem] pb-14 pt-12 sm:pb-18 sm:pt-18 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <div data-reveal-group>
            <p className="reveal m-0 inline-flex items-center gap-2 rounded-full border border-[var(--champagne-border)] bg-[var(--champagne-dim)] px-3.5 py-1.5 text-xs font-semibold text-[var(--sor-text-muted)]">
              SOR ONE · Vila Velha/ES · Atendimento em todo o Brasil
            </p>
            <h1 className="reveal mt-6 text-[clamp(2.25rem,4.7vw,3.7rem)] font-extrabold leading-[1.07] tracking-[-0.04em] text-[var(--text)]">
              Pare de perder cliente
              <br />
              <span className="text-[var(--sor-champagne)]">
                no atendimento, na agenda e no orçamento no braço.
              </span>
            </h1>
            <p className="reveal mt-5 max-w-xl text-[17px] leading-relaxed text-[var(--text-muted-2)]">
              Diagnosticamos o gargalo da sua rotina e implantamos sites
              enxutos, catálogos B2B, agendamento online e atendimento com IA —
              prontos para testar antes de fechar.
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <Link
                href="/diagnostico"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--champagne)] px-7 py-3.5 text-sm font-bold text-[#060709] transition hover:bg-[var(--sor-champagne-hover)] hover:shadow-[0_12px_34px_rgba(217,186,123,0.3)]"
              >
                Solicitar diagnóstico gratuito
              </Link>
              <a
                href="#implantacoes"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-soft)] px-7 py-3.5 text-sm font-semibold text-[var(--text)] transition hover:border-[rgba(217,186,123,0.45)]"
              >
                Testar demos ao vivo →
              </a>
            </div>
          </div>

          <div className="reveal reveal-scale mx-auto w-full max-w-md lg:max-w-none">
            <OperationalFlow />
          </div>
        </div>

        <ul
          data-reveal-group
          className="m-0 mt-12 grid list-none grid-cols-1 gap-4 border-t border-[var(--border-soft)] p-0 pt-7 sm:grid-cols-3"
        >
          {trustSignals.map((signal) => (
            <li
              key={signal}
              className="reveal flex items-center gap-2.5 text-[13px] font-medium text-[var(--text-muted-2)]"
            >
              <span
                aria-hidden="true"
                className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[var(--champagne-border)] text-[10px] text-[var(--sor-champagne)]"
              >
                ✓
              </span>
              {signal}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
