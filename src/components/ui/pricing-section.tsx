import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ArrowUpRight, Sparkles, Crown } from "lucide-react";
import { cn } from "../../lib/utils";
import { MetalButton } from "./liquid-metal-buttons";

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  variant: "steel" | "ember" | "gold";
  featured?: boolean;
  features: string[];
  ctaLabel: string;
  waMessage: string;
}

interface PricingSectionProps {
  tiers: PricingTier[];
  whatsappNumber: string;
}

const RollingPrice: React.FC<{ value: number }> = ({ value }) => (
  <div className="inline-flex items-baseline gap-1.5">
    <span className="font-mono-tech text-sm font-semibold text-slate-400">R$</span>
    <div className="relative inline-flex h-[1.18em] overflow-hidden align-baseline font-display text-5xl sm:text-6xl font-black italic leading-[1.12] tracking-tight text-white">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -28, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
    <span className="text-xs font-medium text-slate-400">/mês</span>
  </div>
);

export const PricingSection: React.FC<PricingSectionProps> = ({
  tiers,
  whatsappNumber,
}) => {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");

  return (
    <div className="w-full">
      {/* Animated Billing Switch */}
      <div className="mb-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <div
          role="group"
          aria-label="Ciclo de cobrança"
          className="inline-flex items-center rounded-full border border-white/15 bg-[#121B2E]/90 p-1.5 backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "relative rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer",
              billing === "monthly" ? "text-white" : "text-slate-400 hover:text-white"
            )}
          >
            {billing === "monthly" && (
              <motion.span
                layoutId="apex-v4-billing"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#2563EB] shadow-[0_6px_20px_rgba(14,165,233,0.4)]"
              />
            )}
            <span className="relative z-10">Mensal</span>
          </button>

          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={cn(
              "relative rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer",
              billing === "annual" ? "text-white" : "text-slate-400 hover:text-white"
            )}
          >
            {billing === "annual" && (
              <motion.span
                layoutId="apex-v4-billing"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF5A1F] to-[#FF9F1C] shadow-[0_6px_20px_rgba(255,90,31,0.45)]"
              />
            )}
            <span className="relative z-10">Anual · -20%</span>
          </button>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A1F]/30 bg-[#FF5A1F]/12 px-3.5 py-1.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF8A3D]">
          <Sparkles className="h-3.5 w-3.5" />
          Zero taxa de matrícula hoje
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {tiers.map((tier, idx) => {
          const price = billing === "annual" ? tier.annualPrice : tier.monthlyPrice;
          const cycleLabel = billing === "annual" ? "Plano Anual" : "Plano Mensal";
          const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            `${tier.waMessage} (${cycleLabel} — R$ ${price}/mês).`
          )}`;

          return (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className={cn(
                "relative flex flex-col justify-between rounded-3xl border p-6 sm:p-8 backdrop-blur-xl transition-all duration-300",
                tier.featured
                  ? "border-[#FF5A1F]/60 bg-gradient-to-b from-[#1E1B2E]/95 via-[#131C31]/95 to-[#0E1628]/95 shadow-[0_24px_70px_rgba(255,90,31,0.22)]"
                  : tier.variant === "gold"
                  ? "border-[#F59E0B]/35 bg-[#121B2E]/85 hover:border-[#F59E0B]/60"
                  : "border-white/12 bg-[#121B2E]/80 hover:border-[#38BDF8]/40"
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-3xl font-black italic uppercase tracking-wide text-white">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em]",
                        tier.featured
                          ? "bg-gradient-to-r from-[#FF5A1F] to-[#FF9F1C] text-white shadow-[0_4px_16px_rgba(255,90,31,0.45)]"
                          : "border border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#FBBF24]"
                      )}
                    >
                      {tier.variant === "gold" ? (
                        <Crown className="h-3 w-3" />
                      ) : (
                        <Sparkles className="h-3 w-3" />
                      )}
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {tier.description}
                </p>

                <div className="mt-6 border-y border-white/10 py-5">
                  <RollingPrice value={price} />
                  <p className="mt-1.5 text-xs text-slate-400">
                    {billing === "annual"
                      ? "Recorrência mensal sem comprometer o limite do cartão"
                      : "Sem fidelidade · cancele quando quiser"}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          tier.featured
                            ? "bg-[#FF5A1F]/20 text-[#FF8A3D]"
                            : tier.variant === "gold"
                            ? "bg-[#F59E0B]/20 text-[#FBBF24]"
                            : "bg-[#0EA5E9]/20 text-[#38BDF8]"
                        )}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <MetalButton
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={tier.variant}
                  className="w-full"
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MetalButton>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
