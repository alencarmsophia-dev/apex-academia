import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  CreditCard,
  Dumbbell,
  Flame,
  HeartPulse,
  Home,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { ApexLogo } from "./components/ui/apex-logo";
import {
  BellSparkIcon,
  KineticFlameIcon,
  PulseHeartIcon,
  SendStateIcon,
  SuccessStateIcon,
} from "./components/ui/animated-state-icons";
import { AuroraBackground } from "./components/ui/aurora-background";
import { ContainerScroll } from "./components/ui/container-scroll-animation";
import { ExpandableTabs, type ExpandableTabItem } from "./components/ui/expandable-tabs";
import { GlowCard } from "./components/ui/glow-card";
import {
  LiquidButton,
  LiquidGlassFilter,
  MetalButton,
} from "./components/ui/liquid-metal-buttons";
import { LiquidMorphMenu, type LiquidMenuItem } from "./components/ui/liquid-morph-menu";
import { PricingSection, type PricingTier } from "./components/ui/pricing-section";
import { TubelightNavbar, type TubelightNavItem } from "./components/ui/tubelight-navbar";
import { VerticalCutReveal } from "./components/ui/vertical-cut-reveal";

const WHATSAPP_NUMBER = "5599984731371";
const WHATSAPP_DISPLAY = "(99) 98473-1371";
const ADDRESS_LINE = "Av. Bernardo Sayão, 1420 · Nova Imperatriz · Imperatriz – MA, 65907-000";
const GOOGLE_MAPS_EMBED =
  "https://maps.google.com/maps?q=Av.%20Bernardo%20Say%C3%A3o,%201420,%20Nova%20Imperatriz,%20Imperatriz%20-%20MA&t=&z=16&ie=UTF8&iwloc=&output=embed";
const GOOGLE_MAPS_DIRECT =
  "https://www.google.com/maps/search/?api=1&query=Av.+Bernardo+Sayao+1420+Nova+Imperatriz+Imperatriz+MA";

const DESKTOP_NAV: TubelightNavItem[] = [
  { id: "inicio", name: "Início", href: "#inicio", icon: Home },
  { id: "estrutura", name: "Estrutura", href: "#estrutura", icon: Layers },
  { id: "modalidades", name: "Modalidades", href: "#modalidades", icon: Flame },
  { id: "planos", name: "Planos", href: "#planos", icon: CreditCard },
  { id: "unidade", name: "Unidade", href: "#unidade", icon: Compass },
];

const MOBILE_LIQUID_ITEMS: LiquidMenuItem[] = [
  { id: "inicio", label: "Início", href: "#inicio" },
  { id: "estrutura", label: "Estrutura", href: "#estrutura" },
  { id: "modalidades", label: "Modalidades", href: "#modalidades" },
  { id: "planos", label: "Planos", href: "#planos" },
  { id: "experimental", label: "Aula Grátis", href: "#experimental" },
  { id: "unidade", label: "Unidade", href: "#unidade" },
];

const HERO_STATS = [
  { value: "2.400 m²", label: "Clube climatizado", accent: "from-[#FF5A1F] to-[#FF9F1C]" },
  { value: "+42", label: "Estações importadas", accent: "from-[#0EA5E9] to-[#38BDF8]" },
  { value: "InBody", label: "Bioimpedância mensal", accent: "from-[#F59E0B] to-[#FBBF24]" },
  { value: "05h30–23h", label: "Segunda a sexta", accent: "from-[#FF5A1F] to-[#38BDF8]" },
];

const MARQUEE_ITEMS = [
  "MUSCULAÇÃO OLÍMPICA",
  "ARENA HIIT",
  "CARDIO & RECOVERY",
  "BIOMECÂNICA DE PRECISÃO",
  "AVALIAÇÃO INBODY",
  "IMPERATRIZ – MA",
  "ZERO TAXA DE MATRÍCULA",
];

