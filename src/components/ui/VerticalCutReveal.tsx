import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface VerticalCutRevealProps {
  children: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}

/**
 * VerticalCutReveal — Revelação palavra por palavra de dentro de máscara vertical (GPU pura)
 * Com respiro vertical superior/inferior para preservar acentos maiúsculos PT-BR (Ê, É, Ó, Ã, Ç).
 */
export function VerticalCutReveal({
  children,
  className,
  wordClassName,
  delay = 0.04,
  stagger = 0.05,
}: VerticalCutRevealProps) {
  const words = children.split(" ");

  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.24em]", className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden pt-[0.14em] -mt-[0.14em] pb-[0.08em] -mb-[0.08em]"
        >
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.52,
              delay: delay + idx * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={cn("inline-block", wordClassName)}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
