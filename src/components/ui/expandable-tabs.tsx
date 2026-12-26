"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TabOption {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * #12 ExpandableTabs — Abas animadas com indicador spring em Volt Lime
 */
export function ExpandableTabs({
  tabs,
  activeId,
  onSelect,
  className,
}: {
  tabs: TabOption[];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/[0.1] bg-[#101216] p-1.5",
        className
      )}
      role="tablist"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(tab.id)}
            className={cn(
              "relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
              isActive ? "text-[#07080A]" : "text-[#9A9FA8] hover:text-[#F4F5F7]"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="apex-active-tab"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[#C8FF00] shadow-[0_8px_24px_-6px_rgba(200,255,0,0.5)]"
              />
            )}
            <Icon className="relative z-10 h-4 w-4 shrink-0" />
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
