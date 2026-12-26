import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  ShieldCheck,
  ThermometerSnowflake,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { VerticalCutReveal } from "./VerticalCutReveal";

interface ExperienceTab {
  id: string;
  title: string;
  kicker: string;
  headline: string;
  description: string;
  bullets: string[];
  imageWebp: string;
  imageJpg: string;
  imageAlt: string;
  icon: LucideIcon;
}

const TABS: ExperienceTab[] = [
  {
    id: "biomecanica",
    title: "Biomecânica",
    kicker: "Engenharia de movimento",
    headline: "Equipamentos calibrados para evolução segura",
    description:
      "Cada máquina e estação livre foi selecionada para respeitar a curva natural de força, garantindo amplitude máxima sem sobrecarregar articulações.",
    bullets: [
      "Anilhas calibradas e barras olímpicas de pegada precisa",
      "Ajustes rápidos de banco e carga para zero perda de ritmo",
      "Estações duplicadas nos exercícios mais disputados",
    ],
    imageWebp: "/assets/img/mod-forca.webp",
    imageJpg: "/assets/img/mod-forca.jpg",
    imageAlt: "Equipamentos de força e barra olímpica na Apex Academia",
    icon: Cpu,
  },
  {
    id: "acompanhamento",
    title: "Professores",
    kicker: "Presença real na sala",
    headline: "Correção técnica ativa do aquecimento à última série",
    description:
      "Aqui você não recebe uma ficha genérica e fica sozinho. Nossa equipe acompanha postura, progressão de carga e adapta o treino à sua rotina.",
    bullets: [
      "Avaliação inicial detalhada para alinhar objetivo e histórico",
      "Ajustes periódicos de ficha conforme sua evolução real",
      "Atenção dedicada tanto para iniciantes quanto avançados",
    ],
    imageWebp: "/assets/img/mod-hiit.webp",
    imageJpg: "/assets/img/mod-hiit.jpg",
    imageAlt: "Treinamento acompanhado na pista funcional da Apex Academia",
    icon: Users,
  },
  {
    id: "ambiente",
    title: "Climatização",
    kicker: "Conforto em Imperatriz",
    headline: "Ambiente climatizado, iluminado e organizado o dia todo",
    description:
      "Projetado para enfrentar o calor de Imperatriz com conforto térmico real, acústica equilibrada e circulação livre mesmo nos horários de pico.",
    bullets: [
      "Climatização dimensionada para toda a sala de treino",
      "Iluminação arquitetônica confortável sem ofuscamento",
      "Vestiários completos, armários e higienização constante",
    ],
    imageWebp: "/assets/img/mod-cardio.webp",
    imageJpg: "/assets/img/mod-cardio.jpg",
    imageAlt: "Sala climatizada de cardio com bikes e iluminação linear",
    icon: ThermometerSnowflake,
  },
  {
    id: "transparencia",
    title: "Sem letras miúdas",
    kicker: "Liberdade de escolha",
    headline: "Planos claros e aula experimental antes de decidir",
    description:
      "Inspirado na clareza dos melhores estúdios internacionais: você conhece o espaço, faz uma aula real e só então escolhe a recorrência ideal.",
    bullets: [
      "Primeira aula experimental 100% gratuita e sem pressão",
      "Plano mensal sem multa de cancelamento",
      "Atendimento humano direto no WhatsApp da recepção",
    ],
    imageWebp: "/assets/img/arena-panoramic.webp",
    imageJpg: "/assets/img/arena-panoramic.jpg",
    imageAlt: "Vista panorâmica interna da Apex Academia",
    icon: ShieldCheck,
  },
];

/**
 * Vault #12 Expandable Tabs + #13 Family.co Interactive Editorial Showcase:
 * Abas que expandem com mola revelando o rótulo + painel visual interativo com crossfade fluido.
 */
export function ExperienceShowcase() {
  const [selected, setSelected] = useState(0);
  const current = TABS[selected];

  return (
    <section
      id="experiencia"
      className="scroll-mt-20 border-t border-[#282E3A] bg-[#121B2B] py-16 lg:scroll-mt-24 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A7B9DC]">
            Experiência Apex
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold uppercase leading-[0.98] text-[#F1F3F6]">
            <VerticalCutReveal className="justify-center">
              Cada detalhe pensado para você evoluir
            </VerticalCutReveal>
          </h2>
        </div>

        {/* Vault #12 Expandable Tabs — Abas com expansão elástica em mola */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Diferenciais da Apex Academia"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#282E3A] bg-[#0F1115]/90 p-1.5 shadow-[0_12px_32px_-14px_rgba(0,0,0,0.85)]"
          >
            {TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isSelected = selected === idx;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelected(idx)}
                  layout
                  transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
                  className={cn(
                    "relative flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer",
                    isSelected
                      ? "bg-[#1D222C] text-[#D8B768] border border-[#7D6633]/70"
                      : "text-[#B6BCC7] hover:bg-[#161920] hover:text-[#F1F3F6] border border-transparent"
                  )}
                >
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  <AnimatePresence initial={false}>
                    {isSelected ? (
                      <motion.span
                        key="label-open"
                        initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                        animate={{ width: "auto", opacity: 1, marginLeft: 8 }}
                        exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden whitespace-nowrap"
                      >
                        {tab.title}
                      </motion.span>
                    ) : (
                      <span className="ml-2 hidden sm:inline whitespace-nowrap text-xs font-medium">
                        {tab.title}
                      </span>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Palco Editorial Interativo (#13 Family.co inspired) */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-[#282E3A] bg-[#161920]/90 shadow-[0_24px_64px_-28px_rgba(0,0,0,0.9)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
            >
              {/* Coluna texto */}
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#3C4454] bg-[#1D222C] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A7B9DC]">
                  {current.kicker}
                </span>
                <h3 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold uppercase leading-[1.02] text-[#F1F3F6]">
                  {current.headline}
                </h3>
                <p className="mt-3 max-w-[54ch] text-sm sm:text-base leading-relaxed text-[#B6BCC7]">
                  {current.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-[#F1F3F6]/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B768]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Coluna foto dedicada com proporção equilibrada */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#282E3A] bg-[#0F1115]">
                  <picture>
                    <source srcSet={current.imageWebp} type="image/webp" />
                    <img
                      src={current.imageJpg}
                      alt={current.imageAlt}
                      className="aspect-[4/3] w-full object-cover object-center"
                      loading="lazy"
                    />
                  </picture>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
