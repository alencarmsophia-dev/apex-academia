"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Flame, ShieldCheck, Zap } from "lucide-react";
import { GlowCard } from "@/components/ui/glow-card";
import { OriginButton } from "@/components/ui/origin-button";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

interface PlanItem {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  yearlyMonthly: number;
  badge?: string;
  popular?: boolean;
  features: string[];
}

const PLANS: PlanItem[] = [
  {
    id: "start",
    name: "APEX Start",
    tagline: "Acesso total à sala de musculação e cardio em horário livre.",
    monthly: 129,
    yearlyMonthly: 99,
    features: [
      "Musculação olímpica e área cardio ilimitadas",
      "Acesso de segunda a domingo sem restrição de horário",
      "App de treinos com registro de cargas",
      "Sem taxa de cancelamento no plano mensal",
    ],
  },
  {
    id: "performance",
    name: "APEX Performance",
    tagline: "Nosso plano mais completo: musculação + todas as modalidades coletivas.",
    monthly: 179,
    yearlyMonthly: 139,
    badge: "Mais Escolhido",
    popular: true,
    features: [
      "Tudo do plano Start incluso",
      "Arena HIIT, Funcional, Spinning e Remo ilimitados",
      "Avaliação física por bioimpedância a cada 60 dias",
      "Acompanhamento de ficha personalizada por professores",
      "2 passes livres mensais para trazer convidados",
    ],
  },
  {
    id: "black",
    name: "APEX Black VIP",
    tagline: "Para quem busca evolução acelerada com recovery e suporte prioritário.",
    monthly: 269,
    yearlyMonthly: 219,
    features: [
      "Tudo do plano Performance incluso",
      "2 sessões mensais de Personal Trainer dedicadas",
      "Acesso livre à zona de Recovery e mobilidade guiada",
      "Armário privativo e estacionamento coberto garantido",
      "Avaliação mensal completa + ajuste de periodização",
    ],
  },
];

function RollingPrice({ value }: { value: number }) {
  return (
    <span className="inline-flex h-[1.08em] overflow-hidden align-baseline font-display text-5xl sm:text-6xl font-black tracking-tight text-white">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function PricingSection({
  onSelectPlan,
}: {
  onSelectPlan: (planName: string, billing: string, price: number) => void;
}) {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="planos" className="relative border-t border-white/[0.08] bg-[#07080A] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#C8FF00]">
            Planos & Assinaturas
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-6xl font-black uppercase leading-[0.98] tracking-tight text-white">
            <VerticalCutReveal className="justify-center">
              Invista na sua melhor versão
            </VerticalCutReveal>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#9A9FA8]">
            Transparência total, zero letras miúdas e avaliação inicial para montar seu treino certo desde o primeiro dia.
          </p>

          {/* #25/#26 Spring Billing Switch */}
          <div className="mt-8 flex justify-center">
            <div className="relative inline-flex items-center rounded-full border border-white/[0.12] bg-[#101216] p-1">
              <button
                type="button"
                onClick={() => setYearly(false)}
                className={`relative z-10 h-11 rounded-full px-5 sm:px-6 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  !yearly ? "text-[#07080A]" : "text-[#9A9FA8] hover:text-white"
                }`}
              >
                {!yearly && (
                  <motion.span
                    layoutId="apex-billing-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C8FF00] shadow-[0_8px_24px_-6px_rgba(200,255,0,0.5)]"
                  />
                )}
                <span className="relative z-10">Mensal</span>
              </button>

              <button
                type="button"
                onClick={() => setYearly(true)}
                className={`relative z-10 inline-flex h-11 items-center gap-2 rounded-full px-5 sm:px-6 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  yearly ? "text-[#07080A]" : "text-[#9A9FA8] hover:text-white"
                }`}
              >
                {yearly && (
                  <motion.span
                    layoutId="apex-billing-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#C8FF00] shadow-[0_8px_24px_-6px_rgba(200,255,0,0.5)]"
                  />
                )}
                <span className="relative z-10">Anual</span>
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    yearly
                      ? "bg-[#07080A] text-[#C8FF00]"
                      : "bg-[#C8FF00]/15 text-[#C8FF00]"
                  }`}
                >
                  -22%
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PLANS.map((plan, idx) => {
            const currentPrice = yearly ? plan.yearlyMonthly : plan.monthly;
            const billingLabel = yearly ? "Anual" : "Mensal";
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="h-full"
              >
                <GlowCard
                  className={
                    plan.popular
                      ? "h-full border-[#C8FF00]/55 bg-gradient-to-b from-[#171C12] via-[#101216] to-[#0D0F13] shadow-[0_24px_70px_-24px_rgba(200,255,0,0.22)]"
                      : "h-full"
                  }
                >
                  <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-white">
                          {plan.name}
                        </h3>
                        {plan.badge && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#C8FF00] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#07080A]">
                            <Flame className="h-3 w-3" />
                            {plan.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#9A9FA8]">
                        {plan.tagline}
                      </p>

                      <div className="mt-6 flex items-baseline gap-1.5 border-b border-white/[0.08] pb-6">
                        <span className="font-mono text-sm font-semibold text-[#9A9FA8]">R$</span>
                        <RollingPrice value={currentPrice} />
                        <span className="text-sm text-[#9A9FA8]">/mês</span>
                      </div>

                      <ul className="mt-6 space-y-3">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-[#D4D8DF]">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C8FF00]/15 text-[#C8FF00]">
                              <Check className="h-3.5 w-3.5" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <OriginButton
                        variant={plan.popular ? "volt" : "carbon"}
                        size="lg"
                        className="w-full"
                        onClick={() => onSelectPlan(plan.name, billingLabel, currentPrice)}
                      >
                        <span>Começar no {plan.name.replace("APEX ", "")}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </OriginButton>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#9A9FA8]">
          <span className="inline-flex items-center gap-2">
            <Zap className="h-4 w-4 text-[#C8FF00]" />
            Matrícula liberada na hora
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#C8FF00]" />
            1ª aula experimental 100% gratuita
          </span>
        </div>
      </div>
    </section>
  );
}
