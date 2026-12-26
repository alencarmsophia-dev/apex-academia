import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Clock,
  Dumbbell,
  ExternalLink,
  Flame,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { SiteHeader, type NavItem } from "./components/ui/TubelightNavbar";
import ReadingMorphCard from "./components/ui/ReadingMorphCard";
import { CopiedIcon, SendIcon, SuccessIcon } from "./components/ui/AnimatedStateIcons";
import { ContainerScroll } from "./components/ui/ContainerScroll";
import { ScrollKineticBanner } from "./components/ui/ScrollKineticBanner";
import { PricingSection } from "./components/ui/PricingSection";
import { VerticalCutReveal } from "./components/ui/VerticalCutReveal";
import { AnimatedFrameCard } from "./components/ui/AnimatedFrameCard";
import { ApexLogo } from "./components/ui/ApexLogo";
import { Button, LinkButton } from "./components/ui/Button";
import {
  APEX_CONTACT,
  HOURS,
  MODALITIES,
  STRUCTURE_PILLARS,
  whatsappLink,
} from "./data/apexData";

const NAV_ITEMS: NavItem[] = [
  { name: "Início", url: "#inicio", sectionId: "inicio", number: "01", hint: "Apresentação & aula grátis" },
  { name: "Arena 3D", url: "#arena", sectionId: "arena", number: "02", hint: "Tour pela estrutura real" },
  { name: "Treinos", url: "#modalidades", sectionId: "modalidades", number: "03", hint: "Força, HIIT e Cardio Pro" },
  { name: "Planos", url: "#planos", sectionId: "planos", number: "04", hint: "Mensal e anual transparente" },
  { name: "Mapa", url: "#localizacao", sectionId: "localizacao", number: "05", hint: "Av. Bernardo Sayão, 1420" },
];

