import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

interface ControlledStateIconProps {
  active: boolean;
  size?: number;
  color?: string;
  className?: string;
}

/**
 * Vault #19 — Animated State Icons (seleção cirúrgica aprovada 3x0 pelo Júri)
 * Sem timers useAutoToggle em loop: acionamento 100% por estado real de interação.
 */

export function CopiedIcon({
  active,
  size = 18,
  color = "currentColor",
  className,
}: ControlledStateIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <rect x="12" y="10" width="18" height="22" rx="2" stroke={color} strokeWidth={2.4} />
      <path
        d="M10 14a2 2 0 00-2 2v18a2 2 0 002 2h14"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        opacity={0.35}
      />
      <AnimatePresence mode="wait">
        {active ? (
          <motion.path
            key="check"
            d="M16 21l4 4 6-8"
            stroke={color}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={28}
            initial={{ strokeDashoffset: 28, opacity: 0.4 }}
            animate={{ strokeDashoffset: 0, opacity: 1 }}
            exit={{ strokeDashoffset: 28, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          />
        ) : (
          <motion.g
            key="lines"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <line x1="17" y1="18" x2="25" y2="18" stroke={color} strokeWidth={2.2} strokeLinecap="round" opacity={0.5} />
            <line x1="17" y1="23" x2="25" y2="23" stroke={color} strokeWidth={2.2} strokeLinecap="round" opacity={0.5} />
            <line x1="17" y1="28" x2="22" y2="28" stroke={color} strokeWidth={2.2} strokeLinecap="round" opacity={0.5} />
          </motion.g>
        )}
      </AnimatePresence>
    </svg>
  );
}

export function SuccessIcon({
  active,
  size = 20,
  color = "currentColor",
  className,
}: ControlledStateIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <motion.circle
        cx="20"
        cy="20"
        r="16"
        stroke={color}
        strokeWidth={2.4}
        strokeDasharray={101}
        animate={
          active
            ? { strokeDashoffset: 0, opacity: 1 }
            : { strokeDashoffset: 26, opacity: 0.45 }
        }
        transition={{ duration: 0.35, ease: "easeOut" }}
      />
      <motion.path
        d="M12 20l6 6 10-12"
        stroke={color}
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={32}
        animate={
          active
            ? { strokeDashoffset: 0, opacity: 1 }
            : { strokeDashoffset: 32, opacity: 0 }
        }
        transition={{ duration: 0.32, delay: active ? 0.1 : 0, ease: "easeOut" }}
      />
    </svg>
  );
}

export function SendIcon({
  active,
  size = 18,
  color = "currentColor",
  className,
}: ControlledStateIconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <motion.g
        animate={
          active
            ? { x: 14, y: -14, opacity: 0, scale: 0.65 }
            : { x: 0, y: 0, opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
      >
        <path d="M34 6L16 20l-6-2L34 6z" stroke={color} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M34 6L22 34l-6-14" stroke={color} strokeWidth={2.4} strokeLinejoin="round" />
        <line x1="16" y1="20" x2="22" y2="34" stroke={color} strokeWidth={2.4} />
      </motion.g>
    </svg>
  );
}
