"use client";

import React, { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function getCoverDiameter(w: number, h: number, x: number, y: number) {
  return Math.ceil(
    2 *
      Math.max(
        Math.hypot(x, y),
        Math.hypot(w - x, y),
        Math.hypot(x, h - y),
        Math.hypot(w - x, h - y)
      )
  );
}

export interface OriginButtonProps {
  children: React.ReactNode;
  variant?: "volt" | "carbon" | "outline";
  size?: "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  "aria-label"?: string;
}

/**
 * #27 OriginButton — Preenchimento radial a partir do ponto de toque ou cursor (120 FPS GPU)
 */
export function OriginButton({
  children,
  variant = "volt",
  size = "md",
  href,
  target,
  rel,
  onClick,
  className,
  type = "button",
  "aria-label": ariaLabel,
}: OriginButtonProps) {
  const elRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [cover, setCover] = useState(0);

  const measureFromPointer = useCallback((e: React.PointerEvent) => {
    const node = elRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setOrigin({ x, y });
    setCover(getCoverDiameter(rect.width, rect.height, x, y));
  }, []);

  const baseClasses = cn(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-wide select-none touch-manipulation transition-colors duration-300 cursor-pointer",
    size === "lg" ? "h-12 sm:h-[52px] px-7 text-sm sm:text-[15px]" : "h-10 px-5 text-xs sm:text-sm",
    variant === "volt" &&
      "bg-[#C8FF00] text-[#07080A] border border-[#D8FF4D]/70 shadow-[0_12px_30px_-10px_rgba(200,255,0,0.45)]",
    variant === "carbon" &&
      "bg-[#14171D] text-[#F4F5F7] border border-white/15",
    variant === "outline" &&
      "bg-transparent text-[#F4F5F7] border border-white/20",
    active && variant === "volt" && "text-[#07080A]",
    active && variant !== "volt" && "text-[#07080A] border-[#C8FF00]/60",
    className
  );

  const inkClass =
    variant === "volt"
      ? "bg-white/40"
      : "bg-[#C8FF00]";

  const content = (
    <>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ scale: active && cover > 0 ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full",
          inkClass
        )}
        style={{
          width: cover,
          height: cover,
          left: origin.x,
          top: origin.y,
        }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  const handlers = {
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") {
        measureFromPointer(e);
        setActive(true);
      }
    },
    onPointerLeave: () => setActive(false),
    onPointerDown: (e: React.PointerEvent) => {
      measureFromPointer(e);
      setActive(true);
    },
    onPointerUp: () => {
      setTimeout(() => setActive(false), 180);
    },
    onPointerCancel: () => setActive(false),
  };

  if (href) {
    return (
      <motion.a
        ref={(node) => {
          elRef.current = node;
        }}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.98 }}
        className={baseClasses}
        {...handlers}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.98 }}
      className={baseClasses}
      {...handlers}
    >
      {content}
    </motion.button>
  );
}
