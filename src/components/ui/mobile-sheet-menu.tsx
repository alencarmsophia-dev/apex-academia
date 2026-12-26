"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronRight,
  CreditCard,
  Dumbbell,
  Flame,
  Home,
  MapPin,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";

export interface MobileNavItem {
  label: string;
  subtitle: string;
  href: string;
  icon: "home" | "modalidades" | "planos" | "experimental" | "local";
}

const ICONS = {
  home: Home,
  modalidades: Dumbbell,
  planos: CreditCard,
  experimental: Flame,
  local: MapPin,
};

export function MobileSheetMenu({
  items,
  whatsappUrl,
}: {
  items: MobileNavItem[];
  whatsappUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(items[0]?.href ?? "#inicio");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const mid = window.innerHeight * 0.42;
    let current = items[0]?.href ?? "#inicio";
    for (const item of items) {
      const el = document.getElementById(item.href.slice(1));
      if (el && el.getBoundingClientRect().top <= mid) current = item.href;
    }
    setActiveHref(current);
  }, [open, items]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-[72] bg-black/70 lg:hidden"
          />
        )}
      </AnimatePresence>

      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[75] lg:hidden w-[calc(100%-24px)] max-w-[380px] pointer-events-none"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.nav
              key="sheet"
              aria-label="Menu principal"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto relative overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#0B0D11]/95 p-4 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.1)]"
            >
              <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-white/20" aria-hidden="true" />
              <div className="flex items-center justify-between px-1 pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C8FF00] font-display text-sm font-black text-[#07080A]">
                    A
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-base font-extrabold uppercase tracking-wider text-white">
                      APEX ACADEMIA
                    </p>
                    <p className="text-[11px] text-[#9A9FA8]">Imperatriz · MA</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[#F4F5F7] active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="mt-2.5 space-y-1">
                {items.map((item) => {
                  const Icon = ICONS[item.icon];
                  const isActive = activeHref === item.href;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={
                          isActive
                            ? "flex items-center gap-3 rounded-2xl border border-[#C8FF00]/35 bg-[#C8FF00]/10 px-3 py-2.5"
                            : "flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2.5 active:bg-white/[0.08]"
                        }
                      >
                        <span
                          className={
                            isActive
                              ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C8FF00] text-[#07080A]"
                              : "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#9A9FA8]"
                          }
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[14px] font-semibold leading-tight text-white">
                            {item.label}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-[#9A9FA8]">
                            {item.subtitle}
                          </p>
                        </div>
                        <ChevronRight
                          className={isActive ? "h-4 w-4 text-[#C8FF00]" : "h-4 w-4 text-[#525760]"}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C8FF00] px-5 py-3 text-[13px] font-bold text-[#07080A] shadow-[0_10px_28px_-8px_rgba(200,255,0,0.55)] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Agendar Aula Grátis</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.nav>
          ) : (
            <motion.div
              key="pill"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              className="pointer-events-auto mx-auto flex w-fit items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#0B0D11]/95 p-1.5 pl-3.5 shadow-[0_14px_36px_-8px_rgba(0,0,0,0.92)]"
            >
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Abrir menu"
                className="inline-flex items-center gap-2 pr-2.5 text-[12px] font-semibold text-[#F4F5F7]"
              >
                <Menu className="h-4 w-4 text-[#C8FF00]" />
                <span>Menu</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF00] px-3.5 py-2 text-[12px] font-bold text-[#07080A] active:scale-95"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Aula Grátis</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
