"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { BrowserFrame } from "@/components/public/browser-frame";
import { Container } from "@/components/public/container";
import { NovatechComposition } from "./novatech-composition";

export { NovatechComposition };

type Showcase = {
  id: string;
  tabLabel: string;
  tabHint: string;
  category: string;
  name: string;
  description: string;
  highlights: string[];
  visual: ReactNode;
  primaryCta: { kind: "external" | "internal"; label: string; href: string };
  secondaryCta?: { kind: "external" | "internal"; label: string; href: string };
};

const showcases: Showcase[] = [
  {
    id: "novera",
    tabLabel: "Novera B2B",
    tabHint: "Catálogo + Admin",
    category: "Catálogo técnico B2B e cotação comercial",
    name: "Novera Suprimentos Industriais",
    description:
      "Catálogo corporativo com 24 itens industriais, busca por SKU/categoria/marca, lista de cotação persistida e painel /admin com CRUD completo.",
    highlights: [
      "Busca instantânea por SKU, marca e categoria",
      "Cotação estruturada sem expor preço público",
      "Painel /admin com gestão de produtos e pedidos",
    ],
    visual: (
      <BrowserFrame label="Novera Suprimentos — catalogpro-b2b.vercel.app">
        <Image
          src="/screenshots/novera-b2b.png"
          alt="Catálogo técnico B2B da Novera Suprimentos Industriais com filtros rápidos e fotos de produto"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 620px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    primaryCta: {
      kind: "external",
      label: "Testar demonstração ao vivo",
      href: "https://catalogpro-b2b.vercel.app",
    },
    secondaryCta: {
      kind: "external",
      label: "Abrir painel /admin",
      href: "https://catalogpro-b2b.vercel.app/admin",
    },
  },
  {
    id: "barber-prime",
    tabLabel: "Barber Prime",
    tabHint: "Site + Pré-agenda",
    category: "Site enxuto de alta conversão",
    name: "Barber Prime",
    description:
      "Presença digital rápida para negócio local com 8 serviços filtráveis, planos do Clube Mensal, galeria com Lightbox e pré-agendamento em 4 passos.",
    highlights: [
      "Cardápio interativo com cálculo automático de valor e tempo",
      "Planos recorrentes, equipe, galeria e FAQ local",
      "Pré-agendamento mobile-first com resumo pronto",
    ],
    visual: (
      <BrowserFrame label="Barber Prime — landing-barber-prime.vercel.app">
        <Image
          src="/screenshots/barber-prime.png"
          alt="Landing page da Barber Prime com visual escuro, serviços e pré-agendamento online"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 620px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    primaryCta: {
      kind: "external",
      label: "Testar demonstração ao vivo",
      href: "https://landing-barber-prime.vercel.app",
    },
  },
  {
    id: "novatech",
    tabLabel: "NovaTech IA",
    tabHint: "Triagem com IA",
    category: "Atendimento inteligente e triagem técnica",
    name: "NovaTech Assistência",
    description:
      "Chat web com IA que entende o problema em português natural, coleta modelo e sintomas sem inventar preço e transfere para atendimento humano.",
    highlights: [
      "Triagem guiada sem perguntas repetidas",
      "Regras determinísticas de estimativa e segurança",
      "Resumo estruturado e controle humano no painel",
    ],
    visual: <NovatechComposition />,
    primaryCta: {
      kind: "external",
      label: "Testar demonstração ao vivo",
      href: "https://demo-assistencia-tecnica.sor-os-demos.workers.dev",
    },
  },
  {
    id: "studio-cut",
    tabLabel: "Studio Cut",
    tabHint: "Agendamento",
    category: "Landing e sistema de agendamento",
    name: "Studio Cut",
    description:
      "Sistema white-label de agendamento online onde o cliente escolhe serviço, barbeiro e horário sozinho — com painel próprio para o gestor.",
    highlights: [
      "Agenda real por profissional e duração do serviço",
      "Autoatendimento online sem esperar WhatsApp",
      "Painel administrativo para horários e clientes",
    ],
    visual: (
      <BrowserFrame label="Studio Cut — sistema de agendamento">
        <Image
          src="/screenshots/studio-cut.png"
          alt="Landing page da Studio Cut, barbearia demonstrativa, com destaque para agendamento online"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 620px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    primaryCta: {
      kind: "external",
      label: "Testar demonstração ao vivo",
      href: "https://studio-cut-public.sor-os-demos.workers.dev",
    },
    secondaryCta: {
      kind: "internal",
      label: "Ver solução de agendamento",
      href: "/solucoes/agendamento#demos",
    },
  },
  {
    id: "lumiere",
    tabLabel: "Lumière",
    tabHint: "Estética + Agenda",
    category: "Agendamento white-label para estética",
    name: "Lumière Estética",
    description:
      "Mesma base sólida de agendamento adaptada à identidade de uma clínica de estética, com vitrine de tratamentos e seleção de especialista.",
    highlights: [
      "Visual personalizado para a identidade da clínica",
      "Escolha de tratamento, especialista e horário online",
      "Gestão centralizada de agenda e atendimentos",
    ],
    visual: (
      <BrowserFrame label="Lumière Estética — clínica e agendamento">
        <Image
          src="/screenshots/lumiere.png"
          alt="Landing page da Lumière Estética, clínica demonstrativa, com agendamento de tratamentos"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 620px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    primaryCta: {
      kind: "external",
      label: "Testar demonstração ao vivo",
      href: "https://lumiere-public.sor-os-demos.workers.dev",
    },
  },
];

export function ImplementationShowcase() {
  const [activeId, setActiveId] = useState(showcases[0].id);
  const active = showcases.find((item) => item.id === activeId) ?? showcases[0];

  return (
    <section
      id="implantacoes"
      className="scroll-mt-24 border-b border-[var(--border-soft)] bg-[var(--bg)] py-16 sm:py-20"
    >
      <Container className="max-w-[80rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="reveal m-0 text-xs font-bold uppercase tracking-[0.2em] text-[var(--sor-champagne)]">
              Demos ao vivo
            </p>
            <h2 className="reveal mt-3 text-3xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
              Teste na prática antes de fechar.
            </h2>
            <p className="reveal mt-4 text-base leading-relaxed text-[var(--sor-text-muted)]">
              Escolha um sistema abaixo para explorar — todos são ambientes
              reais em funcionamento.
            </p>
          </div>
          <Link
            href="/projetos"
            className="reveal inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--champagne-border)] bg-[var(--champagne-dim)] px-5 py-2.5 text-sm font-bold text-[var(--sor-champagne)] transition hover:bg-[rgba(217,186,123,0.18)]"
          >
            Ver detalhamento dos 5 cases →
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Demonstrações públicas da SOR ONE"
          className="mt-9 flex flex-wrap gap-2"
        >
          {showcases.map((item) => {
            const selected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`panel-${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-left transition ${
                  selected
                    ? "border-[var(--sor-champagne)] bg-[var(--champagne)] text-[#060709] shadow-[0_8px_24px_rgba(217,186,123,0.22)]"
                    : "border-[var(--border-soft)] bg-[var(--card-deep)] text-[var(--sor-text-muted)] hover:border-[var(--champagne-border)] hover:text-[var(--text)]"
                }`}
              >
                <span className="text-sm font-bold">{item.tabLabel}</span>
                <span
                  className={`hidden text-[11px] sm:inline ${
                    selected ? "text-[#1e2636]" : "text-[var(--sor-text-soft)]"
                  }`}
                >
                  · {item.tabHint}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="mt-6 rounded-3xl border border-[var(--border-soft)] bg-[var(--card-deep)] p-5 sm:p-8 lg:p-10"
        >
          <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>{active.visual}</div>

            <div>
              <p className="m-0 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--sor-champagne)]">
                {active.category}
              </p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[var(--text)] sm:text-3xl">
                {active.name}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-muted-2)]">
                {active.description}
              </p>

              <ul className="m-0 mt-5 grid list-none gap-2.5 p-0">
                {active.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[var(--sor-text-muted)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sor-champagne)]"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {active.primaryCta.kind === "external" ? (
                  <a
                    href={active.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--champagne)] px-6 py-3 text-sm font-bold text-[#060709] transition hover:bg-[var(--sor-champagne-hover)]"
                  >
                    {active.primaryCta.label} →
                  </a>
                ) : (
                  <Link
                    href={active.primaryCta.href}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--champagne)] px-6 py-3 text-sm font-bold text-[#060709] transition hover:bg-[var(--sor-champagne-hover)]"
                  >
                    {active.primaryCta.label} →
                  </Link>
                )}

                {active.secondaryCta ? (
                  active.secondaryCta.kind === "external" ? (
                    <a
                      href={active.secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border-soft)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[rgba(217,186,123,0.45)]"
                    >
                      {active.secondaryCta.label}
                    </a>
                  ) : (
                    <Link
                      href={active.secondaryCta.href}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border-soft)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[rgba(217,186,123,0.45)]"
                    >
                      {active.secondaryCta.label}
                    </Link>
                  )
                ) : null}
              </div>

              <p className="m-0 mt-4 text-[11px] text-[var(--text-soft-2)]">
                Demonstração pública · negócio fictício
              </p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
