import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface ApexLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const ApexLogo: React.FC<ApexLogoProps> = ({ className, size = "md" }) => {
  const iconSize = {
    sm: "h-11 w-11",
    md: "h-12 w-12 sm:h-14 sm:w-14",
    lg: "h-16 w-16",
  }[size];

  const wordmarkSize = {
    sm: "text-2xl",
    md: "text-3xl sm:text-[2.15rem]",
    lg: "text-4xl",
  }[size];

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className={cn("inline-flex items-center gap-3.5 select-none group", className)}
    >
      {/* Large Sculpted Athletic Gym Shield + Barbell + Apex Emblem */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSize, "shrink-0 drop-shadow-[0_6px_18px_rgba(255,90,31,0.38)]")}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="apexEmberMetal" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFB020" />
            <stop offset="48%" stopColor="#FF5A1F" />
            <stop offset="100%" stopColor="#EA380B" />
          </linearGradient>
          <linearGradient id="apexShieldBg" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="apexSteel" x1="16" y1="28" x2="48" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>

        {/* Hexagonal Athletic Crest */}
        <path
          d="M32 3L57 15.5V41.5L32 61L7 41.5V15.5L32 3Z"
          fill="url(#apexShieldBg)"
          stroke="url(#apexEmberMetal)"
          strokeWidth="2.8"
        />

        {/* Inner Dynamic Bevel */}
        <path
          d="M32 8.2L52 18.2V39.2L32 54.8L12 39.2V18.2L32 8.2Z"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.2"
        />

        {/* Sculpted Apex Mountain / Power Chevron */}
        <path
          d="M17.5 43L29.5 16.5H34.5L46.5 43H39.8L32 24.8L24.2 43H17.5Z"
          fill="url(#apexEmberMetal)"
        />

        {/* Integrated Olympic Barbell Crossbar */}
        <rect x="13" y="32.2" width="38" height="3.6" rx="1.8" fill="url(#apexSteel)" />
        {/* Left & Right Weight Plates */}
        <rect x="13.5" y="27.5" width="4.2" height="13" rx="1.6" fill="#F8FAFC" />
        <rect x="18.8" y="29.3" width="3.2" height="9.4" rx="1.2" fill="#38BDF8" />
        <rect x="46.3" y="27.5" width="4.2" height="13" rx="1.6" fill="#F8FAFC" />
        <rect x="42" y="29.3" width="3.2" height="9.4" rx="1.2" fill="#38BDF8" />
      </svg>

      {/* Proud Athletic Wordmark */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={cn(
              "font-display font-black italic uppercase tracking-tight text-white",
              wordmarkSize
            )}
          >
            APEX
          </span>
          <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#FF5A1F] to-[#FFB020] shadow-[0_0_10px_#FF5A1F]" />
        </div>
        <span className="mt-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.26em] text-[#FF8A3D]">
          ATHLETIC CLUB
        </span>
      </div>
    </motion.div>
  );
};
