import React from "react";
import { cn } from "../../lib/utils";

interface ApexLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

const IMG_SIZES = {
  sm: "h-10 w-10",
  md: "h-11 w-11 sm:h-12 sm:w-12",
  lg: "h-14 w-14",
};

const TITLE_SIZES = {
  sm: "text-[22px]",
  md: "text-[26px] sm:text-[28px]",
  lg: "text-[32px]",
};

/**
 * Logo oficial esculpida da Apex Academia (emblema metálico ouro & cobalto com fundo transparente)
 * posicionada maior ao lado do nome centralizado.
 */
export function ApexLogo({ size = "md", showSubtitle = true, className }: ApexLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 sm:gap-3 select-none", className)}>
      <picture className="shrink-0">
        <source srcSet="/assets/img/apex-logo.webp" type="image/webp" />
        <img
          src="/assets/img/apex-logo.png"
          alt="Emblema Apex Academia"
          className={cn(
            IMG_SIZES[size],
            "object-contain drop-shadow-[0_4px_14px_rgba(216,183,104,0.28)]"
          )}
          loading="eager"
        />
      </picture>
      <span className="flex flex-col leading-none text-left">
        <span
          className={cn(
            "font-display font-extrabold uppercase tracking-[0.1em] text-[#F1F3F6]",
            TITLE_SIZES[size]
          )}
        >
          APEX
        </span>
        {showSubtitle && (
          <span className="mt-0.5 text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-[0.24em] text-[#D8B768]">
            Studio Performance
          </span>
        )}
      </span>
    </span>
  );
}
