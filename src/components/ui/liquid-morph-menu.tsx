import React, { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";

/* =====================================================================
   [17] NATIVE LIQUID MORPH FLOATING MENU (Mobile Thumb-First Nav)
   from Surubin Effects Vault v1.3
   ===================================================================== */

const ease = [0.22, 1, 0.36, 1] as const;

export interface LiquidMenuItem {
  id: string;
  label: string;
  href: string;
}

interface LiquidMorphMenuProps {
  items: LiquidMenuItem[];
  activeId: string;
  onSelect: (id: string, href: string) => void;
}

function RollingMenuButton({
  label,
  isActive,
  onClick,
  isOpen,
  index,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
  isOpen: boolean;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const animatingRef = useRef(false);
  const pendingLeaveRef = useRef(false);
  const chars = label.split("");
  const lockDuration = 28 * chars.length + 280;

  const handleEnter = useCallback(() => {
    pendingLeaveRef.current = false;
    if (hovered) return;
    setHovered(true);
    animatingRef.current = true;
    setTimeout(() => {
      animatingRef.current = false;
      if (pendingLeaveRef.current) {
        pendingLeaveRef.current = false;
        setHovered(false);
      }
    }, lockDuration);
  }, [hovered, lockDuration]);

  const handleLeave = useCallback(() => {
    if (animatingRef.current) {
      pendingLeaveRef.current = true;
    } else {
      setHovered(false);
    }
  }, []);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`font-display text-[26px] font-extrabold italic uppercase leading-none overflow-hidden cursor-pointer ${
        isActive ? "text-[#FF8A3D]" : "text-[#F8FAFC]"
      }`}
      style={{ letterSpacing: "0.02em", height: "1.05em" }}
      animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : 12 }}
      transition={{
        duration: 0.38,
        delay: isOpen ? 0.25 + 0.055 * index : 0,
        ease,
      }}
    >
      <div className="flex justify-center">
        {chars.map((char, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden"
            style={{ height: "1.05em" }}
          >
            <span
              className="flex flex-col"
              style={{
                transitionProperty: "transform",
                transitionDuration: hovered ? "700ms" : "0ms",
                transitionDelay: hovered ? `${24 * i}ms` : "0ms",
                transform: hovered ? "translateY(-50%)" : "translateY(0%)",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <span className="block" style={{ height: "1.05em", lineHeight: "1.05em" }}>
                {char === " " ? "\u00A0" : char}
              </span>
              <span
                className="block text-[#FF5A1F]"
                style={{ height: "1.05em", lineHeight: "1.05em" }}
                aria-hidden="true"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          </span>
        ))}
      </div>
    </motion.button>
  );
}

export const LiquidMorphMenu: React.FC<LiquidMorphMenuProps> = ({
  items,
  activeId,
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [isOpen]);

  return (
    <motion.div
      ref={containerRef}
      className="fixed bottom-5 left-1/2 z-[90] lg:hidden"
      style={{ x: "-50%" }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
    >
      <motion.div
        className="relative flex flex-col overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
        onClick={() => {
          if (!isOpen) setIsOpen(true);
        }}
        animate={{
          width: isOpen ? 290 : 164,
          height: isOpen ? 336 : 52,
          borderRadius: isOpen ? 28 : 999,
        }}
        whileTap={!isOpen ? { scale: 0.96 } : undefined}
        transition={{
          duration: 0.65,
          ease,
          height: { duration: isOpen ? 0.65 : 0.2 },
        }}
      >
        {/* Vibrant Solar Ember Base Layer */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #FF5A1F 0%, #FF8A00 100%)",
            border: "1px solid rgba(255,255,255,0.28)",
            borderRadius: "inherit",
          }}
        />

        {/* Deep Midnight Navy Liquid Circle Expanding From Bottom */}
        <motion.div
          className="absolute left-1/2 bg-[#0F172A]"
          style={{
            width: "215%",
            height: "215%",
            borderRadius: "50%",
            x: "-50%",
            boxShadow: "inset 0 2px 30px rgba(14,165,233,0.18)",
          }}
          animate={{ bottom: isOpen ? "-18%" : "-215%" }}
          transition={{
            duration: 0.7,
            ease,
            delay: isOpen ? 0.06 : 0,
          }}
        />

        {/* Menu Links */}
        <div
          className="relative z-10 flex flex-col items-center justify-center gap-4 px-4 pt-5"
          style={{
            pointerEvents: isOpen ? "auto" : "none",
            opacity: isOpen ? 1 : 0,
            flex: isOpen ? 1 : 0,
            overflow: "hidden",
          }}
        >
          {items.map((item, idx) => (
            <RollingMenuButton
              key={item.id}
              label={item.label}
              isActive={activeId === item.id}
              isOpen={isOpen}
              index={idx}
              onClick={() => {
                setIsOpen(false);
                onSelect(item.id, item.href);
              }}
            />
          ))}
        </div>

        {/* Bottom Trigger Bar: Menu + Morphing Bars/X */}
        <motion.button
          type="button"
          aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          aria-expanded={isOpen}
          className="relative z-10 flex h-[52px] w-full shrink-0 items-center justify-between px-6 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen((v) => !v);
          }}
        >
          <motion.span
            className="font-mono-tech text-xs font-bold uppercase tracking-[0.2em]"
            animate={{ color: isOpen ? "#F8FAFC" : "#FFFFFF" }}
            transition={{ duration: 0.25 }}
          >
            {isOpen ? "Fechar" : "Menu"}
          </motion.span>

          <div className="relative flex h-6 w-6 items-center justify-center">
            <motion.span
              className="absolute block h-[2.2px] w-[18px] rounded-full bg-white"
              animate={{
                rotate: isOpen ? 45 : 0,
                y: isOpen ? 0 : -3.5,
              }}
              transition={{ duration: 0.35, ease }}
            />
            <motion.span
              className="absolute block h-[2.2px] w-[18px] rounded-full bg-white"
              animate={{
                rotate: isOpen ? -45 : 0,
                y: isOpen ? 0 : 3.5,
              }}
              transition={{ duration: 0.35, ease }}
            />
          </div>
        </motion.button>
      </motion.div>
    </motion.div>
  );
};
