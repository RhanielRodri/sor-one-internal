import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrowserFrame } from "@/components/public/browser-frame";
import { Container } from "@/components/public/container";
import { NovatechComposition } from "@/components/public/sor-home/implementation-showcase";
import { siteUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Implantações demonstrativas — 6 sistemas da SOR ONE em funcionamento",
  description:
    "Seis negócios fictícios usando implantações reais da SOR ONE: catálogo técnico B2B com painel admin, site com pré-agendamento, cardápio digital com QR Code, atendimento com IA e sistemas de agendamento online.",
  keywords: [
    "implantação de sistemas",
    "catálogo B2B",
    "sistema de agendamento",
    "landing page para negócios locais",
    "atendimento com IA",
    "SOR ONE",
  ],
  openGraph: {
    title: "Implantações demonstrativas | SOR ONE",
    description:
      "Seis ambientes demonstrativos públicos da SOR ONE para testar ao vivo antes de fechar proposta.",
    url: `${siteUrl}/projetos`,
    siteName: "SOR ONE",
    locale: "pt_BR",
    type: "website",
  },
};

type Implementation = {
  id: string;
  category: string;
  name: string;
  context: string;
  problem: string;
  journey: { stage: string; detail: string }[];
  modules: string[];
  visual: React.ReactNode;
  externalCta: { label: string; href: string };
  secondaryExternalCta?: { label: string; href: string };
};

