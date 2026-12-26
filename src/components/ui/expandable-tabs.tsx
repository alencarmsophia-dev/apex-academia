import React from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";

export interface TabItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface ExpandableTabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export const ExpandableTabs: React.FC<ExpandableTabsProps> = ({
  tabs,
  activeId,
  onChange,
  className,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Modalidades APEX"
      className={cn(
        "inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-1.5 rounded-xl border border-[#D8B888]/18 bg-[#12110F] p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.4)]",
        className
      )}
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
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 sm:px-5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer",
              isActive
                ? "text-[#0A0A09]"
                : "text-[#9E978B] hover:text-[#F5F1E8]"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="apex-modality-tab-bg"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-lg bg-[#D8B888] shadow-[0_6px_20px_rgba(216,184,136,0.28)]"
              />
            )}
            <Icon className="relative z-10 h-4 w-4 shrink-0" />
            <span className="relative z-10 font-semibold tracking-wide">
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};
