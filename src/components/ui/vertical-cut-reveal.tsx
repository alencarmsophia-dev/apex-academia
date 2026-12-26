import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface VerticalCutRevealProps {
  lines: Array<{
    text: string;
    highlight?: boolean;
    accentSuffix?: string;
  }>;
  className?: string;
  stagger?: number;
}

export const VerticalCutReveal: React.FC<VerticalCutRevealProps> = ({
  lines,
  className,
  stagger = 0.09,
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
              delay: 0.1 + idx * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "inline-block will-change-transform",
              line.highlight ? "text-[#D8B888]" : "text-[#F5F1E8]"
            )}
          >
            {line.text}
            {line.accentSuffix ? (
              <span className="ml-[0.22em] text-[#D8B888]">{line.accentSuffix}</span>
            ) : null}
          </motion.span>
        </span>
      ))}
    </span>
  );
};