const STRUCTURE_PILLARS = [
  {
    renderIcon: () => <KineticFlameIcon size={30} color="#FF5A1F" />,
    kicker: "01 · FORÇA",
    title: "Biomecânica Olímpica",
    description:
      "Equipamentos articulados de última geração e plataformas olímpicas calibradas para hipertrofia limpa e progressão real de carga.",
    glow: "rgba(255, 90, 31, 0.24)",
    accentTop: "from-[#FF5A1F] via-[#FF9F1C] to-transparent",
    kickerColor: "text-[#FF8A3D]",
  },
  {
    renderIcon: () => <PulseHeartIcon size={30} color="#38BDF8" />,
    kicker: "02 · DIAGNÓSTICO",
    title: "Bioimpedância InBody",
    description:
      "Leitura completa de massa magra, gordura visceral e simetria muscular para ajustar seu treino com dados reais, sem achismos.",
    glow: "rgba(14, 165, 233, 0.24)",
    accentTop: "from-[#0EA5E9] via-[#38BDF8] to-transparent",
    kickerColor: "text-[#38BDF8]",
  },
  {
    renderIcon: () => <SuccessStateIcon size={30} color="#FBBF24" />,
    kicker: "03 · METABÓLICO",
    title: "Arena HIIT & Turmas",
    description:
      "Piso amortecido de alta absorção, trenós, AirBikes, kettlebells e sessões coletivas de 40 minutos com acompanhamento próximo.",
    glow: "rgba(245, 158, 11, 0.24)",
    accentTop: "from-[#F59E0B] via-[#FBBF24] to-transparent",
    kickerColor: "text-[#FBBF24]",
  },
  {
    renderIcon: () => <BellSparkIcon size={30} color="#818CF8" />,
    kicker: "04 · CONFORTO",
    title: "Recovery & Acústica",
    description:
      "Climatização industrial silenciosa em 21 °C, iluminação cênica confortável, vestiários amplos e área de mobilidade pós-treino.",
    glow: "rgba(129, 140, 248, 0.24)",
    accentTop: "from-[#6366F1] via-[#818CF8] to-transparent",
    kickerColor: "text-[#A5B4FC]",
  },
];

const MODALITY_TABS: ExpandableTabItem[] = [
  {
    id: "forca",
    label: "Força & Hipertrofia",
    icon: Dumbbell,
    accentGradient: "from-[#FF5A1F] to-[#FF9F1C]",
  },
  {
    id: "hiit",
    label: "Arena HIIT",
    icon: Flame,
    accentGradient: "from-[#F97316] to-[#EF4444]",
  },
  {
    id: "cardio",
    label: "Cardio & Recovery",
    icon: HeartPulse,
    accentGradient: "from-[#0EA5E9] to-[#2563EB]",
  },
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
  intensityPercent: number;
  duration: string;
  level: string;
  badgeColor: string;
  barGradient: string;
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
      "Salão amplo, espaçamento confortável entre máquinas e curadoria de equipamentos com curva de resistência suave para proteger articulações e acelerar resultados.",
    imageWebp: "/assets/img/gym-forca.webp",
    imageJpg: "/assets/img/gym-forca.jpg",
    intensity: "Moderada a Alta",
    intensityPercent: 86,
    duration: "45–70 min",
    level: "Iniciante ao Avançado",
    badgeColor: "border-[#FF5A1F]/40 bg-[#FF5A1F]/15 text-[#FF8A3D]",
    barGradient: "from-[#FF5A1F] to-[#FF9F1C]",
    highlights: [
      "Professores especialistas em biomecânica no salão o dia inteiro",
      "Plataformas olímpicas e gaiolas livres para treinos completos",
      "Periodização atualizada no app APEX a cada 6 semanas",
    ],
  },
  hiit: {
    id: "hiit",
    shortLabel: "Arena HIIT",
    tag: "CONDICIONAMENTO METABÓLICO",
    title: "Arena HIIT & Performance",
    subtitle: "Alta queima calórica com técnica, ritmo e energia de equipe.",
    description:
      "Treinos intervalados estruturados em blocos curtos de potência, agilidade e resistência. Perfeito para destravar o metabolismo e elevar o fôlego em 40 minutos.",
    imageWebp: "/assets/img/gym-hiit.webp",
    imageJpg: "/assets/img/gym-hiit.jpg",
    intensity: "Explosiva",
    intensityPercent: 96,
    duration: "40 min",
    level: "Adaptável ao seu ritmo",
    badgeColor: "border-[#F97316]/40 bg-[#F97316]/15 text-[#FDBA74]",
    barGradient: "from-[#F97316] to-[#EF4444]",
    highlights: [
      "Turmas reduzidas com correção postural em tempo real",
      "Remo indoor, AirBike, SkiErg e pista de trenó profissional",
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
      "Esteiras de baixa absorção de impacto, bikes silenciosas e zona dedicada a alongamento, liberação miofascial e mobilidade articular.",
    imageWebp: "/assets/img/gym-cardio.webp",
    imageJpg: "/assets/img/gym-cardio.jpg",
    intensity: "Leve a Moderada",
    intensityPercent: 68,
    duration: "30–50 min",
    level: "Todos os níveis",
    badgeColor: "border-[#0EA5E9]/40 bg-[#0EA5E9]/15 text-[#38BDF8]",
    barGradient: "from-[#0EA5E9] to-[#38BDF8]",
    highlights: [
      "Zonas de frequência cardíaca monitoradas para queima limpa",
      "Espaço exclusivo de mobilidade, core e liberação miofascial",
      "Ambiente climatizado e confortável para treinar sem desgaste",
    ],
  },
};

