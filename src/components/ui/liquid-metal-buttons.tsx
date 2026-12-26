import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

/* =====================================================================
   [05] NATIVE LIQUID GLASS BUTTON (SVG feTurbulence + feDisplacementMap)
   & 3D TACTILE METAL BUTTON from Surubin Effects Vault v1.3
   ===================================================================== */

export const LiquidGlassFilter: React.FC = () => (
  <svg className="pointer-events-none fixed h-0 w-0 opacity-0" aria-hidden="true">
    <defs>
      <filter
        id="apex-liquid-glass"
        x="0%"
        y="0%"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.04 0.04"
          numOctaves="1"
          seed="2"
          result="turbulence"
        />
        <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="blurredNoise"
          scale="28"
          xChannelSelector="R"
          yChannelSelector="B"
          result="displaced"
        />
        <feGaussianBlur in="displaced" stdDeviation="1.5" result="finalBlur" />
        <feComposite in="finalBlur" in2="finalBlur" operator="over" />
      </filter>
    </defs>
  </svg>
);

interface LiquidButtonProps {
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export const LiquidButton: React.FC<LiquidButtonProps> = ({
  children,
  href,
  target,
  rel,
  onClick,
  className,
  type = "button",
}) => {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-full shadow-[0_0_12px_rgba(14,165,233,0.18),inset_2px_2px_1px_-1px_rgba(255,255,255,0.45),inset_-2px_-2px_1px_-1px_rgba(255,255,255,0.25),inset_0_0_12px_rgba(255,255,255,0.12)] transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(255,90,31,0.35),inset_2px_2px_2px_-1px_rgba(255,255,255,0.65),inset_-2px_-2px_2px_-1px_rgba(255,255,255,0.35)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-full bg-white/[0.08] backdrop-blur-xl"
        style={{ backdropFilter: 'blur(14px) url("#apex-liquid-glass")' }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
        {children}
      </span>
    </>
  );

  const classes = cn(
    "group relative inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] active:scale-[0.97] cursor-pointer select-none",
    className
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} onClick={onClick} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
};

type MetalVariant = "ember" | "cobalt" | "gold" | "steel";

const METAL_STYLES: Record<
  MetalVariant,
  {
    outer: string;
    inner: string;
    face: string;
    text: string;
    glow: string;
  }
> = {
  ember: {
    outer: "bg-gradient-to-b from-[#7C2D12] via-[#FF5A1F] to-[#FDBA74]",
    inner: "bg-gradient-to-b from-[#FED7AA] via-[#C2410C] to-[#FFEDD5]",
    face: "bg-gradient-to-b from-[#FF6B2C] via-[#FF5A1F] to-[#D93D0A]",
    text: "text-white [text-shadow:0_-1px_0_rgba(124,45,18,0.85)]",
    glow: "shadow-[0_12px_32px_rgba(255,90,31,0.42)]",
  },
  cobalt: {
    outer: "bg-gradient-to-b from-[#0C4A6E] via-[#0EA5E9] to-[#BAE6FD]",
    inner: "bg-gradient-to-b from-[#E0F2FE] via-[#0369A1] to-[#BAE6FD]",
    face: "bg-gradient-to-b from-[#38BDF8] via-[#0EA5E9] to-[#0284C7]",
    text: "text-white [text-shadow:0_-1px_0_rgba(12,74,110,0.85)]",
    glow: "shadow-[0_12px_32px_rgba(14,165,233,0.36)]",
  },
  gold: {
    outer: "bg-gradient-to-b from-[#78350F] via-[#F59E0B] to-[#FEF3C7]",
    inner: "bg-gradient-to-b from-[#FEF9C3] via-[#B45309] to-[#FDE68A]",
    face: "bg-gradient-to-b from-[#FBBF24] via-[#F59E0B] to-[#D97706]",
    text: "text-[#0B1120] [text-shadow:0_1px_0_rgba(255,255,255,0.4)]",
    glow: "shadow-[0_12px_32px_rgba(245,158,11,0.36)]",
  },
  steel: {
    outer: "bg-gradient-to-b from-[#0F172A] via-[#475569] to-[#CBD5E1]",
    inner: "bg-gradient-to-b from-[#F1F5F9] via-[#1E293B] to-[#94A3B8]",
    face: "bg-gradient-to-b from-[#334155] via-[#1E293B] to-[#0F172A]",
    text: "text-white [text-shadow:0_-1px_0_rgba(15,23,42,0.9)]",
    glow: "shadow-[0_10px_28px_rgba(15,23,42,0.5)]",
  },
};

interface MetalButtonProps {
  children: React.ReactNode;
  variant?: MetalVariant;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export const MetalButton: React.FC<MetalButtonProps> = ({
  children,
  variant = "ember",
  href,
  target,
  rel,
  onClick,
  className,
  type = "button",
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  const palette = METAL_STYLES[variant];

  const shell = (
    <motion.div
      animate={{
        scale: isPressed ? 0.97 : 1,
        y: isPressed ? 2 : 0,
      }}
      whileHover={!isTouch ? { scale: 1.025, y: -1 } : undefined}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      className={cn(
        "relative inline-flex rounded-xl p-[1.5px] transition-shadow duration-300",
        palette.outer,
        palette.glow,
        className
      )}
    >
      <div className={cn("relative w-full rounded-[10.5px] p-[1.5px]", palette.inner)}>
        <div
          className={cn(
            "relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-[9px] px-6 py-3.5 text-sm font-bold tracking-wide",
            palette.face,
            palette.text
          )}
        >
          {/* Specular Top Sheen + Animated Shimmer */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-white/30 to-transparent"
          />
          <span
            aria-hidden="true"
            className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
          <span className="relative z-10 inline-flex items-center justify-center gap-2.5">
            {children}
          </span>
        </div>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        className={cn("inline-block cursor-pointer select-none", className?.includes("w-full") && "w-full")}
      >
        {shell}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      className={cn("inline-block cursor-pointer select-none", className?.includes("w-full") && "w-full")}
    >
      {shell}
    </button>
  );
};