const HERO_WHATSAPP = whatsappLink(
  "Olá! Quero agendar uma aula experimental gratuita na Apex Academia em Imperatriz."
);

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [sendingWhatsapp, setSendingWhatsapp] = useState(false);

  // Parallax multicamada estilo Osmo (#09) em Framer Motion — ativo no Desktop e no Android
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(heroScroll, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(heroScroll, [0, 1], [1.02, 1.13]);
  const watermarkX = useTransform(heroScroll, [0, 1], ["0%", "10%"]);
  const watermarkY = useTransform(heroScroll, [0, 1], ["0%", "-18%"]);
  const contentY = useTransform(heroScroll, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.25]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(APEX_CONTACT.fullAddress);
    } catch {
      // Fallback silencioso em preview local
    }
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2400);
  };

  const handleOpenModalityWhatsapp = (msg: string) => {
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F1F3F6]">
      {/* Cabeçalho de SITE (Desktop Tubelight + Mobile Top Bar com Menu Cinético em Cascata) */}
      <SiteHeader
        items={NAV_ITEMS}
        whatsappUrl={HERO_WHATSAPP}
        phoneDisplay={APEX_CONTACT.phoneDisplay}
        addressShort={`${APEX_CONTACT.addressLine1} · ${APEX_CONTACT.addressLine2}`}
      />

      <main>
        {/* 1. HERO CINEMATOGRÁFICO COM PARALLAX 4 CAMADAS + FOTOS DEDICADAS DESKTOP (16:9) E MOBILE (9:16) */}
        <section
          id="inicio"
          ref={heroRef}
          className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0F1115] pt-24 pb-12 lg:items-center lg:pt-28 lg:pb-20"
        >
          {/* Camada 1 (Parallax): Fotografia dedicada por dispositivo (<picture> 9:16 mobile / 16:9 desktop) */}
          <motion.div
            style={{ y: bgY, scale: bgScale }}
            className="absolute inset-0 will-change-transform"
          >
            <picture>
              <source media="(max-width: 767px)" srcSet="/assets/img/hero-mobile.webp" type="image/webp" />
              <source media="(max-width: 767px)" srcSet="/assets/img/hero-mobile.jpg" type="image/jpeg" />
              <source srcSet="/assets/img/hero-desktop.webp" type="image/webp" />
              <img
                src="/assets/img/hero-desktop.jpg"
                alt="Atleta em treino de força na Apex Academia em Imperatriz"
                className="h-full w-full object-cover object-[50%_22%] lg:object-[72%_center]"
                loading="eager"
              />
            </picture>

            {/* Scrim desktop (esquerda para direita) */}
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  "linear-gradient(90deg, rgba(15,17,21,0.95) 0%, rgba(15,17,21,0.72) 48%, rgba(15,17,21,0.22) 100%)",
              }}
            />
            {/* Scrim mobile (preserva atleta no topo/meio e escurece apenas a base do texto) */}
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,17,21,0.42) 0%, rgba(15,17,21,0.18) 34%, rgba(15,17,21,0.88) 68%, rgba(15,17,21,0.98) 100%)",
              }}
            />
          </motion.div>

          {/* Camada 2 (Parallax): Marca d'água monumental APEX */}
          <motion.div
            aria-hidden="true"
            style={{ x: watermarkX, y: watermarkY }}
            className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 select-none font-display text-[36vw] lg:text-[22vw] font-extrabold uppercase leading-none tracking-[0.06em] text-[#F1F3F6]/[0.03] will-change-transform"
          >
            APEX
          </motion.div>

          {/* Camada 3 (Parallax): Luz ambiente cobalto + ouro */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-0 h-[380px] w-[380px] rounded-full opacity-35 blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(53,89,146,0.5) 0%, transparent 70%)",
            }}
          />

          {/* Camada 4 (Parallax): Conteúdo editorial */}
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 will-change-transform"
          >
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#3C4454] bg-[#161920]/85 px-3.5 py-1.5 backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#45A557]" />
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B9DC]">
                  Nova Imperatriz · Imperatriz, MA
                </span>
              </motion.div>

              <h1 className="font-display text-[clamp(2.7rem,7vw,5.2rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.01em] text-[#F1F3F6]">
                <VerticalCutReveal>Força, método e</VerticalCutReveal>{" "}
                <VerticalCutReveal wordClassName="text-[#D8B768]" delay={0.18}>
                  resultado real
                </VerticalCutReveal>{" "}
                <VerticalCutReveal delay={0.3}>em cada treino.</VerticalCutReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="mt-4 max-w-[54ch] text-sm sm:text-base lg:text-lg leading-relaxed text-[#B6BCC7]"
              >
                Musculação de precisão, pista de HIIT e sala de cardio climatizada na Av. Bernardo
                Sayão — com acompanhamento técnico presente do primeiro ao último minuto.
              </motion.p>

              {/* Botões estilosos, básicos e 100% PT-BR */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <LinkButton
                  href={HERO_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Agendar aula experimental</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </LinkButton>

                <LinkButton
                  href="#planos"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  <span>Conhecer planos</span>
                </LinkButton>
              </motion.div>

              {/* Faixa rápida de provas objetivas */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.52 }}
                className="mt-8 grid grid-cols-3 gap-3 border-t border-[#282E3A] pt-5 sm:gap-6"
              >
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold uppercase text-[#F1F3F6]">
                    05h30–22h
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-[#8C94A2]">Seg a Sex</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold uppercase text-[#F1F3F6]">
                    3 Zonas
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-[#8C94A2]">Força, HIIT e Cardio</p>
                </div>
                <div>
                  <p className="font-display text-xl sm:text-2xl font-bold uppercase text-[#D8B768]">
                    Aula Grátis
                  </p>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-[#8C94A2]">Teste sem compromisso</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* 2. FAIXA HORIZONTAL CINÉTICA LIGADA AO SCROLL (Move horizontalmente no Desktop e Android) */}
        <ScrollKineticBanner />

        {/* 3. BANNER 3D QUE SE MEXE NO SCROLL — Vault #14 ContainerScroll (#121B2B) */}
        <section
          id="arena"
          className="scroll-mt-20 bg-[#121B2B] py-16 lg:scroll-mt-24 lg:py-24"
        >
          <ContainerScroll
            titleComponent={
              <div className="mx-auto max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A7B9DC]">
                  Estrutura real em Imperatriz
                </p>
                <h2 className="mt-2 font-display text-[clamp(2.1rem,4.5vw,3.5rem)] font-extrabold uppercase leading-[0.98] text-[#F1F3F6]">
                  <VerticalCutReveal className="justify-center">
                    Uma arena feita para performance
                  </VerticalCutReveal>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#B6BCC7]">
                  Iluminação arquitetônica, pista funcional, racks olímpicos e climatização total.
                </p>
              </div>
            }
          >
            <div className="relative overflow-hidden rounded-[18px]">
              <picture>
                <source srcSet="/assets/img/arena-panoramic.webp" type="image/webp" />
                <img
                  src="/assets/img/arena-panoramic.jpg"
                  alt="Interior panorâmico da Apex Academia com racks, pista funcional e iluminação linear"
                  className="aspect-[16/10] sm:aspect-[16/9] w-full object-cover object-center"
                  loading="lazy"
                />
              </picture>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(15,17,21,0.88) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3C4454] bg-[#0F1115]/85 px-3 py-1 text-[11px] font-semibold text-[#F1F3F6] backdrop-blur-md">
                    <Dumbbell className="h-3.5 w-3.5 text-[#D8B768]" />
                    Racks & Pesos Calibrados
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3C4454] bg-[#0F1115]/85 px-3 py-1 text-[11px] font-semibold text-[#F1F3F6] backdrop-blur-md">
                    <Flame className="h-3.5 w-3.5 text-[#6B95D6]" />
                    Pista HIIT Oficial
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#3C4454] bg-[#0F1115]/85 px-3 py-1 text-[11px] font-semibold text-[#F1F3F6] backdrop-blur-md">
                    <Activity className="h-3.5 w-3.5 text-[#5CC470]" />
                    Climatização 100%
                  </span>
                </div>
              </div>
            </div>
          </ContainerScroll>
        </section>

        {/* 4. MODALIDADES — Vault #25 Reading Morph Card + Fotos 4:5 Dedicadas (#161920) */}
        <section
          id="modalidades"
          className="scroll-mt-20 border-t border-[#282E3A] bg-[#161920] py-16 lg:scroll-mt-24 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B95D6]">
                  Programas de treinamento
                </p>
                <h2 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-extrabold uppercase leading-none text-[#F1F3F6]">
                  <VerticalCutReveal>Escolha como você quer evoluir</VerticalCutReveal>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#B6BCC7]">
                Passe o mouse no computador ou toque em qualquer card no celular para expandir o
                carrossel de fotos, intensidade e agendar.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {MODALITIES.map((mod, idx) => (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex min-w-0 flex-col items-center"
                >
                  <div className="w-full apex-animated-frame apex-animated-frame-subtle rounded-[24px] p-[1.5px]">
                    <div className="relative z-10 rounded-[22.5px] overflow-hidden">
                      <ReadingMorphCard
                        title={mod.title}
                        author={mod.subtitle}
                        synopsis={mod.synopsis}
                        stats={mod.stats}
                        scenes={mod.scenes}
                        resumeLabel={mod.ctaLabel}
                        onResume={() => handleOpenModalityWhatsapp(mod.whatsappMessage)}
                        width="100%"
                        height="470px"
                        fontHref={null}
                        className="w-full"
                      />
                    </div>
                  </div>
                  <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8C94A2] lg:hidden">
                    <Sparkles className="h-3 w-3 text-[#D8B768]" />
                    Toque no card para expandir detalhes
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. METODOLOGIA & DIFERENCIAIS — Entradas Horizontais Alternadas + Molduras Animadas (#121B2B) */}
        <section
          id="estrutura"
          className="scroll-mt-20 border-t border-[#282E3A] bg-[#121B2B] py-16 lg:scroll-mt-24 lg:py-24 overflow-hidden"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A7B9DC]">
                Diferenciais técnicos
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase leading-none text-[#F1F3F6]">
                <VerticalCutReveal className="justify-center">
                  O padrão que faz você não faltar
                </VerticalCutReveal>
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {STRUCTURE_PILLARS.map((pillar, idx) => {
                const startX = idx === 0 ? -28 : idx === 2 ? 28 : 0;
                const startY = idx === 1 ? 28 : 0;
                return (
                  <motion.div
                    key={pillar.code}
                    initial={{ opacity: 0, x: startX, y: startY }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    <AnimatedFrameCard className="h-full">
                      <div className="flex h-full flex-col p-6 sm:p-7">
                        <div className="flex items-center gap-3">
                          <span className="inline-block h-[2px] w-7 bg-[#D8B768]" />
                          <span className="font-mono text-xs font-bold text-[#D8B768]">
                            {pillar.code}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-[#F1F3F6]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#B6BCC7]">
                          {pillar.description}
                        </p>
                      </div>
                    </AnimatedFrameCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. ABA DE PREÇOS COM ANIMAÇÃO PRÓPRIA (RollingPrice + Spring Pill + Moldura Dourada) */}
        <PricingSection />

        {/* 7. LOCALIZAÇÃO REAL & GOOGLE MAPS INTERATIVO (#161920) */}
        <section
          id="localizacao"
          className="scroll-mt-20 border-t border-[#282E3A] bg-[#161920] py-16 lg:scroll-mt-24 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B95D6]">
                Localização em Imperatriz
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase leading-none text-[#F1F3F6]">
                <VerticalCutReveal>Venha conhecer a Apex de perto</VerticalCutReveal>
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-5"
              >
                <AnimatedFrameCard className="h-full">
                  <div className="flex h-full flex-col justify-between gap-6 p-6 lg:p-8">
                    <div className="space-y-6">
                      <div className="inline-flex items-center gap-2 rounded-full bg-[#122417] px-3 py-1.5 text-xs font-semibold text-[#5CC470]">
                        <SuccessIcon active size={16} color="#5CC470" />
                        <span>Aberta todos os dias · Nova Imperatriz</span>
                      </div>

                      <div>
                        <div className="flex items-start gap-3">
                          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D8B768]" />
                          <div>
                            <p className="text-base font-semibold text-[#F1F3F6]">
                              {APEX_CONTACT.addressLine1}
                            </p>
                            <p className="mt-0.5 text-sm text-[#B6BCC7]">
                              {APEX_CONTACT.addressLine2}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4">
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            onClick={handleCopyAddress}
                            className="text-xs"
                          >
                            <CopiedIcon
                              active={copiedAddress}
                              size={18}
                              color={copiedAddress ? "#5CC470" : "#B6BCC7"}
                            />
                            <span>{copiedAddress ? "Endereço copiado" : "Copiar endereço"}</span>
                          </Button>
                        </div>
                      </div>

                      <div className="border-t border-[#282E3A] pt-5">
                        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B9DC]">
                          <Clock className="h-4 w-4 text-[#6B95D6]" />
                          <span>Horários de funcionamento</span>
                        </div>
                        <dl className="space-y-2 text-sm">
                          {HOURS.map((h) => (
                            <div key={h.days} className="flex items-center justify-between gap-3">
                              <dt className="text-[#B6BCC7]">{h.days}</dt>
                              <dd className="font-semibold text-[#F1F3F6] tabular-nums">{h.time}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 pt-2">
                      <LinkButton
                        href={HERO_WHATSAPP}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="md"
                        onClick={() => {
                          setSendingWhatsapp(true);
                          window.setTimeout(() => setSendingWhatsapp(false), 900);
                        }}
                        className="w-full"
                      >
                        <SendIcon active={sendingWhatsapp} size={18} color="#111214" />
                        <span>Falar no WhatsApp</span>
                      </LinkButton>

                      <LinkButton
                        href={APEX_CONTACT.mapsExternalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        size="md"
                        className="w-full"
                      >
                        <span>Abrir no Google Maps</span>
                        <ExternalLink className="h-4 w-4 text-[#B6BCC7]" />
                      </LinkButton>
                    </div>
                  </div>
                </AnimatedFrameCard>
              </motion.div>

              {/* Google Maps Real Interativo */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="relative min-h-[340px] overflow-hidden rounded-3xl border border-[#282E3A] bg-[#0F1115] lg:col-span-7 lg:min-h-[460px]"
              >
                <iframe
                  title="Mapa interativo da Apex Academia — Av. Bernardo Sayão, 1420, Nova Imperatriz, Imperatriz - MA"
                  src={APEX_CONTACT.mapsEmbedUrl}
                  className="h-full min-h-[340px] w-full border-0 brightness-[0.9] contrast-[1.05] saturate-[0.9] transition-[filter] duration-300 hover:brightness-100 hover:saturate-100 lg:min-h-[460px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* 8. RODAPÉ DE SITE ATLÉTICO (#0B0D11 — limpo, sem dock de app) */}
      <footer className="relative border-t border-[#282E3A] bg-[#0B0D11] pt-14 pb-12">
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[3px] w-44 -translate-x-1/2 rounded-b-full"
          style={{ background: "linear-gradient(90deg, #355992 0%, #D8B768 100%)" }}
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <ApexLogo />
              <p className="max-w-xs text-sm leading-relaxed text-[#8C94A2]">
                Treinamento de força, HIIT e condicionamento em estrutura climatizada no coração da
                Nova Imperatriz.
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#F1F3F6]">
                Navegação
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#B6BCC7]">
                <li>
                  <a href="#inicio" className="transition-colors hover:text-[#D8B768]">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#arena" className="transition-colors hover:text-[#D8B768]">
                    Arena 3D
                  </a>
                </li>
                <li>
                  <a href="#modalidades" className="transition-colors hover:text-[#D8B768]">
                    Modalidades
                  </a>
                </li>
                <li>
                  <a href="#planos" className="transition-colors hover:text-[#D8B768]">
                    Planos
                  </a>
                </li>
                <li>
                  <a href="#localizacao" className="transition-colors hover:text-[#D8B768]">
                    Localização
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#F1F3F6]">
                Unidade Imperatriz
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#B6BCC7]">
                {APEX_CONTACT.addressLine1}
                <br />
                {APEX_CONTACT.addressLine2}
              </p>
              <p className="mt-3 text-xs text-[#8C94A2] tabular-nums">
                Seg–Sex: 05h30 às 22h00 · Sáb: 07h às 15h
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#F1F3F6]">
                Atendimento direto
              </h3>
              <p className="mt-4 text-sm text-[#B6BCC7] tabular-nums">
                WhatsApp: <span className="font-semibold text-[#F1F3F6]">{APEX_CONTACT.phoneDisplay}</span>
              </p>
              <div className="mt-4">
                <LinkButton
                  href={HERO_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="sm"
                >
                  <MessageCircle className="h-4 w-4 text-[#5CC470]" />
                  <span>Conversar agora</span>
                </LinkButton>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#282E3A] pt-6 text-xs text-[#8C94A2] sm:flex-row">
            <p>© {new Date().getFullYear()} Apex Academia — Studio Performance. Todos os direitos reservados.</p>
            <p>Imperatriz – Maranhão</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
