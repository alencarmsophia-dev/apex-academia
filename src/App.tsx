import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Dumbbell,
  Flame,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { ApexLogo } from "./components/ui/apex-logo";
import { AuroraBackground } from "./components/ui/aurora-background";
import { ContainerScroll } from "./components/ui/container-scroll-animation";
import { ExpandableTabs, type TabItem } from "./components/ui/expandable-tabs";
import { GlowCard } from "./components/ui/glow-card";
import { LocationMap } from "./components/ui/location-map";
import { OriginButton } from "./components/ui/origin-button";
import { PricingSection, type PricingTier } from "./components/ui/pricing-section";
import { TubelightNavbar, type NavItem } from "./components/ui/tubelight-navbar";
import { VerticalCutReveal } from "./components/ui/vertical-cut-reveal";

const WHATSAPP_NUMBER = "5599984731371";
const WHATSAPP_DISPLAY = "(99) 98473-1371";
const ADDRESS_LINE = "Av. Bernardo Sayão, 1420 · Nova Imperatriz · Imperatriz – MA, 65907-000";

const NAV_ITEMS: NavItem[] = [
  { id: "inicio", name: "Início", href: "#inicio" },
  { id: "estrutura", name: "Estrutura", href: "#estrutura" },
  { id: "modalidades", name: "Modalidades", href: "#modalidades" },
  { id: "planos", name: "Planos", href: "#planos" },
  { id: "unidade", name: "Unidade", href: "#unidade" },
];

const MOBILE_DRAWER_LINKS = [
  { id: "inicio", name: "Início", href: "#inicio" },
  { id: "estrutura", name: "Estrutura", href: "#estrutura" },
  { id: "modalidades", name: "Modalidades", href: "#modalidades" },
  { id: "planos", name: "Planos", href: "#planos" },
  { id: "experimental", name: "Aula Experimental", href: "#experimental" },
  { id: "unidade", name: "Unidade Imperatriz", href: "#unidade" },
];

const HERO_STATS = [
  { value: "2.400 m²", label: "Estrutura climatizada" },
  { value: "100%", label: "Equipamentos importados" },
  { value: "InBody", label: "Avaliação mensal inclusa" },
  { value: "05h30–23h", label: "Segunda a sexta-feira" },
];

const MARQUEE_ITEMS = [
  "MUSCULAÇÃO OLÍMPICA",
  "ARENA HIIT",
  "CARDIO & RECOVERY",
  "BIOMECÂNICA DE PRECISÃO",
  "AVALIAÇÃO INBODY",
  "IMPERATRIZ – MA",
  "SEM FIDELIDADE",
];

const STRUCTURE_PILLARS = [
  {
    icon: Dumbbell,
    kicker: "01 · FORÇA",
    title: "Biomecânica Olímpica",
    description:
      "Linha completa articulada e plataformas olímpicas calibradas para hipertrofia limpa, estabilidade articular e progressão de carga real.",
  },
  {
    icon: Activity,
    kicker: "02 · DIAGNÓSTICO",
    title: "Bioimpedância InBody",
    description:
      "Mapeamento preciso de massa magra, gordura visceral e simetria muscular a cada ciclo para ajustar treino e dieta sem achismos.",
  },
  {
    icon: Flame,
    kicker: "03 · METABÓLICO",
    title: "Arena HIIT & Turmas",
    description:
      "Piso amortecido de alto impacto, trenós, kettlebells profissionais e sessões guiadas de 40 minutos com controle de frequência cardíaca.",
  },
  {
    icon: HeartPulse,
    kicker: "04 · LONGEVIDADE",
    title: "Recovery & Conforto",
    description:
      "Climatização industrial silenciosa, vestiários com acabamento arquitetônico, armários eletrônicos e espaço de mobilidade pós-treino.",
  },
];

const MODALITY_TABS: TabItem[] = [
  { id: "forca", label: "Força", icon: Dumbbell },
  { id: "hiit", label: "HIIT", icon: Flame },
  { id: "cardio", label: "Cardio & Recovery", icon: HeartPulse },
];

interface ModalityDetail {
  id: string;
  shortLabel: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  imageWebp: string;
  imageJpg: string;
  intensity: string;
  duration: string;
  level: string;
  highlights: string[];
}

