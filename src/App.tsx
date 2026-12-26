import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Bike,
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { ExpandableTabs, type TabOption } from "@/components/ui/expandable-tabs";
import { GlowCard } from "@/components/ui/glow-card";
import { MobileSheetMenu, type MobileNavItem } from "@/components/ui/mobile-sheet-menu";
import { OriginButton } from "@/components/ui/origin-button";
import { PricingSection } from "@/components/ui/pricing-section";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

const WHATSAPP_NUMBER = "5599984731371";
const WHATSAPP_DISPLAY = "(99) 98473-1371";

function openWhatsApp(message: string) {
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

const DEFAULT_WA = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Quero agendar minha aula experimental gratuita na APEX Academia em Imperatriz."
)}`;

const MOBILE_ITEMS: MobileNavItem[] = [
  { label: "Início", subtitle: "Apresentação e estrutura", href: "#inicio", icon: "home" },
  { label: "Modalidades", subtitle: "Musculação, HIIT, Cardio e Recovery", href: "#modalidades", icon: "modalidades" },
  { label: "Planos", subtitle: "Mensal e anual sem letras miúdas", href: "#planos", icon: "planos" },
  { label: "Aula Grátis", subtitle: "Monte seu objetivo em 2 cliques", href: "#experimental", icon: "experimental" },
  { label: "Localização", subtitle: "Imperatriz · MA e horários", href: "#localizacao", icon: "local" },
];

const MODALIDADES_TABS: TabOption[] = [
  { id: "forca", label: "Musculação Olímpica", icon: Dumbbell },
  { id: "hiit", label: "Arena HIIT & Funcional", icon: Flame },
  { id: "cardio", label: "Spinning & Remo", icon: Bike },
];

const MODALIDADES_CONTENT: Record<
  string,
  {
    eyebrow: string;
    title: string;
    desc: string;
    img: string;
    webp: string;
    metrics: { label: string; value: string }[];
    bullets: string[];
  }
> = {
  forca: {
    eyebrow: "ZONA DE FORÇA & HIPERTROFIA",
    title: "Equipamentos biomecânicos e racks olímpicos de verdade.",
    desc: "Nada de fila para treinar perna ou supino. Amplo salão climatizado com anilhas calibradas, halteres de 2 kg a 60 kg e professores ativos no salão corrigindo execução.",
    img: "/assets/img/gym-forca.jpg",
    webp: "/assets/img/gym-forca.webp",
    metrics: [
      { label: "Racks Olímpicos", value: "08" },
      { label: "Halteres até", value: "60 kg" },
      { label: "Climatização", value: "21°C" },
    ],
    bullets: [
      "Plataformas de levantamento com piso absorvedor de impacto",
      "Máquinas articuladas independentes para isolamento muscular preciso",
      "Periodização de treino atualizada direto no aplicativo do aluno",
    ],
  },
  hiit: {
    eyebrow: "ARENA METABÓLICA · ALTA INTENSIDADE",
    title: "Pista de sprint, trenó de carga e circuitos que aceleram o resultado.",
    desc: "Sessões dinâmicas de 45 minutos que combinam força funcional, corda naval, kettlebells e sprints para queimar gordura mantendo massa magra.",
    img: "/assets/img/gym-hiit.jpg",
    webp: "/assets/img/gym-hiit.webp",
    metrics: [
      { label: "Duração média", value: "45 min" },
      { label: "Gasto calórico", value: "650 kcal" },
      { label: "Turmas/dia", value: "10x" },
    ],
    bullets: [
      "Pista de grama sintética marcada com trenós de empurrar e puxar",
      "Aulas adaptadas para iniciantes e avançados no mesmo treino",
      "Monitoramento de ritmo com cronômetro de arena em tela grande",
    ],
  },
  cardio: {
    eyebrow: "ESTÚDIO CARDIO & RESISTÊNCIA",
    title: "Bikes de performance e remos ergométricos em ambiente imersivo.",
    desc: "Iluminação arquitetônica, acústica limpa e equipamentos de ponta para melhorar fôlego, resistência cardiovascular e recuperação ativa.",
    img: "/assets/img/gym-cardio.jpg",
    webp: "/assets/img/gym-cardio.webp",
    metrics: [
      { label: "Bikes Studio", value: "24" },
      { label: "Remos Concept", value: "06" },
      { label: "Intensidade", value: "Zona 2–5" },
    ],
    bullets: [
      "Aulas guiadas de spinning com foco em potência e cadência",
      "Remos ergométricos para cardio completo sem impacto nos joelhos",
      "Área integrada de alongamento e liberação miofascial pós-treino",
    ],
  },
};

const TICKER_ITEMS = [
  "MUSCULAÇÃO OLÍMPICA",
  "ARENA HIIT & FUNCIONAL",
  "SPINNING & REMO",
  "AVALIAÇÃO POR BIOIMPEDÂNCIA",
  "CLIMATIZAÇÃO 21°C",
  "ABERTO DAS 05H30 ÀS 23H",
  "IMPERATRIZ · MA",
];

const GOALS = [
  { id: "Hipertrofia e ganho de massa", label: "Hipertrofia", desc: "Ganho de força e volume" },
  { id: "Emagrecimento e definição", label: "Emagrecimento", desc: "Queima calórica + tônus" },
  { id: "Condicionamento e saúde", label: "Condicionamento", desc: "Mais energia e fôlego" },
  { id: "Performance esportiva", label: "Performance", desc: "Potência e velocidade" },
];

const SCHEDULES = ["Manhã (05h30 – 11h)", "Almoço / Tarde (11h – 17h)", "Noite (17h – 23h)"];

export default function App() {
  const [activeTab, setActiveTab] = useState("forca");
  const [selectedGoal, setSelectedGoal] = useState(GOALS[0].id);
  const [selectedPeriod, setSelectedPeriod] = useState(SCHEDULES[0]);

  const currentMod = MODALIDADES_CONTENT[activeTab];

  return (
    <div className="min-h-screen bg-[#07080A] text-[#F4F5F7]">
      {/* TOP BAR — Solid dark on mobile (120fps), subtle glass on desktop */}
      <header className="fixed top-0 left-0 right-0 z-[60] border-b border-white/[0.08] bg-[#07080A]/95 lg:bg-[#07080A]/85 lg:backdrop-blur-md">
        <div className="mx-auto flex h-[66px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-[74px] lg:px-8">
          <a href="#inicio" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C8FF00] text-[#07080A] shadow-[0_0_24px_-4px_rgba(200,255,0,0.55)]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 4L4.5 19.5h3.6l3.9-8.4 3.9 8.4h3.6L12 4z" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <div className="leading-none">
              <span className="block font-display text-2xl font-black uppercase tracking-[0.08em] text-white">
                APEX
              </span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#C8FF00]">
                Academia & Performance
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#9A9FA8] lg:flex">
            <a href="#estrutura" className="transition hover:text-white">
              Estrutura
            </a>
            <a href="#modalidades" className="transition hover:text-white">
              Modalidades
            </a>
            <a href="#planos" className="transition hover:text-white">
              Planos
            </a>
            <a href="#localizacao" className="transition hover:text-white">
              Localização
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <OriginButton href="#experimental" variant="volt" className="h-10 px-4 sm:px-5">
              <span>Aula Grátis</span>
              <ArrowUpRight className="h-4 w-4" />
            </OriginButton>
          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM SHEET MENU */}
      <MobileSheetMenu items={MOBILE_ITEMS} whatsappUrl={DEFAULT_WA} />

      <main>
        {/* HERO SECTION — High-contrast Carbon + Volt Lime + VerticalCutReveal */}
        <section
          id="inicio"
          className="relative overflow-hidden pt-[104px] pb-16 sm:pt-[124px] sm:pb-24"
          style={{
            background:
              "radial-gradient(ellipse 68% 45% at 50% 0%, rgba(200, 255, 0, 0.12), transparent 68%), #07080A",
          }}
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8FF00]/30 bg-[#C8FF00]/10 px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C8FF00]" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8FF00]">
                  Imperatriz · MA · Aberto das 05h30 às 23h
                </span>
              </div>

              <h1 className="mt-6 font-display text-[52px] sm:text-7xl lg:text-[92px] font-black uppercase leading-[0.92] tracking-[-0.01em] text-white">
                <VerticalCutReveal className="justify-center">
                  FORÇA QUE SE CONSTRÓI
                </VerticalCutReveal>{" "}
                <VerticalCutReveal
                  delay={0.28}
                  className="justify-center"
                  wordClassName="text-[#C8FF00] italic"
                >
                  TODO DIA.
                </VerticalCutReveal>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#9A9FA8]">
                Estrutura olímpica climatizada, arena HIIT, spinning de performance e acompanhamento real de professores. O ambiente certo para você treinar sério e manter constância.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
                <OriginButton href="#experimental" variant="volt" size="lg" className="w-full sm:w-auto">
                  <span>Agendar Aula Experimental Grátis</span>
                  <ArrowUpRight className="h-4 w-4" />
                </OriginButton>
                <OriginButton href="#planos" variant="carbon" size="lg" className="w-full sm:w-auto">
                  <span>Ver Planos a partir de R$ 99</span>
                </OriginButton>
              </div>

              {/* Balanced 3-Metric Athletic Strip */}
              <div className="mx-auto mt-12 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5 border-y border-white/[0.08] py-5">
                <div>
                  <p className="font-display text-3xl sm:text-5xl font-black text-white">
                    1.400<span className="text-[#C8FF00]">m²</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#9A9FA8]">
                    Área Climatizada
                  </p>
                </div>
                <div className="border-x border-white/[0.08]">
                  <p className="font-display text-3xl sm:text-5xl font-black text-white">
                    05<span className="text-[#C8FF00]">h30</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#9A9FA8]">
                    Abertura Diária
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-5xl font-black text-white">
                    100<span className="text-[#C8FF00]">%</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] sm:text-xs uppercase tracking-wider text-[#9A9FA8]">
                    Linha Olímpica
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* KINETIC MARQUEE STRIP */}
        <div className="apex-marquee border-y border-[#C8FF00]/20 bg-[#C8FF00] py-3 text-[#07080A]">
          <div className="apex-marquee-track items-center gap-8">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 font-display text-lg sm:text-xl font-black uppercase tracking-[0.12em] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="h-2 w-2 rounded-full bg-[#07080A]" />
              </span>
            ))}
          </div>
        </div>

        {/* #14 CONTAINER SCROLL 3D — ESTRUTURA REAL */}
        <section id="estrutura" className="bg-[#07080A] py-20 sm:py-28">
          <ContainerScroll
            titleComponent={
              <div className="mx-auto max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C8FF00]">
                  Ambiente de Performance
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-6xl font-black uppercase leading-[0.98] text-white">
                  Espaço pensado para foco total no treino
                </h2>
              </div>
            }
          >
            <div className="relative overflow-hidden rounded-[16px] bg-[#07080A]">
              <picture>
                <source srcSet="/assets/img/gym-hero.webp" type="image/webp" />
                <img
                  src="/assets/img/gym-hero.jpg"
                  alt="Salão olímpico da APEX Academia com racks de agachamento e iluminação arquitetônica"
                  className="aspect-[16/9] w-full object-cover"
                  loading="eager"
                />
              </picture>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B0D11] px-4 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#C8FF00]/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#C8FF00]">
                    Salão Olímpico
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#CBD5E1]">
                    Piso Antivibração
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#CBD5E1]">
                    Climatização 21°C
                  </span>
                </div>
                <span className="font-mono text-xs text-[#9A9FA8]">
                  Nova Imperatriz · MA
                </span>
              </div>
            </div>
          </ContainerScroll>

          {/* 4 Pillar Cards with #22 GlowCard */}
          <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Dumbbell,
                  title: "Zero Fila nos Horários de Pico",
                  desc: "Duplicamos os equipamentos mais disputados para seu treino fluir sem pausas longas.",
                },
                {
                  icon: HeartPulse,
                  title: "Bioimpedância Inclusa",
                  desc: "Acompanhe percentual de gordura, massa magra e evolução real com dados claros.",
                },
                {
                  icon: Trophy,
                  title: "Professores no Salão",
                  desc: "Equipe técnica presente corrigindo postura, progressão de carga e segurança.",
                },
                {
                  icon: Clock,
                  title: "Horário Estendido",
                  desc: "Treine cedo antes do trabalho ou até às 23h com estacionamento fácil na porta.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <GlowCard key={item.title} className="p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8FF00]/12 text-[#C8FF00] border border-[#C8FF00]/25">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-extrabold uppercase tracking-wide text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9A9FA8]">
                      {item.desc}
                    </p>
                  </GlowCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* #12 EXPANDABLE TABS — MODALIDADES */}
        <section id="modalidades" className="border-t border-white/[0.08] bg-[#0B0D11] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C8FF00]">
                Modalidades & Zonas de Treino
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-6xl font-black uppercase leading-[0.98] text-white">
                Tudo o que seu corpo precisa no mesmo clube
              </h2>
              <div className="mt-8 flex justify-center">
                <ExpandableTabs
                  tabs={MODALIDADES_TABS}
                  activeId={activeTab}
                  onSelect={setActiveTab}
                />
              </div>
            </div>

            <div className="mt-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 items-center gap-8 rounded-[24px] border border-white/[0.1] bg-[#101216] p-4 sm:p-6 lg:grid-cols-12 lg:p-8"
                >
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-2xl border border-white/[0.08]">
                      <picture>
                        <source srcSet={currentMod.webp} type="image/webp" />
                        <img
                          src={currentMod.img}
                          alt={currentMod.title}
                          className="aspect-[16/10] w-full object-cover"
                          loading="lazy"
                        />
                      </picture>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8FF00]">
                      {currentMod.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-3xl sm:text-4xl font-black uppercase leading-[1.02] text-white">
                      {currentMod.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9A9FA8]">
                      {currentMod.desc}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {currentMod.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/[0.08] bg-[#07080A] px-3 py-3 text-center"
                        >
                          <p className="font-display text-2xl sm:text-3xl font-black text-[#C8FF00]">
                            {m.value}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#9A9FA8]">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <ul className="mt-6 space-y-2.5">
                      {currentMod.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[#D4D8DF]">
                          <Activity className="mt-0.5 h-4 w-4 shrink-0 text-[#C8FF00]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* #25 / #26 PRICING SECTION */}
        <PricingSection
          onSelectPlan={(planName, billing, price) =>
            openWhatsApp(
              `Olá! Tenho interesse no plano ${planName} (${billing} — R$ ${price}/mês) na APEX Academia em Imperatriz.`
            )
          }
        />

        {/* INTERACTIVE GOAL & FREE TRIAL CONFIGURATOR */}
        <section id="experimental" className="border-t border-white/[0.08] bg-[#0B0D11] py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[26px] border border-[#C8FF00]/30 bg-gradient-to-b from-[#13170F] to-[#0E1015] p-6 sm:p-10 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.9)]">
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF00]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#C8FF00]">
                  <Sparkles className="h-3.5 w-3.5" />
                  1ª Aula Experimental Gratuita
                </span>
                <h2 className="mt-4 font-display text-3xl sm:text-5xl font-black uppercase leading-none text-white">
                  Teste a APEX na prática hoje
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#9A9FA8]">
                  Escolha seu objetivo e o melhor horário. Nossa equipe reserva seu passe gratuito direto no WhatsApp.
                </p>
              </div>

              <div className="mt-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A9FA8]">
                  Qual é o seu objetivo principal?
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {GOALS.map((g) => {
                    const active = selectedGoal === g.id;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setSelectedGoal(g.id)}
                        className={`rounded-xl border px-4 py-3 text-left transition cursor-pointer ${
                          active
                            ? "border-[#C8FF00] bg-[#C8FF00]/15 text-white"
                            : "border-white/[0.1] bg-[#07080A]/70 text-[#CBD5E1] hover:border-white/25"
                        }`}
                      >
                        <p className="font-display text-lg font-extrabold uppercase tracking-wide">
                          {g.label}
                        </p>
                        <p className="text-xs text-[#9A9FA8]">{g.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A9FA8]">
                  Qual turno você prefere treinar?
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SCHEDULES.map((slot) => {
                    const active = selectedPeriod === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedPeriod(slot)}
                        className={`rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                          active
                            ? "border-[#C8FF00] bg-[#C8FF00] text-[#07080A]"
                            : "border-white/[0.12] bg-[#07080A] text-[#CBD5E1] hover:border-white/30"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
                <div className="flex items-center gap-2 text-xs text-[#9A9FA8]">
                  <ShieldCheck className="h-4 w-4 text-[#C8FF00]" />
                  <span>Sem compromisso e sem precisar cadastrar cartão</span>
                </div>
                <OriginButton
                  variant="volt"
                  size="lg"
                  className="w-full sm:w-auto"
                  onClick={() =>
                    openWhatsApp(
                      `Olá! Quero agendar minha aula experimental gratuita na APEX Academia.\n• Objetivo: ${selectedGoal}\n• Turno preferido: ${selectedPeriod}`
                    )
                  }
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Reservar Passe no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </OriginButton>
              </div>
            </div>
          </div>
        </section>

        {/* LOCATION & CUSTOM ATHLETIC FOOTER (Maranhão Default) */}
        <footer id="localizacao" className="border-t border-white/[0.08] bg-[#07080A] pt-20 pb-28 lg:pb-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C8FF00]">
                  Venha Treinar Conosco
                </p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-black uppercase leading-none text-white">
                  Unidade Imperatriz
                </h2>
                <div className="mt-6 space-y-4 text-sm text-[#CBD5E1]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C8FF00]" />
                    <div>
                      <p className="font-semibold text-white">Av. Bernardo Sayão, 1420</p>
                      <p className="text-[#9A9FA8]">Nova Imperatriz · Imperatriz – MA, 65907-000</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C8FF00]" />
                    <div>
                      <p className="font-semibold text-white">Horário de Funcionamento</p>
                      <p className="text-[#9A9FA8]">Seg a Sex: 05h30 às 23h · Sáb: 07h às 18h · Dom: 08h às 14h</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C8FF00]" />
                    <div>
                      <p className="font-semibold text-white">Atendimento & Matrículas</p>
                      <a
                        href={DEFAULT_WA}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C8FF00] hover:underline"
                      >
                        WhatsApp {WHATSAPP_DISPLAY}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101216]">
                  <iframe
                    title="Mapa APEX Academia Imperatriz - MA"
                    src="https://www.google.com/maps?q=Imperatriz+-+MA&output=embed"
                    className="h-[260px] sm:h-[300px] w-full border-0 grayscale invert-[0.9] contrast-[1.1]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#737882] sm:flex-row">
              <div className="flex items-center gap-2.5">
                <span className="font-display text-lg font-black uppercase tracking-widest text-white">
                  APEX ACADEMIA
                </span>
                <span>·</span>
                <span>Performance & Musculação · Imperatriz – MA</span>
              </div>
              <p>© 2026 APEX Academia. Todos os direitos reservados.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
