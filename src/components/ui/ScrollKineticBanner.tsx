import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TOP_ITEMS = [
  "FORÇA & HIPERTROFIA",
  "PISTA HIIT",
  "CARDIO PRO",
  "BIOMECÂNICA DE PRECISÃO",
  "NOVA IMPERATRIZ",
  "FORÇA & HIPERTROFIA",
  "PISTA HIIT",
  "CARDIO PRO",
];

const BOTTOM_ITEMS = [
  "AV. BERNARDO SAYÃO, 1420",
  "ACOMPANHAMENTO PRESENCIAL",
  "AMBIENTE CLIMATIZADO",
  "AULA EXPERIMENTAL GRATUITA",
  "AV. BERNARDO SAYÃO, 1420",
  "ACOMPANHAMENTO PRESENCIAL",
  "AMBIENTE CLIMATIZADO",
];

/**
 * Faixa Horizontal Cinética ligada ao Scroll:
 * Ao rolar para baixo/cima no Desktop ou Android, as duas linhas deslizam
 * em direções horizontais opostas em 60fps (transform GPU puro).
 */
export function ScrollKineticBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["-14%", "4%"]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[#282E3A] bg-[#12161E] py-4 select-none"
    >
      <motion.div
        style={{ x: xLeft }}
        className="flex w-max items-center gap-6 will-change-transform"
      >
        {TOP_ITEMS.map((text, idx) => (
          <span key={`t-${idx}`} className="inline-flex items-center gap-6">
            <span className="font-display text-lg sm:text-2xl font-extrabold uppercase tracking-[0.12em] text-[#F1F3F6]/90">
              {text}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#D8B768]" />
          </span>
        ))}
      </motion.div>

      <motion.div
        style={{ x: xRight }}
        className="mt-2 flex w-max items-center gap-6 will-change-transform"
      >
        {BOTTOM_ITEMS.map((text, idx) => (
          <span key={`b-${idx}`} className="inline-flex items-center gap-6">
            <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#A7B9DC]/85">
              {text}
            </span>
            <span className="h-1 w-4 rounded-full bg-[#355992]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