const MODALITIES: Record<string, ModalityDetail> = {
  forca: {
    id: "forca",
    shortLabel: "Força",
    tag: "HIPERTROFIA & BIOMECÂNICA",
    title: "Musculação de Alta Precisão",
    subtitle: "Força estrutural com acompanhamento técnico presente no salão.",
    description:
      "Salão amplo, espaçamento confortável entre máquinas e curadoria de equipamentos com curva de resistência suave para proteger articulações e maximizar recrutamento muscular.",
    imageWebp: "/assets/img/gym-forca.webp",
    imageJpg: "/assets/img/gym-forca.jpg",
    intensity: "Moderada a Alta",
    duration: "45–70 min",
    level: "Iniciante ao Avançado",
    highlights: [
      "Professores especialistas em biomecânica no salão o dia todo",
      "Plataformas de levantamento olímpico e gaiolas de agachamento",
      "Periodização digital atualizada no app a cada 6 semanas",
    ],
  },
  hiit: {
    id: "hiit",
    shortLabel: "HIIT",
    tag: "CONDICIONAMENTO METABÓLICO",
    title: "Arena HIIT & Performance",
    subtitle: "Alta queima calórica com técnica, ritmo e energia de equipe.",
    description:
      "Treinos intervalados estruturados em blocos curtos de potência, agilidade e resistência. Ideal para acelerar o metabolismo e elevar o VO2 máximo em 40 minutos.",
    imageWebp: "/assets/img/gym-hiit.webp",
    imageJpg: "/assets/img/gym-hiit.jpg",
    intensity: "Alta",
    duration: "40 min",
    level: "Adaptável ao seu ritmo",
    highlights: [
      "Turmas reduzidas com correção postural em tempo real",
      "Remo indoor, AirBike, SkiErg e pista de trenó",
      "Horários de manhã, almoço e noite de segunda a sábado",
    ],
  },
  cardio: {
    id: "cardio",
    shortLabel: "Cardio & Recovery",
    tag: "RESISTÊNCIA & RECUPERAÇÃO",
    title: "Cardio Inteligente & Mobilidade",
    subtitle: "Fôlego, saúde cardiovascular e recuperação muscular acelerada.",
    description:
      "Esteiras de baixa absorção de impacto, bikes ergométricas silenciosas e zona dedicada a alongamento, liberação miofascial e mobilidade articular.",
    imageWebp: "/assets/img/gym-cardio.webp",
    imageJpg: "/assets/img/gym-cardio.jpg",
    intensity: "Leve a Moderada",
    duration: "30–50 min",
    level: "Todos os níveis",
    highlights: [
      "Zonas de treinamento cardíaco monitoradas para queima limpa",
      "Área de mobilidade, core e liberação miofascial",
      "Climatização estável e acústica pensada para foco total",
    ],
  },
};

const PRICING_TIERS: PricingTier[] = [
  {
    id: "essential",
    name: "APEX Essential",
    description: "Acesso completo ao salão de musculação e zona de cardio em todos os horários.",
    monthlyPrice: 149,
    annualPrice: 119,
    features: [
      "Acesso livre todos os dias da semana",
      "Salão completo de musculação olímpica e cardio",
      "Treino personalizado no app APEX",
      "Vestiários premium com armários digitais",
    ],
    ctaLabel: "Começar no Essential",
    waMessage: "Olá! Quero me matricular no plano APEX Essential",
  },
  {
    id: "performance",
    name: "APEX Performance",
    badge: "Mais Escolhido",
    featured: true,
    description: "Para quem busca evolução constante com Arena HIIT, InBody e acompanhamento próximo.",
    monthlyPrice: 199,
    annualPrice: 159,
    features: [
      "Tudo do plano APEX Essential",
      "Acesso ilimitado à Arena HIIT e turmas coletivas",
      "1 avaliação de bioimpedância InBody por mês",
      "Ajuste de periodização com professor a cada 4 semanas",
      "2 convites mensais para treinar com convidados",
    ],
    ctaLabel: "Escolher Performance",
    waMessage: "Olá! Quero me matricular no plano APEX Performance",
  },
  {
    id: "black",
    name: "APEX Black VIP",
    badge: "Exclusivo",
    description: "Experiência completa com recovery, estacionamento dedicado e acompanhamento individual.",
    monthlyPrice: 289,
    annualPrice: 229,
    features: [
      "Tudo do plano APEX Performance",
      "4 sessões mensais de acompanhamento individual",
      "Acesso prioritário à área de Recovery & Mobilidade",
      "Avaliação InBody quinzenal com relatório comparativo",
      "Convidados ilimitados aos finais de semana",
    ],
    ctaLabel: "Garantir Black VIP",
    waMessage: "Olá! Quero saber mais sobre o plano APEX Black VIP",
  },
];

