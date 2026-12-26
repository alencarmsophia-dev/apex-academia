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
 */
export function VerticalCutReveal({
  children,
  className,
  wordClassName,
  delay = 0.04,
  stagger = 0.055,
}: VerticalCutRevealProps) {
  const words = children.split(" ");

  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.24em]", className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden pb-[0.06em] -mb-[0.06em]"
        >
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.58,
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
