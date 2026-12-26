import React from "react";
import { cn } from "../../lib/utils";

interface ApexLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

export const ApexLogo: React.FC<ApexLogoProps> = ({
  className,
  size = "md",
  showSubtitle = true,
}) => {
  const iconSizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  };

  const titleSizes = {
    sm: "text-base tracking-[0.24em]",
    md: "text-lg sm:text-[1.22rem] tracking-[0.26em]",
    lg: "text-2xl tracking-[0.28em]",
  };

  return (
    <div className={cn("inline-flex items-center gap-3 select-none group", className)}>
      {/* Structured Architectural Apex + Pulse Emblem */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          iconSizes[size],
          "shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
        )}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="apexGoldGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EAD2AD" />
            <stop offset="55%" stopColor="#D8B888" />
            <stop offset="100%" stopColor="#A98552" />
          </linearGradient>
        </defs>
        {/* Subtle outer geometric frame */}
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="4"
          stroke="url(#apexGoldGrad)"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        {/* Primary precision Apex peak + kinetic pulse bar */}
        <path
          d="M9 28.5L18.4 10.5C19.1 9.15 20.9 9.15 21.6 10.5L31 28.5"
          stroke="url(#apexGoldGrad)"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Inner horizontal precision crossbar with upward kinetic tick */}
        <path
          d="M12.5 23.2H17.6L20 18.6L22.4 23.2H27.5"
          stroke="#F5F1E8"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-sans font-semibold uppercase text-[#F5F1E8]",
            titleSizes[size]
          )}
        >
          APEX
        </span>
        {showSubtitle && (
          <span className="mt-1 font-sans text-[9px] font-medium uppercase tracking-[0.44em] text-[#9E978B]">
            ACADEMIA
          </span>
        )}
      </div>
    </div>
  );
};
