import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrowserFrame } from "@/components/public/browser-frame";
import { Container } from "@/components/public/container";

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
                className="absolute -top-2 left-[15px] h-2 w-px bg-[rgba(201,168,106,0.25)]"
              />
            ) : null}
            <div className="flex items-center gap-3 rounded-xl border border-[var(--border-soft)] bg-[rgba(6,7,9,0.5)] px-3.5 py-2.5">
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
                <span className="ml-auto shrink-0 rounded-full border border-[rgba(14,165,164,0.3)] bg-[rgba(14,165,164,0.08)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[var(--sor-petrol)]">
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

type Showcase = {
  id: string;
  category: string;
  name: string;
  description: string;
  modules: string[];
  visual: ReactNode;
  primaryCta: { kind: "external" | "internal"; label: string; href: string };
  secondaryCta?: { kind: "external" | "internal"; label: string; href: string };
};

const showcases: Showcase[] = [
  {
    id: "novera",
    category: "Catálogo técnico B2B, cotação e painel comercial",
    name: "Novera Suprimentos Industriais",
    description:
      "Catálogo corporativo full stack com 24 itens industriais, busca por SKU/categoria/marca, lista de cotação persistida com CNPJ e urgência, prévia de WhatsApp em modo simulação e painel /admin com CRUD de produtos e controle de cotações.",
    modules: [
      "Catálogo B2B por SKU",
      "Filtros combinados",
      "Cotação sem preço exposto",
      "Painel /admin completo",
      "API REST + PostgreSQL",
    ],
    visual: (
      <BrowserFrame label="Novera Suprimentos — catalogpro-b2b.vercel.app">
        <Image
          src="/screenshots/novera-b2b.png"
          alt="Catálogo técnico B2B da Novera Suprimentos Industriais com filtros rápidos e fotos de produto"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 560px, 100vw"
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
      label: "Ver painel /admin",
      href: "https://catalogpro-b2b.vercel.app/admin",
    },
  },
  {
    id: "barber-prime",
    category: "Site enxuto de alta conversão e pré-agendamento",
    name: "Barber Prime",
    description:
      "Presença digital rápida para negócio local: cardápio com 8 serviços filtráveis e cálculo automático de valor/duração, planos do Clube Mensal, equipe de barbeiros, galeria com Lightbox, FAQ e pré-agendamento interativo em 4 passos.",
    modules: [
      "Landing mobile-first",
      "Cardápio interativo",
      "Clube mensal",
      "Pré-agendamento 4 passos",
      "Galeria com Lightbox",
    ],
    visual: (
      <BrowserFrame label="Barber Prime — landing-barber-prime.vercel.app">
        <Image
          src="/screenshots/barber-prime.png"
          alt="Landing page da Barber Prime com visual escuro, serviços e pré-agendamento online"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 560px, 100vw"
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
    id: "menuzap",
    category: "Cardápio digital com QR Code e pedido estruturado",
    name: "MenuZap — Burger House",
    description:
      "Cardápio mobile-first para hamburguerias, lanchonetes e restaurantes receberem pedidos sem comissão de app: busca instantânea, filtros por categoria, entrega/retirada/mesa com taxa automática, Pix copiável, carrinho salvo e gerador de QR Code em PNG.",
    modules: [
      "Cardápio mobile-first",
      "Carrinho persistido",
      "Entrega, retirada ou mesa",
      "Pix e troco no pedido",
      "Gerador de QR Code PNG",
    ],
    visual: (
      <BrowserFrame label="MenuZap — menuzap-cardapio-digital.vercel.app">
        <Image
          src="/screenshots/menuzap-cardapio.png"
          alt="Cardápio digital MenuZap da Burger House com filtros rápidos, carrinho e QR Code"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    primaryCta: {
      kind: "external",
      label: "Testar demonstração ao vivo",
      href: "https://menuzap-cardapio-digital.vercel.app",
    },
    secondaryCta: {
      kind: "external",
      label: "Gerador de QR Code",
      href: "https://menuzap-cardapio-digital.vercel.app/qrcode.html",
    },
  },
  {
    id: "novatech",
    category: "Atendimento inteligente com IA e triagem técnica",
    name: "NovaTech Assistência",
    description:
      "O cliente descreve o defeito no chat web, a IA faz a triagem estruturada sem inventar preço, o servidor aplica regras determinísticas e registra a solicitação — com transferência clara para atendimento humano quando necessário.",
    modules: [
      "Chat web com IA",
      "Triagem guiada",
      "Regras determinísticas",
      "Registro de solicitação",
      "Controle humano",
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
    category: "Landing e sistema de agendamento para barbearia",
    name: "Studio Cut",
    description:
      "Sistema completo de agendamento online white-label: o cliente escolhe serviço, barbeiro e horário disponível sem esperar resposta, enquanto o gestor acompanha agenda e clientes em um painel próprio.",
    modules: [
      "Landing própria",
      "Serviços e profissionais",
      "Agenda online",
      "Autoatendimento do cliente",
      "Painel administrativo",
    ],
    visual: (
      <BrowserFrame label="Studio Cut — sistema de agendamento">
        <Image
          src="/screenshots/studio-cut.png"
          alt="Landing page da Studio Cut, barbearia demonstrativa, com destaque para agendamento online"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 560px, 100vw"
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
      label: "Solução de agendamento",
      href: "/solucoes/agendamento#demos",
    },
  },
  {
    id: "lumiere",
    category: "Landing e sistema de agendamento para estética",
    name: "Lumière Estética",
    description:
      "Mesma base sólida de agendamento adaptada à identidade de uma clínica de estética: vitrine de tratamentos, seleção de especialista e horários disponíveis com gestão centralizada.",
    modules: [
      "Identidade white-label",
      "Vitrine de tratamentos",
      "Agenda online",
      "Profissionais",
      "Painel administrativo",
    ],
    visual: (
      <BrowserFrame label="Lumière Estética — clínica e agendamento">
        <Image
          src="/screenshots/lumiere.png"
          alt="Landing page da Lumière Estética, clínica demonstrativa, com agendamento de tratamentos"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    primaryCta: {
      kind: "external",
      label: "Testar demonstração ao vivo",
      href: "https://lumiere-public.sor-os-demos.workers.dev",
    },
    secondaryCta: {
      kind: "internal",
      label: "Ver todos os cases",
      href: "/projetos",
    },
  },
];

export function ImplementationShowcase() {
  return (
    <section
      id="implantacoes"
      className="scroll-mt-24 border-b border-[var(--border-soft)] bg-[var(--bg)] py-20 sm:py-24"
    >
      <Container className="max-w-[80rem]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="reveal m-0 text-xs font-bold uppercase tracking-[0.2em] text-[var(--sor-champagne)]">
              Prova antes de promessa
            </p>
            <h2 className="reveal mt-4 max-w-2xl text-3xl font-extrabold tracking-[-0.035em] text-[var(--text)] sm:text-4xl">
              Seis negócios fictícios, seis sistemas reais prontos para testar.
            </h2>
            <p className="reveal mt-5 max-w-2xl text-base leading-relaxed text-[var(--sor-text-muted)]">
              Em vez de slides ou promessas abstratas, você pode clicar e testar
              agora cada formato que a SOR ONE implanta — de sites enxutos até
              catálogos B2B, agendamento e atendimento com IA.
            </p>
          </div>
          <Link
            href="/projetos"
            className="reveal inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--champagne-border)] bg-[var(--champagne-dim)] px-5 py-2.5 text-sm font-bold text-[var(--sor-champagne)] transition hover:bg-[rgba(201,168,106,0.14)]"
          >
            Ver detalhamento completo →
          </Link>
        </div>

        <div className="mt-14 grid gap-16 lg:gap-20">
          {showcases.map((item, index) => (
            <article
              key={item.id}
              data-reveal-group
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14"
            >
              <div
                className={`reveal reveal-scale ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                {item.visual}
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <p className="reveal m-0 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--sor-champagne)]">
                  {item.category}
                </p>
                <h3 className="reveal mt-3 text-2xl font-extrabold tracking-[-0.03em] text-[var(--text)] sm:text-3xl">
                  {item.name}
                </h3>
                <p className="reveal mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--text-muted-2)]">
                  {item.description}
                </p>
                <ul className="reveal m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
                  {item.modules.map((module) => (
                    <li
                      key={module}
                      className="rounded-full border border-[var(--border-soft)] bg-[rgba(255,255,255,0.02)] px-3 py-1.5 text-xs font-medium text-[var(--sor-text-muted)]"
                    >
                      {module}
                    </li>
                  ))}
                </ul>
                <div className="reveal mt-7 flex flex-wrap items-center gap-3">
                  {item.primaryCta.kind === "external" ? (
                    <a
                      href={item.primaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--champagne)] px-6 py-3 text-sm font-bold text-[#060709] transition hover:bg-[var(--sor-champagne-hover)]"
                    >
                      {item.primaryCta.label} →
                    </a>
                  ) : (
                    <Link
                      href={item.primaryCta.href}
                      className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--champagne)] px-6 py-3 text-sm font-bold text-[#060709] transition hover:bg-[var(--sor-champagne-hover)]"
                    >
                      {item.primaryCta.label} →
                    </Link>
                  )}

                  {item.secondaryCta ? (
                    item.secondaryCta.kind === "external" ? (
                      <a
                        href={item.secondaryCta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border-soft)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[rgba(201,168,106,0.4)]"
                      >
                        {item.secondaryCta.label}
                      </a>
                    ) : (
                      <Link
                        href={item.secondaryCta.href}
                        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border-soft)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[rgba(201,168,106,0.4)]"
                      >
                        {item.secondaryCta.label}
                      </Link>
                    )
                  ) : null}

                  <span className="text-[11px] text-[var(--text-soft-2)]">
                    Demonstração pública · negócio fictício
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
