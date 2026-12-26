import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";

/* =====================================================================
   [12] NATIVE EXPANDABLE TABS (Spring-Expanding Icon + Label Pills)
   from Surubin Effects Vault v1.3
   ===================================================================== */

export interface ExpandableTabItem {
  id: string;
  label: string;
  icon: LucideIcon;
  accentGradient: string;
}

interface ExpandableTabsProps {
  tabs: ExpandableTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

const spanVariants = {
  initial: { width: 0, opacity: 0 },
  animate: { width: "auto", opacity: 1 },
  exit: { width: 0, opacity: 0 },
};

const springTransition = { type: "spring" as const, bounce: 0.15, duration: 0.5 };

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
        "inline-flex items-center gap-1.5 rounded-2xl border border-white/12 bg-[#131D33]/90 p-1.5 backdrop-blur-xl shadow-[0_14px_36px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      {tabs.map((tab, idx) => {
        const Icon = tab.icon;
        const isSelected = tab.id === activeId;
        return (
          <React.Fragment key={tab.id}>
            {idx > 0 && (
              <div className="h-5 w-[1px] bg-white/10" aria-hidden="true" />
            )}
            <motion.button
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onChange(tab.id)}
              animate={{
                paddingLeft: isSelected ? "1.15rem" : "0.85rem",
                paddingRight: isSelected ? "1.15rem" : "0.85rem",
                gap: isSelected ? "0.55rem" : "0rem",
              }}
              transition={springTransition}
              className={cn(
                "relative flex items-center justify-center rounded-xl py-2.5 text-sm font-bold transition-colors cursor-pointer overflow-hidden",
                isSelected ? "text-white" : "text-slate-400 hover:text-white"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="apex-v4-expandable-pill"
                  transition={springTransition}
                  className={cn(
                    "absolute inset-0 rounded-xl bg-gradient-to-r shadow-lg",
                    tab.accentGradient
                  )}
                />
              )}
              <Icon className="relative z-10 h-4 w-4 shrink-0" />
              <AnimatePresence initial={false}>
                {isSelected && (
                  <motion.span
                    variants={spanVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={springTransition}
                    className="relative z-10 overflow-hidden whitespace-nowrap"
                  >
                    {tab.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </React.Fragment>
        );
      })}
    </div>
  );
};
