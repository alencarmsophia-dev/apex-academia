import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "../../lib/utils";
import { OriginButton } from "./origin-button";

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
  waMessage: string;
}

interface PricingSectionProps {
  tiers: PricingTier[];
  whatsappNumber: string;
}

const RollingPrice: React.FC<{ value: number }> = ({ value }) => {
  return (
    <div className="inline-flex items-baseline gap-1">
      <span className="font-mono-tech text-sm text-[#9E978B]">R$</span>
      <div className="relative inline-flex h-[1.2em] overflow-hidden align-baseline font-display text-5xl sm:text-6xl font-bold leading-[1.15] tracking-tight text-[#F5F1E8]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-xs font-medium text-[#9E978B]">/mês</span>
    </div>
  );
};

export const PricingSection: React.FC<PricingSectionProps> = ({
  tiers,
  whatsappNumber,
}) => {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");

  return (
    <div className="w-full">
      {/* Billing Toggle */}
      <div className="mb-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <div
          role="group"
          aria-label="Ciclo de cobrança"
          className="inline-flex items-center rounded-lg border border-[#D8B888]/20 bg-[#12110F] p-1"
        >
          <button
            type="button"
            onClick={() => setBilling("monthly")}
            className={cn(
              "relative rounded-md px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer",
              billing === "monthly" ? "text-[#0A0A09]" : "text-[#9E978B] hover:text-[#F5F1E8]"
            )}
          >
            {billing === "monthly" && (
              <motion.span
                layoutId="apex-billing-pill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-md bg-[#D8B888]"
              />
            )}
            <span className="relative z-10">Mensal</span>
          </button>

          <button
            type="button"
            onClick={() => setBilling("annual")}
            className={cn(
              "relative rounded-md px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer",
              billing === "annual" ? "text-[#0A0A09]" : "text-[#9E978B] hover:text-[#F5F1E8]"
            )}
          >
            {billing === "annual" && (
              <motion.span
                layoutId="apex-billing-pill"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-md bg-[#D8B888]"
              />
            )}
            <span className="relative z-10">Anual · -20%</span>
          </button>
        </div>

        <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D8B888]">
          Zero taxa de matrícula hoje
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {tiers.map((tier) => {
          const price = billing === "annual" ? tier.annualPrice : tier.monthlyPrice;
          const cycleLabel = billing === "annual" ? "Plano Anual" : "Plano Mensal";
          const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            `${tier.waMessage} (${cycleLabel} — R$ ${price}/mês).`
          )}`;

          return (
            <div
              key={tier.id}
              className={cn(
                "relative flex flex-col justify-between rounded-2xl border p-6 sm:p-8 transition-colors duration-300",
                tier.featured
                  ? "border-[#D8B888]/50 bg-gradient-to-b from-[#1B1813] via-[#12110F] to-[#0E0D0B] shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
                  : "border-[#D8B888]/14 bg-[#11100E] hover:border-[#D8B888]/30"
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F5F1E8]">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span className="inline-flex items-center gap-1 rounded-[4px] border border-[#D8B888]/40 bg-[#D8B888]/12 px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D8B888]">
                      <Sparkles className="h-3 w-3" />
                      {tier.badge}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#9E978B]">
                  {tier.description}
                </p>

                <div className="mt-6 border-y border-white/[0.07] py-5">
                  <RollingPrice value={price} />
                  <p className="mt-1.5 text-xs text-[#9E978B]">
                    {billing === "annual"
                      ? "Cobrança recorrente sem comprometer o limite do cartão"
                      : "Sem fidelidade · cancele quando quiser"}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-[#DDD7CB]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#D8B888]/30 bg-[#D8B888]/10 text-[#D8B888]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <OriginButton
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={tier.featured ? "primary" : "outline"}
                  className="w-full"
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </OriginButton>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