const PRICING_TIERS: PricingTier[] = [
  {
    id: "essential",
    name: "APEX Essential",
    variant: "steel",
    description: "Acesso livre ao salão de musculação olímpica e zona de cardio em todos os horários.",
    monthlyPrice: 149,
    annualPrice: 119,
    features: [
      "Acesso livre todos os dias da semana",
      "Salão completo de musculação e zona cardio",
      "Treino estruturado no app APEX",
      "Vestiários amplos com armários digitais",
    ],
    ctaLabel: "Começar no Essential",
    waMessage: "Olá! Quero me matricular no plano APEX Essential",
  },
  {
    id: "performance",
    name: "APEX Performance",
    badge: "Mais Escolhido",
    variant: "ember",
    featured: true,
    description: "A escolha completa para evoluir rápido com Arena HIIT, InBody e acompanhamento técnico.",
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
    variant: "gold",
    description: "Experiência VIP com sessões individuais, recovery prioritário e relatórios quinzenais.",
    monthlyPrice: 289,
    annualPrice: 229,
    features: [
      "Tudo do plano APEX Performance",
      "4 sessões mensais de acompanhamento individual",
      "Acesso prioritário à área de Recovery & Mobilidade",
      "Avaliação InBody quinzenal com comparativo completo",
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
  const [scrolled, setScrolled] = useState(false);
  const [activeModality, setActiveModality] = useState("forca");
  const [selectedGoal, setSelectedGoal] = useState(TRIAL_GOALS[0]);
  const [selectedTime, setSelectedTime] = useState(TRIAL_TIMES[3]);
  const [sendHover, setSendHover] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["inicio", "estrutura", "modalidades", "planos", "experimental", "unidade"];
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
      { rootMargin: "-32% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string, href: string) => {
    setActiveNav(id);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const currentModality = MODALITIES[activeModality] ?? MODALITIES.forca;

  const trialWaLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Olá! Quero agendar minha aula experimental gratuita na APEX Athletic Club.\n• Objetivo: ${selectedGoal}\n• Melhor horário: ${selectedTime}`
  )}`;

  const directWaLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Olá! Vim pelo site da APEX Athletic Club e quero conhecer os planos e agendar uma visita."
  )}`;

  return (
    <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC] selection:bg-[#FF5A1F] selection:text-white">
      {/* Global SVG Glass Filter for [05] LiquidButton */}
      <LiquidGlassFilter />

      {/* Top Scroll Progress Beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-[#FF5A1F] via-[#FF9F1C] to-[#0EA5E9]"
      />

      {/* ================= DESKTOP HEADER (Morphing Glass + Tubelight + Metal CTA) ================= */}
      <header className="fixed inset-x-0 top-0 z-50 hidden lg:block px-6 pt-3 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between transition-all duration-300 ${
            scrolled
              ? "rounded-2xl border border-white/14 bg-[#0F172A]/85 px-6 py-2.5 backdrop-blur-2xl shadow-[0_18px_50px_rgba(0,0,0,0.5)]"
              : "rounded-2xl border border-transparent bg-transparent px-2 py-3"
          }`}
        >
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("inicio", "#inicio");
            }}
            aria-label="APEX Athletic Club - Início"
          >
            <ApexLogo size="md" />
          </a>

          <TubelightNavbar
            items={DESKTOP_NAV}
            activeId={activeNav}
            onSelect={scrollToSection}
          />

          <MetalButton
            href="#experimental"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("experimental", "#experimental");
            }}
            variant="ember"
          >
            <span>Aula Grátis</span>
            <ArrowUpRight className="h-4 w-4" />
          </MetalButton>
        </div>
      </header>

      {/* ================= MOBILE HEADER (Top Brand Bar + Bottom Liquid Morph Menu) ================= */}
      <header className="fixed inset-x-0 top-0 z-50 lg:hidden border-b border-white/10 bg-[#0B1120]/82 backdrop-blur-xl">
        <div className="flex h-[74px] items-center justify-between px-4">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("inicio", "#inicio");
            }}
            aria-label="APEX Athletic Club - Início"
          >
            <ApexLogo size="sm" />
          </a>

          <LiquidButton
            href={directWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-xs font-bold"
          >
            <MessageCircle className="h-4 w-4 text-[#FF8A3D]" />
            <span>WhatsApp</span>
          </LiquidButton>
        </div>
      </header>

      {/* [17] Native Liquid Morph Floating Menu for Mobile */}
      <LiquidMorphMenu
        items={MOBILE_LIQUID_ITEMS}
        activeId={activeNav}
        onSelect={scrollToSection}
      />

      {/* ================= HERO VIBRANTE FULL-BLEED ================= */}
      <section
        id="inicio"
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[84px] lg:pt-28"
      >
        {/* Vibrant Photographic Background + Rich Midnight & Ember Atmospheric Lighting */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <picture>
            <source srcSet="/assets/img/gym-hero.webp" type="image/webp" />
            <img
              src="/assets/img/gym-hero.jpg"
              alt="Treino de alta performance na APEX Athletic Club"
              className="h-full w-full object-cover object-[72%_center] lg:object-right opacity-85"
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          {/* Deep Midnight Navy-Slate Directional Gradient (zero flat dead black!) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(11,17,32,0.96) 0%, rgba(15,23,42,0.86) 42%, rgba(15,23,42,0.45) 72%, rgba(11,17,32,0.28) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 45% at 15% 22%, rgba(255,90,31,0.22), transparent 65%), radial-gradient(ellipse 45% 45% at 85% 75%, rgba(14,165,233,0.2), transparent 65%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,17,32,0.5) 0%, transparent 25%, transparent 72%, #0B1120 100%)",
            }}
          />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-10 sm:px-8 lg:py-16">
          <div className="max-w-2xl">
            {/* Animated Live Pill with [19] KineticFlameIcon */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#FF5A1F]/35 bg-[#0F172A]/80 px-4 py-2 backdrop-blur-xl shadow-[0_8px_24px_rgba(255,90,31,0.18)]"
            >
              <KineticFlameIcon size={20} color="#FF5A1F" />
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#FDBA74]">
                Imperatriz – MA · Clube de Alta Performance
              </span>
            </motion.div>

            {/* Monumental Animated Headline */}
            <h1 className="font-display text-[clamp(3.3rem,12.5vw,6.6rem)] font-black italic uppercase leading-[0.93] tracking-tight">
              <VerticalCutReveal
                lines={[
                  { text: "SEU PRÓXIMO" },
                  { text: "NÍVEL", accentSuffix: "COMEÇA" },
                  { text: "AQUI.", gradient: true },
                ]}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              Transforme sua energia em evolução real. Equipamentos importados,
              Arena HIIT, acompanhamento técnico e um ambiente vibrante para você
              superar seus limites no seu ritmo.
            </motion.p>

            {/* Dual Native Vault Buttons: [05] MetalButton + LiquidButton */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46 }}
              className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
            >
              <MetalButton
                href="#experimental"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("experimental", "#experimental");
                }}
                variant="ember"
                className="w-full sm:w-auto sm:min-w-[245px]"
              >
                <span>Experimente a APEX</span>
                <ArrowUpRight className="h-5 w-5" />
              </MetalButton>

              <LiquidButton
                href="#modalidades"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("modalidades", "#modalidades");
                }}
                className="w-full sm:w-auto"
              >
                <span>Conheça as modalidades</span>
                <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
              </LiquidButton>
            </motion.div>

            {/* Animated Trust Badge with [19] SuccessStateIcon */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-8 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-300"
            >
              <SuccessStateIcon size={22} color="#FF8A3D" />
              <span>Todos os níveis. Um mesmo propósito: evoluir todos os dias.</span>
            </motion.div>
          </div>
        </div>

        {/* Vibrant Glass Metrics Strip */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {HERO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.5 + idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#121B2E]/75 p-4 backdrop-blur-xl"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${stat.accent}`}
                />
                <p
                  className={`font-display text-2xl sm:text-3xl font-black italic bg-gradient-to-r ${stat.accent} bg-clip-text text-transparent`}
                >
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VIBRANT MARQUEE RIBBON ================= */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#FF5A1F] via-[#FF7A1A] to-[#FF9F1C] py-3 shadow-[0_8px_32px_rgba(255,90,31,0.28)]"
      >
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="flex items-center gap-10">
              <span className="font-display text-lg font-black italic uppercase tracking-[0.12em] text-[#0B1120]">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#0B1120]/60" />
            </div>
          ))}
        </div>
      </div>

      {/* ================= ESTRUTURA + 3D CONTAINER SCROLL + ANIMATED GLOW CARDS ================= */}
      <section
        id="estrutura"
        className="athletic-grid-bg relative px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <ContainerScroll
            titleComponent={
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0EA5E9]/10 px-4 py-1.5">
                  <Zap className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                    Estrutura de Clube
                  </span>
                </div>
                <h2 className="font-display text-4xl sm:text-6xl font-black italic uppercase leading-[0.96] text-white">
                  Projetada para{" "}
                  <span className="bg-gradient-to-r from-[#FF5A1F] via-[#FF9F1C] to-[#FBBF24] bg-clip-text text-transparent">
                    performance e conforto
                  </span>
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-300">
                  Iluminação imersiva, equipamentos importados e tecnologia de
                  avaliação física para cada treino render muito mais.
                </p>
              </div>
            }
          >
            <div className="relative grid grid-cols-1 lg:grid-cols-12">
              <div className="relative h-64 sm:h-80 lg:col-span-7 lg:h-[430px]">
                <picture>
                  <source srcSet="/assets/img/gym-forca.webp" type="image/webp" />
                  <img
                    src="/assets/img/gym-forca.jpg"
                    alt="Salão principal de musculação da APEX Athletic Club"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0F172A]" />
                <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl border border-white/15 bg-[#0F172A]/85 px-4 py-2.5 backdrop-blur-xl">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
                  </span>
                  <div>
                    <p className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF8A3D]">
                      Unidade Nova Imperatriz
                    </p>
                    <p className="text-xs font-semibold text-white">
                      Climatização 21 °C · Zero filas
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between bg-[#0F172A] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/35 bg-[#FF5A1F]/15 px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF8A3D]">
                    <Trophy className="h-3.5 w-3.5" />
                    Método APEX
                  </span>
                  <h3 className="mt-4 font-display text-3xl sm:text-4xl font-black italic uppercase leading-tight text-white">
                    Treino, métrica e evolução no mesmo fluxo
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Você entra com avaliação InBody, plano periodizado no app e
                    professores atentos no salão para corrigir postura e ajustar
                    cargas na hora.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                  <div className="rounded-xl border border-white/10 bg-[#162238] p-3.5">
                    <p className="font-display text-3xl font-black italic text-[#FF8A3D]">+42</p>
                    <p className="text-xs text-slate-300">Estações articuladas</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#162238] p-3.5">
                    <p className="font-display text-3xl font-black italic text-[#38BDF8]">4.9 ★</p>
                    <p className="text-xs text-slate-300">Nota dos alunos</p>
                  </div>
                </div>
              </div>
            </div>
          </ContainerScroll>

          {/* 4 Animated GlowCards with [19] Animated State Icons */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STRUCTURE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <GlowCard
                  className="h-full p-6"
                  glowColor={pillar.glow}
                  accentTop={pillar.accentTop}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#0B1120]/90 shadow-inner">
                    {pillar.renderIcon()}
                  </div>
                  <p className={`mt-5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] ${pillar.kickerColor}`}>
                    {pillar.kicker}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-black italic uppercase text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MODALIDADES + [12] NATIVE EXPANDABLE TABS ================= */}
      <section
        id="modalidades"
        className="relative border-t border-white/10 bg-[#0F172A] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-3.5 py-1">
                <Flame className="h-3.5 w-3.5 text-[#FF5A1F]" />
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#FF8A3D]">
                  Modalidades
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-black italic uppercase leading-[0.96] text-white">
                Treine com a energia que o seu{" "}
                <span className="bg-gradient-to-r from-[#38BDF8] to-[#0EA5E9] bg-clip-text text-transparent">
                  objetivo pede
                </span>
              </h2>
            </div>

            {/* True [12] Expandable Tabs */}
            <ExpandableTabs
              tabs={MODALITY_TABS}
              activeId={activeModality}
              onChange={setActiveModality}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentModality.id}
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
            >
              {/* Photo Showcase */}
              <div className="relative min-h-[290px] overflow-hidden rounded-3xl border border-white/12 bg-[#0B1120] sm:min-h-[400px] lg:col-span-7 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <picture>
                  <source srcSet={currentModality.imageWebp} type="image/webp" />
                  <img
                    src={currentModality.imageJpg}
                    alt={currentModality.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] backdrop-blur-md ${currentModality.badgeColor}`}
                  >
                    {currentModality.tag}
                  </span>
                  <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1120]/80 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
                    <span>{currentModality.duration}</span>
                  </div>
                </div>
              </div>

              {/* Modality Details Card */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#131D33]/90 p-6 sm:p-8 backdrop-blur-xl lg:col-span-5">
                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-black italic uppercase leading-tight text-white">
                    {currentModality.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#FF8A3D]">
                    {currentModality.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {currentModality.description}
                  </p>

                  {/* Animated Intensity Bar */}
                  <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B1120]/70 p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-tech uppercase tracking-[0.14em] text-slate-400">
                        Intensidade: <strong className="text-white">{currentModality.intensity}</strong>
                      </span>
                      <span className="font-mono-tech font-bold text-[#38BDF8]">
                        {currentModality.level}
                      </span>
                    </div>
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        key={currentModality.id + "-bar"}
                        initial={{ width: 0 }}
                        animate={{ width: `${currentModality.intensityPercent}%` }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className={`h-full rounded-full bg-gradient-to-r ${currentModality.barGradient}`}
                      />
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {currentModality.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0EA5E9]/20 text-[#38BDF8]">
                          <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <LiquidButton
                    href="#experimental"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection("experimental", "#experimental");
                    }}
                    className="w-full justify-between"
                  >
                    <span>Experimentar {currentModality.shortLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#FF8A3D]" />
                  </LiquidButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ================= PLANOS + [07] VIVID AURORA BACKGROUND ================= */}
      <AuroraBackground id="planos" className="border-t border-white/10">
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/12 px-4 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#FBBF24]" />
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-[#FBBF24]">
                  Planos Transparentes
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-black italic uppercase leading-[0.96] text-white">
                Escolha o ritmo da sua{" "}
                <span className="bg-gradient-to-r from-[#FF5A1F] via-[#FF9F1C] to-[#FBBF24] bg-clip-text text-transparent">
                  evolução
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300">
                Sem letras miúdas, sem taxa de adesão escondida e com liberdade total
                para começar hoje.
              </p>
            </div>

            <PricingSection tiers={PRICING_TIERS} whatsappNumber={WHATSAPP_NUMBER} />
          </div>
        </section>
      </AuroraBackground>

      {/* ================= AULA EXPERIMENTAL INTERATIVA ================= */}
      <section
        id="experimental"
        className="relative border-t border-white/10 bg-[#0F172A] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#1A2540] via-[#121B2E] to-[#0B1120] p-6 sm:p-10 lg:p-12 shadow-[0_28px_80px_rgba(0,0,0,0.5)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FF5A1F]/20 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#0EA5E9]/20 blur-[90px]"
            />

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/15 px-3.5 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF8A3D]">
                  <KineticFlameIcon size={16} color="#FF5A1F" />
                  Convite VIP Gratuito
                </span>
                <h2 className="mt-4 font-display text-4xl sm:text-5xl font-black italic uppercase leading-[0.95] text-white">
                  Sinta a energia{" "}
                  <span className="bg-gradient-to-r from-[#FF5A1F] to-[#FF9F1C] bg-clip-text text-transparent">
                    APEX
                  </span>{" "}
                  na prática
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Escolha seu objetivo e o melhor horário. Nossa equipe em
                  Imperatriz prepara sua recepção e libera seu treino experimental
                  gratuito.
                </p>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <div>
                  <p className="mb-3 font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                    01 · Qual é o seu objetivo principal?
                  </p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {TRIAL_GOALS.map((goal) => {
                      const active = selectedGoal === goal;
                      return (
                        <motion.button
                          key={goal}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedGoal(goal)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                            active
                              ? "border-[#FF5A1F] bg-[#FF5A1F]/18 text-white shadow-[0_6px_20px_rgba(255,90,31,0.22)]"
                              : "border-white/10 bg-[#0B1120]/70 text-slate-300 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          <span>{goal}</span>
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              active
                                ? "border-[#FF5A1F] bg-[#FF5A1F] text-white"
                                : "border-white/20"
                            }`}
                          >
                            {active && <Check className="h-3 w-3 stroke-[3]" />}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-3 font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                    02 · Qual horário funciona melhor?
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {TRIAL_TIMES.map((time) => {
                      const active = selectedTime === time;
                      return (
                        <motion.button
                          key={time}
                          type="button"
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedTime(time)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-[13px] font-semibold transition-all cursor-pointer ${
                            active
                              ? "border-[#0EA5E9] bg-[#0EA5E9]/20 text-white shadow-[0_6px_20px_rgba(14,165,233,0.2)]"
                              : "border-white/10 bg-[#0B1120]/70 text-slate-300 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {time}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div
                  onMouseEnter={() => setSendHover(true)}
                  onMouseLeave={() => setSendHover(false)}
                >
                  <MetalButton
                    href={trialWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ember"
                    className="w-full"
                  >
                    <SendStateIcon active={sendHover} size={18} color="#FFFFFF" />
                    <span>Agendar minha aula gratuita no WhatsApp</span>
                    <ArrowUpRight className="h-5 w-5" />
                  </MetalButton>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= UNIDADE IMPERATRIZ (GOOGLE MAPS REAL) & FOOTER ================= */}
      <footer
        id="unidade"
        className="border-t border-white/10 bg-[#080D1A] px-5 pt-20 pb-28 sm:px-8 lg:pb-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Brand & Maranhão Contact Info */}
            <div className="space-y-6 lg:col-span-5">
              <ApexLogo size="lg" />
              <p className="max-w-md text-sm leading-relaxed text-slate-300">
                Performance, biomecânica de precisão e um clube completo pensado
                para transformar o seu treino no melhor momento do dia em
                Imperatriz – MA.
              </p>

              <div className="space-y-4 rounded-2xl border border-white/10 bg-[#111A2E]/85 p-5 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                  <span>{ADDRESS_LINE}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
                  <span>
                    Seg a Sex: 05h30 às 23h · Sáb: 07h às 18h · Dom: 08h às 14h
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#FBBF24]" />
                  <a
                    href={directWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-white transition-colors hover:text-[#FF8A3D]"
                  >
                    WhatsApp {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>

              <LiquidButton
                href={GOOGLE_MAPS_DIRECT}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Navigation className="h-4 w-4 text-[#38BDF8]" />
                <span>Traçar rota no Google Maps</span>
                <ArrowUpRight className="h-4 w-4 text-[#FF8A3D]" />
              </LiquidButton>
            </div>

            {/* REAL, ACCURATE, INTERACTIVE GOOGLE MAPS EMBED */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#121B2E] shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#131D33] px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                      Google Maps · Localização Exata
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#38BDF8]">
                    Estacionamento próprio no local
                  </span>
                </div>

                <div className="relative h-[340px] sm:h-[380px] w-full">
                  <iframe
                    title="Mapa interativo APEX Athletic Club — Av. Bernardo Sayão, 1420, Imperatriz - MA"
                    src={GOOGLE_MAPS_EMBED}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} APEX Athletic Club · Imperatriz – MA. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("inicio", "#inicio");
                }}
                className="font-medium transition-colors hover:text-white"
              >
                Voltar ao topo
              </a>
              <a
                href={directWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#FF8A3D] hover:underline"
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
