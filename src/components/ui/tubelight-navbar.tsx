import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export interface NavItem {
  name: string;
  href: string;
  id: string;
}

interface TubelightNavbarProps {
  items: NavItem[];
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
      aria-label="Navegação principal"
      className={cn(
        "hidden lg:flex items-center gap-1 rounded-full border border-[#D8B888]/15 bg-[#12110F]/85 px-1.5 py-1 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      {items.map((item) => {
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
              "relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-200",
              isActive
                ? "text-[#F5F1E8]"
                : "text-[#9E978B] hover:text-[#F5F1E8]"
            )}
          >
            <span className="relative z-10">{item.name}</span>
            {isActive && (
              <motion.div
                layoutId="apex-tubelight-pill"
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 32,
                }}
                className="absolute inset-0 -z-0 rounded-full bg-[#D8B888]/12 border border-[#D8B888]/25"
              >
                {/* Champagne Tubelight Top Beam */}
                <div className="absolute -top-[3px] left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-full bg-[#D8B888]">
                  <div className="absolute -left-2 -top-1.5 h-4 w-12 rounded-full bg-[#D8B888]/30 blur-md" />
                </div>
              </motion.div>
            )}
          </a>
        );
      })}
    </nav>
  );
};
