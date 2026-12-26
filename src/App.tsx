import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  Dumbbell,
  ExternalLink,
  Home,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { TubelightHeader, type NavItem } from "./components/ui/TubelightNavbar";
import ReadingMorphCard from "./components/ui/ReadingMorphCard";
import { CopiedIcon, SendIcon, SuccessIcon } from "./components/ui/AnimatedStateIcons";
import { ApexLogo } from "./components/ui/ApexLogo";
import { Button, LinkButton } from "./components/ui/Button";
import {
  APEX_CONTACT,
  HOURS,
  MODALITIES,
  PLANS,
  STRUCTURE_PILLARS,
  whatsappLink,
} from "./data/apexData";

const NAV_ITEMS: NavItem[] = [
  { name: "Início", url: "#inicio", sectionId: "inicio", icon: Home },
  { name: "Treinos", url: "#modalidades", sectionId: "modalidades", icon: Dumbbell },
  { name: "Planos", url: "#planos", sectionId: "planos", icon: CreditCard },
  { name: "Mapa", url: "#localizacao", sectionId: "localizacao", icon: MapPin },
];

const HERO_WHATSAPP = whatsappLink(
  "Olá! Quero agendar uma aula experimental gratuita na Apex Academia em Imperatriz."
);

export default function App() {
  const [billing, setBilling] = useState<"anual" | "mensal">("anual");
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [sendingWhatsapp, setSendingWhatsapp] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(APEX_CONTACT.fullAddress);
    } catch {
      // Fallback silencioso caso o navegador bloqueie clipboard em HTTP local
    }
    setCopiedAddress(true);
    window.setTimeout(() => setCopiedAddress(false), 2400);
  };

  const handleOpenModalityWhatsapp = (msg: string) => {
    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F1F3F6]">
      {/* Navegação Única — Vault #18 Tubelight Navbar (Desktop Top Pill + Mobile Bottom Dock) */}
      <TubelightHeader items={NAV_ITEMS} whatsappUrl={HERO_WHATSAPP} />

      <main>
        {/* 1. HERO CINEMATOGRÁFICO (#0F1115) */}
        <section
          id="inicio"
          className="relative flex min-h-[calc(100svh-0.5rem)] items-center overflow-hidden bg-[#0F1115] pt-20 pb-14 lg:pt-28 lg:pb-20"
        >
          {/* Fotografia real em full-bleed */}
          <div className="absolute inset-0">
            <picture>
              <source srcSet="/assets/img/gym-hero.webp" type="image/webp" />
              <img
                src="/assets/img/gym-hero.jpg"
                alt="Atleta treinando força na sala principal da Apex Academia"
                className="h-full w-full object-cover object-[72%_25%] lg:object-center"
                loading="eager"
              />
            </picture>
            {/* Scrim duplo carvão azulado para contraste AAA sem matar a foto */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(15,17,21,0.94) 0%, rgba(15,17,21,0.74) 48%, rgba(15,17,21,0.28) 100%)",
              }}
            />
            <div
              className="absolute inset-0 lg:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,17,21,0.65) 0%, rgba(15,17,21,0.45) 40%, rgba(15,17,21,0.96) 92%)",
              }}
            />
            {/* Luz ambiente cobalto sutil no topo direito */}
            <div
              className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-35 blur-3xl"
              style={{
                background: "radial-gradient(circle, rgba(53,89,146,0.45) 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3C4454] bg-[#161920]/85 px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#45A557]" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A7B9DC]">
                  Nova Imperatriz · Imperatriz, MA
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.85rem,6vw,5.15rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.01em] text-[#F1F3F6] text-balance">
                Força, método e{" "}
                <span className="text-[#D8B768]">resultado real</span> em cada treino.
              </h1>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#B6BCC7] sm:text-lg">
                Musculação de precisão, pista de HIIT e sala de cardio climatizada na Av. Bernardo
                Sayão — com acompanhamento técnico presente do primeiro ao último minuto.
              </p>

              {/* 1 único CTA Ouro + 1 Secundário limpo */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
              </div>

              {/* Destaques objetivos sem poluição */}
              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#282E3A] pt-6 sm:grid-cols-3 sm:gap-6">
                <div>
                  <p className="font-display text-2xl font-bold uppercase tracking-wide text-[#F1F3F6]">
                    05h30 às 22h
                  </p>
                  <p className="mt-0.5 text-xs text-[#8C94A2]">Segunda a sexta, sem fechar</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold uppercase tracking-wide text-[#F1F3F6]">
                    3 Zonas Técnicas
                  </p>
                  <p className="mt-0.5 text-xs text-[#8C94A2]">Força, pista HIIT e cardio</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold uppercase tracking-wide text-[#F1F3F6]">
                    Aula Gratuita
                  </p>
                  <p className="mt-0.5 text-xs text-[#8C94A2]">Conheça a estrutura antes</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. MODALIDADES — Vault #25 Reading Morph Card (#161920) */}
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
                <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold uppercase leading-none text-[#F1F3F6]">
                  Escolha como você quer evoluir
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#B6BCC7]">
                Passe o mouse no computador ou toque em qualquer modalidade no celular para ver
                fotos do ambiente, intensidade e agendar sua aula.
              </p>
            </div>

            {/* Grid 3 colunas com ReadingMorphCard 100% fluido */}
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {MODALITIES.map((mod) => (
                <div key={mod.id} className="flex min-w-0 justify-center">
                  <ReadingMorphCard
                    title={mod.title}
                    author={mod.subtitle}
                    synopsis={mod.synopsis}
                    stats={mod.stats}
                    scenes={mod.scenes}
                    resumeLabel={mod.ctaLabel}
                    onResume={() => handleOpenModalityWhatsapp(mod.whatsappMessage)}
                    width="100%"
                    height="460px"
                    fontHref={null}
                    className="w-full border border-[#282E3A]"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ESTRUTURA & METODOLOGIA — Faixa Cobalto Fria (#121B2B) */}
        <section
          id="estrutura"
          className="scroll-mt-20 border-t border-[#282E3A] bg-[#121B2B] py-16 lg:scroll-mt-24 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Coluna esquerda: texto + 3 pilares */}
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A7B9DC]">
                  Estrutura & Metodologia
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold uppercase leading-none text-[#F1F3F6]">
                  Um espaço projetado para quem leva o treino a sério
                </h2>
                <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-[#B6BCC7]">
                  Sem fila interminável nos aparelhos e sem improviso. Cada área da Apex foi
                  desenhada para dar fluidez ao seu treino do aquecimento à recuperação.
                </p>

                <div className="mt-8 space-y-5">
                  {STRUCTURE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.code}
                      className="rounded-2xl border border-[#282E3A] bg-[#161920]/75 p-5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-block h-[2px] w-6 bg-[#D8B768]" />
                        <span className="font-mono text-xs font-semibold text-[#D8B768]">
                          {pillar.code}
                        </span>
                        <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#F1F3F6]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#B6BCC7]">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coluna direita: composição fotográfica limpa */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-[#282E3A] bg-[#1D222C] sm:col-span-2">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <picture>
                      <source srcSet="/assets/img/gym-cardio.webp" type="image/webp" />
                      <img
                        src="/assets/img/gym-cardio.jpg"
                        alt="Sala climatizada de bikes indoor e remos ergométricos"
                        className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </picture>
                  </div>
                  <div className="flex items-center justify-between px-5 py-3.5">
                    <span className="text-sm font-medium text-[#F1F3F6]">
                      Zona de Cardio & Performance
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A7B9DC]">
                      Climatizada
                    </span>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#282E3A] bg-[#1D222C]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <picture>
                      <source srcSet="/assets/img/gym-forca.webp" type="image/webp" />
                      <img
                        src="/assets/img/gym-forca.jpg"
                        alt="Halteres e anilhas da área de força"
                        className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </picture>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-sm font-medium text-[#F1F3F6]">Pesos livres calibrados</p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#282E3A] bg-[#1D222C]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <picture>
                      <source srcSet="/assets/img/gym-hiit.webp" type="image/webp" />
                      <img
                        src="/assets/img/gym-hiit.jpg"
                        alt="Pista de condicionamento HIIT e funcional"
                        className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </picture>
                  </div>
                  <div className="px-4 py-3">
                    <p className="text-sm font-medium text-[#F1F3F6]">Pista funcional completa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PLANOS & MATRÍCULA — Faixa Quente Sutil (#191713) */}
        <section
          id="planos"
          className="scroll-mt-20 border-t border-[#282E3A] bg-[#191713] py-16 lg:scroll-mt-24 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B768]">
                  Planos & Matrícula
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold uppercase leading-none text-[#F1F3F6]">
                  Transparência do começo ao fim
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B6BCC7]">
                  Sem taxas escondidas na recepção. Escolha a recorrência ideal e comece com uma
                  aula experimental gratuita.
                </p>
              </div>

              {/* Toggle Mensal / Anual limpo */}
              <div
                role="group"
                aria-label="Periodicidade dos planos"
                className="inline-flex items-center rounded-full border border-[#3C4454] bg-[#161920] p-1"
              >
                <button
                  type="button"
                  onClick={() => setBilling("anual")}
                  className={`min-h-[40px] whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
                    billing === "anual"
                      ? "bg-[#D8B768] text-[#111214]"
                      : "text-[#B6BCC7] hover:text-[#F1F3F6]"
                  }`}
                >
                  Anual (-15%)
                </button>
                <button
                  type="button"
                  onClick={() => setBilling("mensal")}
                  className={`min-h-[40px] whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors ${
                    billing === "mensal"
                      ? "bg-[#D8B768] text-[#111214]"
                      : "text-[#B6BCC7] hover:text-[#F1F3F6]"
                  }`}
                >
                  Mensal
                </button>
              </div>
            </div>

            {/* 3 cards com alinhamento perfeito de altura e CTAs na mesma linha */}
            <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
              {PLANS.map((plan) => {
                const price = billing === "anual" ? plan.annualPrice : plan.monthlyPrice;
                const isFeatured = Boolean(plan.featured);
                return (
                  <div
                    key={plan.id}
                    className={`flex h-full flex-col rounded-3xl p-6 sm:p-7 transition-colors ${
                      isFeatured
                        ? "border border-[#7D6633] bg-[#1D222C] shadow-[0_24px_56px_-28px_rgba(216,183,104,0.22)]"
                        : "border border-[#282E3A] bg-[#161920]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F1F3F6]">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#7D6633] bg-[#231E12] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D8B768]">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-[#B6BCC7]">{plan.tagline}</p>

                    <div className="mt-6 flex items-baseline gap-1.5 border-b border-[#282E3A] pb-6">
                      <span className="text-sm font-medium text-[#8C94A2]">R$</span>
                      <span className="font-display text-5xl font-extrabold leading-none text-[#F1F3F6] tabular-nums">
                        {price}
                      </span>
                      <span className="text-sm text-[#8C94A2]">/mês</span>
                    </div>

                    <ul className="mt-6 flex-1 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#B6BCC7]">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured ? "text-[#D8B768]" : "text-[#6B95D6]"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <LinkButton
                        href={whatsappLink(
                          `${plan.whatsappMessage} (Modalidade: ${billing === "anual" ? "Anual" : "Mensal"} — R$ ${price}/mês)`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant={isFeatured ? "primary" : "cobalt"}
                        size="lg"
                        className="w-full"
                      >
                        <span>{plan.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </LinkButton>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-[#8C94A2]">
              <ShieldCheck className="h-4 w-4 text-[#5CC470]" />
              <span>Matrícula rápida direto na recepção ou pelo WhatsApp oficial da unidade.</span>
            </div>
          </div>
        </section>

        {/* 5. LOCALIZAÇÃO REAL & GOOGLE MAPS INTERATIVO (#161920) */}
        <section
          id="localizacao"
          className="scroll-mt-20 border-t border-[#282E3A] bg-[#161920] py-16 lg:scroll-mt-24 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6B95D6]">
                Localização em Imperatriz
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold uppercase leading-none text-[#F1F3F6]">
                Venha conhecer a Apex de perto
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
              {/* Card de informações e ações */}
              <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#282E3A] bg-[#1D222C] p-6 lg:col-span-5 lg:p-8">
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

                    {/* Botão copiar endereço com Vault #19 CopiedIcon */}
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

                {/* CTAs do bloco de localização */}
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

              {/* Google Maps Real Interativo */}
              <div className="relative min-h-[320px] overflow-hidden rounded-3xl border border-[#282E3A] bg-[#0F1115] lg:col-span-7 lg:min-h-[450px]">
                <iframe
                  title="Mapa interativo da Apex Academia — Av. Bernardo Sayão, 1420, Nova Imperatriz, Imperatriz - MA"
                  src={APEX_CONTACT.mapsEmbedUrl}
                  className="h-full min-h-[320px] w-full border-0 brightness-[0.9] contrast-[1.05] saturate-[0.9] transition-[filter] duration-300 hover:brightness-100 hover:saturate-100 lg:min-h-[450px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. RODAPÉ ATLÉTICO SOB MEDIDA (#0B0D11 — zero marquee genérico, pb-28 no mobile para o Bottom Dock) */}
      <footer className="relative border-t border-[#282E3A] bg-[#0B0D11] pt-14 pb-28 lg:pb-12">
        {/* Detalhe atlético central 3px (Cobalto -> Ouro) */}
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-[3px] w-40 -translate-x-1/2 rounded-b-full"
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
                  <a href="#modalidades" className="transition-colors hover:text-[#D8B768]">
                    Modalidades
                  </a>
                </li>
                <li>
                  <a href="#estrutura" className="transition-colors hover:text-[#D8B768]">
                    Estrutura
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
