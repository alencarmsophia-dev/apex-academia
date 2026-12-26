import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface VerticalCutRevealProps {
  lines: Array<{
    text: string;
    gradient?: boolean;
    accentSuffix?: string;
  }>;
  className?: string;
  stagger?: number;
}

export const VerticalCutReveal: React.FC<VerticalCutRevealProps> = ({
  lines,
  className,
  stagger = 0.08,
}) => {
  return (
    <span className={cn("block", className)}>
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden py-[0.04em]">
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.08 + idx * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "inline-block will-change-transform",
              line.gradient
                ? "bg-gradient-to-r from-[#FF5A1F] via-[#FF8A00] to-[#FFB020] bg-clip-text text-transparent"
                : "text-white"
            )}
          >
            {line.text}
            {line.accentSuffix ? (
              <span className="ml-[0.2em] bg-gradient-to-r from-[#FF5A1F] via-[#FF8A00] to-[#FFB020] bg-clip-text text-transparent">
                {line.accentSuffix}
              </span>
            ) : null}
          </motion.span>
        </span>
      ))}
    </span>
  );
};
