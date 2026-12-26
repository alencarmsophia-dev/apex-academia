import React from "react";
import { cn } from "../../lib/utils";

type ButtonVariant = "primary" | "cobalt" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full " +
  "font-semibold tracking-[-0.01em] select-none transition-all duration-150 ease-out " +
  "active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-[#D8B768]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1115] " +
  "disabled:pointer-events-none disabled:opacity-45";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-[#D8B768] text-[#111214] border border-[#E7C878]/60 " +
    "shadow-[0_1px_0_0_rgba(255,255,255,0.32)_inset,0_10px_24px_-12px_rgba(216,183,104,0.45)] " +
    "hover:bg-[#E7C878] hover:-translate-y-[1px] active:translate-y-0",
  cobalt:
    "bg-[#355992] text-[#F1F3F6] border border-[#6B95D6]/35 " +
    "hover:bg-[#2A497A] hover:border-[#6B95D6]/55 hover:-translate-y-[1px] active:translate-y-0",
  secondary:
    "bg-[#1D222C]/90 text-[#F1F3F6] border border-[#3C4454] backdrop-blur-sm " +
    "hover:bg-[#252B37] hover:border-[#6B95D6]/50",
  ghost:
    "bg-transparent text-[#B6BCC7] border border-transparent " +
    "hover:text-[#F1F3F6] hover:bg-white/[0.06]",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-xs sm:text-sm",
  md: "min-h-[44px] px-5 py-2.5 text-sm",
  lg: "min-h-[48px] px-6 py-3 text-sm sm:text-[15px]",
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(BASE, VARIANTS[variant], SIZES[size], className)} {...props}>
      {children}
    </button>
  );
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a className={cn(BASE, VARIANTS[variant], SIZES[size], className)} {...props}>
      {children}
    </a>
  );
}