const TRIAL_GOALS = [
  "Hipertrofia e ganho de força",
  "Emagrecimento e condicionamento",
  "Saúde, energia e rotina ativa",
  "Performance esportiva",
];

const TRIAL_TIMES = [
  "Manhã (05h30 – 10h)",
  "Almoço (11h – 14h)",
  "Tarde (14h – 17h30)",
  "Noite (18h – 23h)",
];

export default function App() {
  const [activeNav, setActiveNav] = useState("inicio");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModality, setActiveModality] = useState("forca");
  const [selectedGoal, setSelectedGoal] = useState(TRIAL_GOALS[0]);
  const [selectedTime, setSelectedTime] = useState(TRIAL_TIMES[3]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Sync active section with TubelightNavbar via IntersectionObserver
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string, href: string) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const currentModality = MODALITIES[activeModality] ?? MODALITIES.forca;

  const trialWaLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá! Quero agendar minha aula experimental gratuita na APEX Academia.\n• Objetivo: ${selectedGoal}\n• Melhor horário: ${selectedTime}`
  )}`;

  const directWaLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Vim pelo site da APEX Academia e gostaria de conhecer os planos e agendar uma visita."
  )}`;

  return (
    <div className="min-h-screen bg-[#0A0A09] text-[#F5F1E8] selection:bg-[#D8B888] selection:text-[#0A0A09]">
      {/* ================= HEADER ================= */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#D8B888]/12 bg-[#0A0A09]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("inicio", "#inicio");
            }}
            aria-label="APEX Academia - Início"
          >
            <ApexLogo size="md" />
          </a>

          {/* Desktop Centered Tubelight Navbar */}
          <TubelightNavbar
            items={NAV_ITEMS}
            activeId={activeNav}
            onSelect={scrollToSection}
          />

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <OriginButton
              href="#experimental"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("experimental", "#experimental");
              }}
              variant="primary"
              className="px-5 py-2.5 text-xs uppercase tracking-[0.14em]"
            >
              <span>Experimente</span>
              <ArrowUpRight className="h-4 w-4" />
            </OriginButton>
          </div>

          {/* Mobile Single Clean Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D8B888]/18 bg-[#12110F] text-[#F5F1E8] transition-colors hover:border-[#D8B888]/45 hover:text-[#D8B888] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* ================= MOBILE FULL-HEIGHT OBSIDIAN DRAWER ================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              aria-label="Menu móvel"
              className="fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col justify-between border-l border-[#D8B888]/18 bg-[#0C0B0A] p-6 shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <ApexLogo size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Fechar menu"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D8B888]/25 bg-[#151411] text-[#F5F1E8] transition-colors hover:border-[#D8B888] hover:text-[#D8B888]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-1.5">
                  {MOBILE_DRAWER_LINKS.map((item) => {
                    const isActive = activeNav === item.id;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.id, item.href);
                        }}
                        className={`flex items-center justify-between rounded-lg px-4 py-3.5 text-base font-medium transition-colors ${
                          isActive
                            ? "border border-[#D8B888]/30 bg-[#D8B888]/12 text-[#D8B888]"
                            : "text-[#DDD7CB] hover:bg-white/[0.04] hover:text-[#F5F1E8]"
                        }`}
                      >
                        <span>{item.name}</span>
                        <ArrowRight className="h-4 w-4 opacity-60" />
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-white/[0.08] pt-5">
                <div className="text-xs leading-relaxed text-[#9E978B]">
                  <p className="font-mono-tech uppercase tracking-[0.16em] text-[#D8B888]">
                    Imperatriz – MA
                  </p>
                  <p className="mt-1">Av. Bernardo Sayão, 1420 · Nova Imperatriz</p>
                  <p className="mt-0.5">Seg–Sex: 05h30 às 23h · Sáb: 07h às 18h</p>
                </div>

                <OriginButton
                  href={directWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full py-3.5 text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Falar no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </OriginButton>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ================= HERO EDITORIAL FULL-BLEED ================= */}
      <section
        id="inicio"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[72px] sm:pt-20"
      >
        {/* Full-bleed dark editorial photography */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <picture>
            <source srcSet="/assets/img/gym-hero.webp" type="image/webp" />
            <img
              src="/assets/img/gym-hero.jpg"
              alt="Atleta treinando na APEX Academia em ambiente obsidian de alta performance"
              className="h-full w-full object-cover object-[74%_center] sm:object-[78%_center] lg:object-right opacity-90"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          {/* Left-anchored obsidian vignette for pristine legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,10,9,0.96) 0%, rgba(10,10,9,0.84) 38%, rgba(10,10,9,0.42) 68%, rgba(10,10,9,0.28) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,9,0.72) 0%, rgba(10,10,9,0.12) 28%, rgba(10,10,9,0.18) 72%, rgba(10,10,9,0.98) 100%)",
            }}
          />
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            {/* Eyebrow Kicker with Gold Hairline Dash */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex items-center gap-3.5"
            >
              <span className="h-[1.5px] w-7 shrink-0 bg-[#D8B888]" />
              <span className="font-mono-tech text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#D8B888]">
                Mais que treino. Um novo estilo de vida.
              </span>
            </motion.div>

            {/* Monumental Condensed Uppercase Headline */}
            <h1 className="font-display text-[clamp(3.2rem,12.5vw,6.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.01em]">
              <VerticalCutReveal
                lines={[
                  { text: "SEU PRÓXIMO", highlight: false },
                  { text: "NÍVEL", highlight: false, accentSuffix: "COMEÇA" },
                  { text: "AQUI.", highlight: true },
                ]}
              />
            </h1>

            {/* Editorial Lead Copy */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
              className="mt-6 max-w-md text-base leading-relaxed text-[#CFC8BC] sm:text-lg"
            >
              Transforme sua energia em evolução. Um espaço de alta performance
              em Imperatriz para ir além, no seu próprio ritmo.
            </motion.p>

            {/* Architectural CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8"
            >
              <OriginButton
                href="#experimental"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("experimental", "#experimental");
                }}
                variant="primary"
                className="w-full justify-between sm:w-auto sm:min-w-[260px]"
              >
                <span>Experimente a APEX</span>
                <ArrowUpRight className="h-5 w-5" />
              </OriginButton>

              <a
                href="#modalidades"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("modalidades", "#modalidades");
                }}
                className="group inline-flex items-center gap-3 py-2 text-[15px] font-medium text-[#F5F1E8] transition-colors hover:text-[#D8B888]"
              >
                <span>Conheça as modalidades</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Subtle Trust Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.62 }}
              className="mt-8 flex items-center gap-2.5 text-xs sm:text-[13px] text-[#9E978B]"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#D8B888]" />
              <span>Todos os níveis. Um mesmo propósito: evoluir.</span>
            </motion.div>
          </div>
        </div>

        {/* Clean Responsive Bottom Metrics Strip */}
        <div className="relative z-10 border-t border-[#D8B888]/12 bg-[#0A0A09]/80 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/[0.06] sm:divide-y-0 lg:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="px-4 py-4 sm:px-6 sm:py-5">
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#D8B888]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-[#9E978B]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REFINED OBSIDIAN MARQUEE ================= */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#D8B888]/15 bg-[#11100E] py-3.5"
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.26em] text-[#D8B888]">
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#D8B888]/45" />
            </div>
          ))}
        </div>
      </div>

      {/* ================= ESTRUTURA + 3D CONTAINER SCROLL ================= */}
      <section id="estrutura" className="relative bg-[#0A0A09] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <ContainerScroll
            titleComponent={
              <div>
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span className="h-[1px] w-6 bg-[#D8B888]" />
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D8B888]">
                    Arquitetura de Performance
                  </span>
                  <span className="h-[1px] w-6 bg-[#D8B888]" />
                </div>
                <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase leading-[0.98] text-[#F5F1E8]">
                  Um espaço desenhado para{" "}
                  <span className="text-[#D8B888]">constância real</span>
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-[#9E978B]">
                  Iluminação cênica, equipamentos importados e acompanhamento técnico
                  integrado ao seu aplicativo de evolução — sem filas e sem improviso.
                </p>
              </div>
            }
          >
            {/* Inner 3D Showcase Frame */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12">
              <div className="relative h-64 sm:h-80 lg:col-span-7 lg:h-[420px]">
                <picture>
                  <source srcSet="/assets/img/gym-forca.webp" type="image/webp" />
                  <img
                    src="/assets/img/gym-forca.jpg"
                    alt="Salão de musculação de alta precisão da APEX Academia"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0A0A09]" />
                <div className="absolute bottom-4 left-4 rounded-md border border-[#D8B888]/30 bg-[#0A0A09]/85 px-3.5 py-2 backdrop-blur-md">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D8B888]">
                    Unidade Nova Imperatriz
                  </p>
                  <p className="text-xs font-medium text-[#F5F1E8]">
                    Salão principal · Climatização 21 °C
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#0E0D0B] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8B888]/25 bg-[#D8B888]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D8B888]">
                    <Zap className="h-3 w-3" />
                    Método APEX
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-[#F5F1E8]">
                    Treino, métrica e evolução no mesmo fluxo
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9E978B]">
                    Cada aluno recebe avaliação física completa e acompanhamento
                    próximo para sair da estagnação já nas primeiras quatro semanas.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-5">
                  <div className="rounded-lg border border-white/[0.06] bg-[#141310] p-3.5">
                    <p className="font-display text-2xl font-bold text-[#D8B888]">+42</p>
                    <p className="text-[11px] text-[#9E978B]">Estações articuladas</p>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-[#141310] p-3.5">
                    <p className="font-display text-2xl font-bold text-[#F5F1E8]">4.9 ★</p>
                    <p className="text-[11px] text-[#9E978B]">Avaliação dos alunos</p>
                  </div>
                </div>
              </div>
            </div>
          </ContainerScroll>

          {/* 4 Pillars GlowCard Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STRUCTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <GlowCard key={pillar.title} className="p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D8B888]/25 bg-[#D8B888]/10 text-[#D8B888]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D8B888]">
                    {pillar.kicker}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-[#F5F1E8]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9E978B]">
                    {pillar.description}
                  </p>
                </GlowCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= MODALIDADES + EXPANDABLE TABS ================= */}
      <section
        id="modalidades"
        className="relative border-t border-white/[0.06] bg-[#0D0C0A] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#D8B888]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D8B888]">
                  Modalidades
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase leading-[0.98] text-[#F5F1E8]">
                Treine do jeito que o seu{" "}
                <span className="text-[#D8B888]">objetivo pede</span>
              </h2>
            </div>

            <ExpandableTabs
              tabs={MODALITY_TABS}
              activeId={activeModality}
              onChange={setActiveModality}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentModality.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
            >
              {/* Modality Visual */}
              <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-[#D8B888]/18 bg-[#12110F] sm:min-h-[380px] lg:col-span-7">
                <picture>
                  <source srcSet={currentModality.imageWebp} type="image/webp" />
                  <img
                    src={currentModality.imageJpg}
                    alt={currentModality.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-[#0A0A09]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-[4px] border border-[#D8B888]/35 bg-[#0A0A09]/85 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D8B888] backdrop-blur-md">
                    {currentModality.tag}
                  </span>
                  <div className="flex items-center gap-2 rounded-[4px] border border-white/10 bg-[#0A0A09]/80 px-3 py-1.5 text-xs text-[#DDD7CB] backdrop-blur-md">
                    <Clock className="h-3.5 w-3.5 text-[#D8B888]" />
                    <span>{currentModality.duration}</span>
                  </div>
                </div>
              </div>

              {/* Modality Details */}
              <div className="flex flex-col justify-between rounded-2xl border border-[#D8B888]/15 bg-[#12110F] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-tight text-[#F5F1E8]">
                    {currentModality.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#D8B888]">
                    {currentModality.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#9E978B]">
                    {currentModality.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3 border-y border-white/[0.07] py-4">
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9E978B]">
                        Intensidade
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#F5F1E8]">
                        {currentModality.intensity}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9E978B]">
                        Nível
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#F5F1E8]">
                        {currentModality.level}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {currentModality.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#DDD7CB]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D8B888]/30 bg-[#D8B888]/10 text-[#D8B888]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <OriginButton
                    href="#experimental"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("experimental", "#experimental");
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    <span>Agendar aula de {currentModality.shortLabel}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </OriginButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ================= PLANOS + AURORA BACKGROUND ================= */}
      <AuroraBackground id="planos" intensity="subtle" className="border-t border-white/[0.06]">
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <div className="mb-3 inline-flex items-center gap-2.5">
                <span className="h-[1px] w-6 bg-[#D8B888]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D8B888]">
                  Planos Transparentes
                </span>
                <span className="h-[1px] w-6 bg-[#D8B888]" />
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase leading-[0.98] text-[#F5F1E8]">
                Invista na sua melhor{" "}
                <span className="text-[#D8B888]">versão</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#9E978B]">
                Sem letras miúdas, sem taxa de adesão escondida e com liberdade para
                escolher o plano ideal para o seu ritmo.
              </p>
            </div>

            <PricingSection tiers={PRICING_TIERS} whatsappNumber={WHATSAPP_NUMBER} />
          </div>
        </section>
      </AuroraBackground>

      {/* ================= AULA EXPERIMENTAL INTERATIVA ================= */}
      <section
        id="experimental"
        className="relative border-t border-white/[0.06] bg-[#0D0C0A] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-5xl">
          <div className="overflow-hidden rounded-2xl border border-[#D8B888]/22 bg-gradient-to-br from-[#171511] via-[#11100E] to-[#0B0A09] p-6 sm:p-10 lg:p-12 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-[4px] border border-[#D8B888]/30 bg-[#D8B888]/10 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D8B888]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Convite VIP Gratuito
                </span>
                <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.96] text-[#F5F1E8]">
                  Viva a experiência{" "}
                  <span className="text-[#D8B888]">APEX</span> na prática
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#9E978B]">
                  Escolha seu objetivo e o melhor período. Nossa equipe em
                  Imperatriz prepara sua recepção, apresenta a estrutura e libera
                  seu treino experimental sem custo.
                </p>

                <div className="mt-6 flex items-center gap-3 text-xs text-[#DDD7CB]">
                  <Trophy className="h-4 w-4 shrink-0 text-[#D8B888]" />
                  <span>Resposta rápida no WhatsApp em minutos</span>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-7">
                {/* Step 1: Goal */}
                <div>
                  <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D8B888]">
                    01 · Qual é o seu objetivo principal?
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {TRIAL_GOALS.map((goal) => {
                      const active = selectedGoal === goal;
                      return (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => setSelectedGoal(goal)}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-4 py-3 text-left text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                            active
                              ? "border-[#D8B888] bg-[#D8B888]/14 text-[#F5F1E8]"
                              : "border-white/10 bg-[#0B0A09]/70 text-[#9E978B] hover:border-[#D8B888]/35 hover:text-[#F5F1E8]"
                          }`}
                        >
                          <span>{goal}</span>
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              active
                                ? "border-[#D8B888] bg-[#D8B888] text-[#0A0A09]"
                                : "border-white/20"
                            }`}
                          >
                            {active && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Time */}
                <div>
                  <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#D8B888]">
                    02 · Qual horário funciona melhor para você?
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {TRIAL_TIMES.map((time) => {
                      const active = selectedTime === time;
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                            active
                              ? "border-[#D8B888] bg-[#D8B888]/14 text-[#F5F1E8]"
                              : "border-white/10 bg-[#0B0A09]/70 text-[#9E978B] hover:border-[#D8B888]/35 hover:text-[#F5F1E8]"
                          }`}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <OriginButton
                  href={trialWaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full justify-between"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4" />
                    Agendar minha aula gratuita
                  </span>
                  <ArrowUpRight className="h-5 w-5" />
                </OriginButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= UNIDADE & BESPOKE LUXURY FOOTER ================= */}
      <footer
        id="unidade"
        className="border-t border-[#D8B888]/15 bg-[#080807] px-5 pt-20 pb-12 sm:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Brand & Maranhão Contact Info */}
            <div className="space-y-6 lg:col-span-5">
              <ApexLogo size="lg" />
              <p className="max-w-md text-sm leading-relaxed text-[#9E978B]">
                Performance, precisão biomecânica e uma estética pensada para
                transformar o hábito de treinar no ponto alto do seu dia em
                Imperatriz – MA.
              </p>

              <div className="space-y-3.5 border-t border-white/[0.07] pt-6 text-sm text-[#DDD7CB]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B888]" />
                  <span>{ADDRESS_LINE}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B888]" />
                  <span>
                    Seg a Sex: 05h30 às 23h · Sáb: 07h às 18h · Dom: 08h às 14h
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#D8B888]" />
                  <a
                    href={directWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#F5F1E8] transition-colors hover:text-[#D8B888]"
                  >
                    WhatsApp {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive 3D Expandable LocationMap */}
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#D8B888]">
                  Localização Interativa · Clique para expandir
                </span>
                <span className="text-xs text-[#9E978B]">Estacionamento próprio</span>
              </div>
              <LocationMap />
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-7 text-xs text-[#9E978B] sm:flex-row">
            <p>© {new Date().getFullYear()} APEX Academia · Imperatriz – MA. Todos os direitos reservados.</p>
            <div className="flex items-center gap-6">
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("inicio", "#inicio");
                }}
                className="transition-colors hover:text-[#D8B888]"
              >
                Voltar ao topo
              </a>
              <a
                href={directWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D8B888] hover:underline"
              >
                <span>Atendimento WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
