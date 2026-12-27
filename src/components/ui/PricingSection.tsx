import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Flame, ShieldCheck, Zap } from "lucide-react";
import { PLANS, whatsappLink } from "../../data/apexData";
import { AnimatedFrameCard } from "./AnimatedFrameCard";
import { LinkButton } from "./Button";
import { VerticalCutReveal } from "./VerticalCutReveal";

/**
 * RollingPrice — Rolagem vertical animada dos dígitos ao alternar Mensal <-> Anual
 */
function RollingPrice({ value }: { value: number }) {
  return (
    <span className="inline-flex h-[1.08em] overflow-hidden align-baseline font-display text-5xl sm:text-6xl font-extrabold leading-none tracking-tight text-[#F1F3F6] tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -28, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function PricingSection() {
  const [yearly, setYearly] = useState(true);

  return (
    <section
      id="planos"
      className="scroll-mt-20 border-t border-[#282E3A] bg-[#191713] py-16 lg:scroll-mt-24 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8B768]">
            Planos & Matrícula
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold uppercase leading-[0.98] text-[#F1F3F6]">
            <VerticalCutReveal className="justify-center">
              Invista na sua melhor versão
            </VerticalCutReveal>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#B6BCC7]">
            Sem taxas escondidas na recepção. Alterne entre mensal e anual e comece com uma aula
            experimental gratuita.
          </p>

          {/* Spring Sliding Pill Switch com layoutId */}
          <div className="mt-8 flex justify-center">
            <div
              role="group"
              aria-label="Periodicidade dos planos"
              className="relative inline-flex items-center rounded-full border border-[#3C4454] bg-[#161920] p-1 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.8)]"
            >
              <button
                type="button"
                onClick={() => setYearly(false)}
                className={`relative z-10 h-11 whitespace-nowrap rounded-full px-5 sm:px-6 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  !yearly ? "text-[#111214]" : "text-[#B6BCC7] hover:text-[#F1F3F6]"
                }`}
              >
                {!yearly && (
                  <motion.span
                    layoutId="apex-pricing-billing-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D8B768] shadow-[0_8px_24px_-6px_rgba(216,183,104,0.5)]"
                  />
                )}
                <span className="relative z-10">Mensal</span>
              </button>

              <button
                type="button"
                onClick={() => setYearly(true)}
                className={`relative z-10 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full px-5 sm:px-6 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  yearly ? "text-[#111214]" : "text-[#B6BCC7] hover:text-[#F1F3F6]"
                }`}
              >
                {yearly && (
                  <motion.span
                    layoutId="apex-pricing-billing-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D8B768] shadow-[0_8px_24px_-6px_rgba(216,183,104,0.5)]"
                  />
                )}
                <span className="relative z-10">Anual</span>
                <span
                  className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                    yearly
                      ? "bg-[#111214] text-[#D8B768]"
                      : "bg-[#D8B768]/15 text-[#D8B768]"
                  }`}
                >
                  -18%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 cards: moldura dourada animada reservada apenas ao plano destaque (Performance) */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan, idx) => {
            const currentPrice = yearly ? plan.annualPrice : plan.monthlyPrice;
            const billingLabel = yearly ? "Anual" : "Mensal";
            const isFeatured = Boolean(plan.featured);

            const cardBody = (
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="mb-3 flex h-6 items-center">
                    {plan.badge ? (
                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#7D6633] bg-[#231E12] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#D8B768]">
                        <Flame className="h-3 w-3" />
                        {plan.badge}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B95D6]">
                        {plan.id === "essencial" ? "Plano de entrada" : "Experiência completa"}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F1F3F6]">
                    {plan.name}
                  </h3>

                  <p className="mt-2 min-h-[44px] text-sm leading-relaxed text-[#B6BCC7]">{plan.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-[#282E3A] pb-6">
                    <span className="font-mono text-sm font-semibold text-[#8C94A2]">R$</span>
                    <RollingPrice value={currentPrice} />
                    <span className="text-sm text-[#8C94A2]">/mês</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#B6BCC7]">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? "bg-[#D8B768]/15 text-[#D8B768]"
                              : "bg-[#6B95D6]/15 text-[#6B95D6]"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <LinkButton
                    href={whatsappLink(
                      `${plan.whatsappMessage} (Modalidade: ${billingLabel} — R$ ${currentPrice}/mês)`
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

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                {isFeatured ? (
                  <AnimatedFrameCard featured className="h-full">
                    {cardBody}
                  </AnimatedFrameCard>
                ) : (
                  <div className="h-full rounded-3xl border border-[#282E3A] bg-[#161920] transition-colors duration-200 hover:border-[#3C4454] shadow-[0_18px_48px_-24px_rgba(0,0,0,0.85)]">
                    {cardBody}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-[#8C94A2]">
          <span className="inline-flex items-center gap-2">
            <Zap className="h-4 w-4 text-[#D8B768]" />
            Matrícula liberada na hora
          </span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#5CC470]" />
            1ª aula experimental 100% gratuita
          </span>
        </div>
      </div>
    </section>
  );
}
