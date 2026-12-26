import React from "react";
import { cn } from "../../lib/utils";

interface ApexLogoProps {
  compact?: boolean;
  className?: string;
}

export function ApexEmblem({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Emblema Apex Academia"
      className={cn("shrink-0", className)}
    >
      <path
        d="M20 2L35 9.5V22.5C35 30.8 28.4 36.2 20 38.5C11.6 36.2 5 30.8 5 22.5V9.5L20 2Z"
        fill="#161920"
        stroke="#3C4454"
        strokeWidth="1.5"
      />
      <path d="M20 8.5L10.5 29H15.8L20 19.6V8.5Z" fill="#355992" />
      <path d="M20 8.5L29.5 29H24.2L20 19.6V8.5Z" fill="#6B95D6" />
      <path d="M16.2 24.5L20 19.5L23.8 24.5H16.2Z" fill="#D8B768" />
      <rect x="14.2" y="25.5" width="11.6" height="2.4" rx="1.2" fill="#D8B768" />
    </svg>
  );
}

export function ApexLogo({ compact = false, className }: ApexLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <ApexEmblem size={compact ? 30 : 36} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-extrabold uppercase tracking-[0.08em] text-[#F1F3F6]",
            compact ? "text-[20px]" : "text-[24px]"
          )}
        >
          APEX
        </span>
        {!compact && (
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D8B768]">
            Studio Performance
          </span>
        )}
      </span>
    </span>
  );
}