const implementations: Implementation[] = [
  {
    id: "novera",
    category: "Catálogo técnico B2B, cotação e painel comercial",
    name: "Novera Suprimentos Industriais",
    context:
      "A Novera representa distribuidoras e fornecedores B2B que vendem por cotação — sem preço público exposto — e perdem horas respondendo listas soltas de itens por mensagem sem SKU, embalagem ou CNPJ.",
    problem:
      "A implantação centraliza 24 itens industriais com fotos padronizadas, busca por SKU/categoria/marca e lista de cotação persistida. O pedido entra estruturado no painel /admin (com gestão de status e CRUD completo de produtos) e gera a prévia pronta para atendimento comercial.",
    journey: [
      { stage: "Busca técnica", detail: "Comprador filtra por categoria, marca ou SKU e confere embalagem e lote mínimo." },
      { stage: "Lista de cotação", detail: "Seleciona múltiplos itens e quantidades — a lista fica salva no navegador." },
      { stage: "Solicitação B2B", detail: "Registra dados comerciais, CNPJ, modalidade de entrega e urgência." },
      { stage: "Painel comercial", detail: "Equipe acessa /admin protegido por sessão revogável para acompanhar status e gerenciar produtos." },
    ],
    modules: [
      "Catálogo técnico B2B",
      "Busca e filtros por SKU",
      "Drawer de cotação",
      "Painel /admin + CRUD",
      "API REST + PostgreSQL",
      "Sessão revogável e headers HTTP",
    ],
    visual: (
      <BrowserFrame label="Novera Suprimentos — catalogpro-b2b.vercel.app">
        <Image
          src="/screenshots/novera-b2b.png"
          alt="Catálogo técnico B2B da Novera Suprimentos Industriais com 24 itens e filtros rápidos"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    externalCta: {
      label: "Testar demonstração ao vivo",
      href: "https://catalogpro-b2b.vercel.app",
    },
    secondaryExternalCta: {
      label: "Acessar painel /admin (demo)",
      href: "https://catalogpro-b2b.vercel.app/admin",
    },
  },
  {
    id: "barber-prime",
    category: "Site enxuto de alta conversão e pré-agendamento",
    name: "Barber Prime",
    context:
      "A Barber Prime representa negócios locais de serviço que precisam sair de links soltos ou páginas genéricas e transformar visitas do Google e Instagram em pedidos organizados sem depender de mensalidade alta.",
    problem:
      "A implantação entrega uma página rápida mobile-first com 8 serviços filtráveis, planos de clube mensal, equipe de barbeiros, galeria com Lightbox, FAQ e pré-agendamento interativo que já soma valor e duração antes de confirmar.",
    journey: [
      { stage: "Presença forte", detail: "Visual editorial, provas rápidas e cardápio claro de serviços e preços." },
      { stage: "Seleção guiada", detail: "Cliente marca serviços ou plano mensal e escolhe profissional preferido." },
      { stage: "Dia e horário", detail: "Escolhe entre próximos dias úteis e horários com resumo calculado na hora." },
      { stage: "Resumo pronto", detail: "Gera protocolo e mensagem estruturada pronta para confirmação." },
    ],
    modules: [
      "Landing mobile-first",
      "Cardápio com 8 serviços",
      "Clube mensal",
      "Equipe + galeria Lightbox",
      "Pré-agendamento 4 passos",
      "FAQ e SEO local",
    ],
    visual: (
      <BrowserFrame label="Barber Prime — landing-barber-prime.vercel.app">
        <Image
          src="/screenshots/barber-prime.png"
          alt="Landing page da Barber Prime com cardápio interativo e pré-agendamento"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    externalCta: {
      label: "Testar demonstração ao vivo",
      href: "https://landing-barber-prime.vercel.app",
    },
  },
  {
    id: "menuzap",
    category: "Cardápio digital com QR Code e pedido estruturado",
    name: "MenuZap — Burger House",
    context:
      "A Burger House representa hamburguerias, lanchonetes e restaurantes que pagam comissão alta em aplicativos ou perdem tempo decifrando pedidos incompletos pelo WhatsApp.",
    problem:
      "A implantação entrega um cardápio rápido com busca instantânea, carrinho persistido, cálculo automático de taxa de entrega, escolha entre entrega, retirada ou mesa, chave Pix copiável, protocolo de pedido estruturado e gerador de QR Code em PNG para mesas e embalagens.",
    journey: [
      { stage: "Descoberta", detail: "Cliente escaneia o QR Code da mesa ou abre o link na bio e navega por categorias e busca." },
      { stage: "Carrinho salvo", detail: "Adiciona itens, ajusta quantidades e não perde o pedido se fechar a aba." },
      { stage: "Modalidade e pagamento", detail: "Escolhe entrega, retirada ou mesa, informa observações e seleciona Pix, dinheiro ou cartão." },
      { stage: "Pedido pronto", detail: "O sistema gera o resumo completo com protocolo e total já calculado para o atendimento." },
    ],
    modules: [
      "Cardápio mobile-first",
      "Busca e filtros rápidos",
      "Carrinho persistido",
      "Entrega, retirada ou mesa",
      "Pix e troco no resumo",
      "Gerador de QR Code PNG",
    ],
    visual: (
      <BrowserFrame label="MenuZap — menuzap-cardapio-digital.vercel.app">
        <Image
          src="/screenshots/menuzap-cardapio.png"
          alt="Cardápio digital MenuZap da Burger House com filtros rápidos, carrinho e QR Code"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    externalCta: {
      label: "Testar demonstração ao vivo",
      href: "https://menuzap-cardapio-digital.vercel.app",
    },
    secondaryExternalCta: {
      label: "Abrir gerador de QR Code",
      href: "https://menuzap-cardapio-digital.vercel.app/qrcode.html",
    },
  },
  {
    id: "novatech",
    category: "Atendimento inteligente com IA e triagem técnica",
    name: "NovaTech Assistência",
    context:
      "A NovaTech é uma assistência técnica fictícia que recebe dezenas de solicitações por dia. Sem triagem, cada atendimento começa do zero com perguntas repetidas sobre modelo, defeito e urgência.",
    problem:
      "A implantação organiza a entrada pelo chat web: a IA coleta o contexto com perguntas rápidas sem inventar preço, o backend aplica regras determinísticas para registrar a solicitação e a equipe humana assume casos ambíguos e o orçamento definitivo.",
    journey: [
      { stage: "Entrada", detail: "O cliente descreve o problema do aparelho no chat web da landing." },
      { stage: "Triagem com IA", detail: "Perguntas guiadas capturam tipo de aparelho, sintoma e urgência." },
      { stage: "Registro", detail: "A solicitação vira um registro estruturado com protocolo e regras determinísticas." },
      { stage: "Controle humano", detail: "Casos ambíguos e orçamento final são encaminhados para a equipe técnica." },
      { stage: "Acompanhamento", detail: "O andamento fica organizado do recebimento até a entrega." },
    ],
    modules: [
      "Landing",
      "Chat web com IA",
      "Triagem estruturada",
      "Regras determinísticas",
      "Registro de solicitação",
      "Controle humano",
    ],
    visual: <NovatechComposition />,
    externalCta: {
      label: "Testar demonstração ao vivo",
      href: "https://demo-assistencia-tecnica.sor-os-demos.workers.dev",
    },
  },
  {
    id: "studio-cut",
    category: "Landing e sistema de agendamento para barbearia",
    name: "Studio Cut",
    context:
      "A Studio Cut é uma barbearia fictícia de Vila Velha que dependia de agenda no caderno e horários combinados por mensagem — com furos, esquecimentos e tempo perdido confirmando cliente por cliente.",
    problem:
      "A implantação dá à barbearia uma landing própria onde o cliente escolhe serviço, profissional e horário sozinho, e a administração acompanha a agenda e os clientes em um painel dedicado.",
    journey: [
      { stage: "Presença", detail: "Landing própria apresenta a barbearia, os serviços e os profissionais." },
      { stage: "Escolha", detail: "O cliente seleciona serviço, profissional e horário disponível." },
      { stage: "Confirmação", detail: "O agendamento é confirmado online, sem ligação e sem espera." },
      { stage: "Gestão", detail: "Horários, serviços e clientes administrados em um painel próprio." },
    ],
    modules: [
      "Landing própria",
      "Serviços",
      "Profissionais",
      "Agendamento online",
      "Gestão administrativa",
    ],
    visual: (
      <BrowserFrame label="Studio Cut — landing e agendamento">
        <Image
          src="/screenshots/studio-cut.png"
          alt="Landing page da Studio Cut, barbearia demonstrativa, com destaque para agendamento online"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    externalCta: {
      label: "Testar demonstração ao vivo",
      href: "https://studio-cut-public.sor-os-demos.workers.dev",
    },
  },
  {
    id: "lumiere",
    category: "Landing e sistema de agendamento para estética",
    name: "Lumière Estética",
    context:
      "A Lumière é uma clínica de estética fictícia com posicionamento delicado e premium. A marcação de tratamentos por telefone não acompanhava a experiência que a clínica queria transmitir.",
    problem:
      "A implantação traduz a identidade da clínica em uma landing própria e organiza a agenda: tratamentos e profissionais apresentados com cuidado, agendamento online e gestão administrativa em um só lugar.",
    journey: [
      { stage: "Presença", detail: "Landing própria apresenta a clínica, os tratamentos e as profissionais." },
      { stage: "Escolha", detail: "A cliente seleciona tratamento, profissional e horário." },
      { stage: "Confirmação", detail: "O agendamento é confirmado online, com a elegância da marca." },
      { stage: "Gestão", detail: "Agenda, tratamentos e clientes administrados em um painel próprio." },
    ],
    modules: [
      "Landing própria",
      "Tratamentos",
      "Profissionais",
      "Agendamento online",
      "Gestão administrativa",
    ],
    visual: (
      <BrowserFrame label="Lumière Estética — landing e agendamento">
        <Image
          src="/screenshots/lumiere.png"
          alt="Landing page da Lumière Estética, clínica demonstrativa, com agendamento de tratamentos"
          width={1440}
          height={900}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="h-auto w-full"
        />
      </BrowserFrame>
    ),
    externalCta: {
      label: "Testar demonstração ao vivo",
      href: "https://lumiere-public.sor-os-demos.workers.dev",
    },
  },
];

export default function ProjectsPage() {
  return (
    <div className="bg-[var(--bg)]">
      <section className="relative overflow-hidden border-b border-[var(--border-soft)] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[44rem] max-w-[94vw] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(circle at center, rgba(201,168,106,0.1), transparent 60%)",
            filter: "blur(34px)",
          }}
        />
        <Container className="relative max-w-[80rem]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="reveal m-0 inline-flex items-center rounded-full border border-[var(--champagne-border)] bg-[var(--champagne-dim)] px-3.5 py-1.5 text-xs font-bold text-[var(--sor-champagne)]">
              6 implantações demonstrativas ao vivo
            </p>
            <h1 className="reveal mt-6 text-4xl font-extrabold tracking-[-0.04em] text-[var(--text)] sm:text-5xl">
              Teste na prática o que a SOR ONE implanta.
            </h1>
            <p className="reveal mx-auto mt-5 max-w-2xl text-lg leading-8 text-[var(--sor-text-muted)]">
              Seis negócios fictícios em ambientes públicos reais — de site
              enxuto, cardápio digital e catálogo B2B a agendamento online e
              atendimento com IA.
            </p>
          </div>
        </Container>
      </section>

      {implementations.map((item, index) => (
        <section
          key={item.id}
          id={item.id}
          className={`scroll-mt-24 border-b border-[var(--border-soft)] py-16 sm:py-20 ${
            index % 2 === 1 ? "bg-[var(--bg-soft)]" : "bg-[var(--bg)]"
          }`}
        >
          <Container className="max-w-[80rem]">
            <article
              data-reveal-group
              className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14"
            >
              <div
                className={`reveal reveal-scale lg:sticky lg:top-28 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                {item.visual}
                <p className="mt-3 text-center text-[11px] text-[var(--text-soft-2)]">
                  Implantação demonstrativa · negócio fictício
                </p>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <p className="reveal m-0 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--sor-champagne)]">
                  {item.category}
                </p>
                <h2 className="reveal mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
                  {item.name}
                </h2>
                <p className="reveal mt-4 text-[15px] leading-relaxed text-[var(--text-muted-2)]">
                  {item.context}
                </p>
                <p className="reveal mt-3 text-[15px] leading-relaxed text-[var(--sor-text-muted)]">
                  {item.problem}
                </p>

                <h3 className="reveal mt-8 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-soft-2)]">
                  A jornada implantada
                </h3>
                <ol className="reveal relative m-0 mt-4 grid list-none gap-3 p-0">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 left-[11px] top-4 w-px bg-[linear-gradient(to_bottom,rgba(201,168,106,0.35),rgba(201,168,106,0.06))]"
                  />
                  {item.journey.map((step) => (
                    <li key={step.stage} className="relative flex gap-4">
                      <span
                        aria-hidden="true"
                        className="z-10 mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-[var(--champagne-border)] bg-[var(--bg)]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--sor-champagne)]" />
                      </span>
                      <p className="m-0 text-sm leading-6 text-[var(--sor-text-muted)]">
                        <span className="font-bold text-[var(--text)]">
                          {step.stage}.
                        </span>{" "}
                        {step.detail}
                      </p>
                    </li>
                  ))}
                </ol>

                <h3 className="reveal mt-8 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-soft-2)]">
                  Módulos da implantação
                </h3>
                <ul className="reveal m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
                  {item.modules.map((module) => (
                    <li
                      key={module}
                      className="rounded-full border border-[var(--border-soft)] bg-[rgba(255,255,255,0.02)] px-3 py-1.5 text-xs font-medium text-[var(--sor-text-muted)]"
                    >
                      {module}
                    </li>
                  ))}
                </ul>

                <div className="reveal mt-8 flex flex-wrap gap-3">
                  <a
                    href={item.externalCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--champagne)] px-6 py-3 text-sm font-bold text-[#060709] transition hover:bg-[var(--sor-champagne-hover)]"
                  >
                    {item.externalCta.label} →
                  </a>
                  {item.secondaryExternalCta ? (
                    <a
                      href={item.secondaryExternalCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--border-soft)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[rgba(201,168,106,0.4)]"
                    >
                      {item.secondaryExternalCta.label}
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Container>
        </section>
      ))}

      <section className="py-20 sm:py-24">
        <Container className="max-w-[80rem]">
          <div className="reveal relative overflow-hidden rounded-[2rem] border border-[var(--champagne-border)] bg-[linear-gradient(135deg,var(--card-elevated),var(--card-deep))] p-8 text-center sm:p-12">
            <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-[var(--text)] sm:text-4xl">
              Quer uma operação assim no seu negócio?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[var(--sor-text-muted)]">
              O diagnóstico identifica o que precisa ser organizado,
              automatizado ou simplificado primeiro — e qual implantação faz
              sentido para o seu porte.
            </p>
            <Link
              href="/diagnostico"
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--champagne)] px-7 py-3.5 text-sm font-bold text-[#060709] transition hover:bg-[var(--sor-champagne-hover)]"
            >
              Solicitar diagnóstico gratuito
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
