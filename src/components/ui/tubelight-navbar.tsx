import React from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";

/* =====================================================================
   [18] NATIVE TUBELIGHT NAVBAR (Desktop Floating Glass Beam)
   from Surubin Effects Vault v1.3
   ===================================================================== */

export interface TubelightNavItem {
  id: string;
  name: string;
  href: string;
  icon: LucideIcon;
}

interface TubelightNavbarProps {
  items: TubelightNavItem[];
  activeId: string;
  onSelect: (id: string, href: string) => void;
  className?: string;
}

export const TubelightNavbar: React.FC<TubelightNavbarProps> = ({
  items,
  activeId,
  onSelect,
  className,
}) => {
  return (
    <nav
      aria-label="Navegação desktop"
      className={cn(
        "hidden lg:flex items-center gap-1 rounded-full border border-white/12 bg-[#0F172A]/80 p-1.5 backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              onSelect(item.id, item.href);
            }}
            className={cn(
              "relative inline-flex items-center gap-2 cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200",
              isActive ? "text-white" : "text-slate-400 hover:text-white"
            )}
          >
            <Icon className={cn("relative z-10 h-3.5 w-3.5", isActive ? "text-[#FF8A3D]" : "text-slate-400")} />
            <span className="relative z-10">{item.name}</span>

            {isActive && (
              <motion.div
                layoutId="apex-v4-tubelight"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="absolute inset-0 -z-0 rounded-full bg-gradient-to-b from-white/12 to-white/[0.04] border border-white/15"
              >
                {/* Luminous Solar Ember Tubelight Beam */}
                <div className="absolute -top-[3px] left-1/2 h-[3px] w-10 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#FF5A1F] via-[#FFB020] to-[#FF5A1F]">
                  <div className="absolute -left-3 -top-2 h-6 w-16 rounded-full bg-[#FF5A1F]/40 blur-md" />
                  <div className="absolute left-1 -top-1 h-4 w-8 rounded-full bg-[#FFB020]/45 blur-sm" />
                </div>
              </motion.div>
            )}
          </a>
        );
      })}
    </nav>
  );
};
