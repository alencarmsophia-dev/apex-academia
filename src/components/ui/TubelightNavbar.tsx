import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";
import { ApexLogo } from "./ApexLogo";
import { LinkButton } from "./Button";

export interface NavItem {
  name: string;
  url: string;
  sectionId: string;
  icon: LucideIcon;
}

interface TubelightHeaderProps {
  items: NavItem[];
  whatsappUrl: string;
  className?: string;
}

/**
 * Vault #18 — Tubelight Navbar (vencedor 3x0 do Júri de Animações)
 * - Desktop (>= 1024px): 3 zonas matematicamente centralizadas (Logo | Tubelight Glass Pill | CTA único)
 * - Mobile (< 1024px): Top bar compacta (Logo + WhatsApp) + Tubelight Bottom Dock na zona do polegar
 */
export function TubelightHeader({ items, whatsappUrl, className }: TubelightHeaderProps) {
  const [activeTab, setActiveTab] = useState(items[0]?.name ?? "");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = items
      .map((item) => ({ name: item.name, el: document.getElementById(item.sectionId) }))
      .filter((s): s is { name: string; el: HTMLElement } => Boolean(s.el));

    if (!sections.length) return;

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0].name;
      for (const s of sections) {
        if (s.el.offsetTop <= marker) current = s.name;
      }
      setActiveTab(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [items]);

  return (
    <>
      {/* DESKTOP HEADER (>= 1024px) */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 hidden lg:block transition-all duration-300",
          scrolled ? "pt-3" : "pt-5",
          className
        )}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div
            className={cn(
              "grid grid-cols-[1fr_auto_1fr] items-center rounded-full transition-all duration-300",
              scrolled
                ? "bg-[#0F1115]/85 backdrop-blur-xl border border-[#282E3A] shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85)] px-3 pl-5 py-2"
                : "bg-transparent border border-transparent px-1 py-1.5"
            )}
          >
            {/* Esquerda: Logo Apex */}
            <a
              href="#inicio"
              onClick={() => setActiveTab(items[0]?.name ?? "")}
              className="justify-self-start rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B768]/80"
              aria-label="Apex Academia — Voltar ao início"
            >
              <ApexLogo compact={scrolled} />
            </a>

            {/* Centro: Vault #18 Tubelight Pill */}
            <nav
              aria-label="Navegação principal"
              className="justify-self-center flex items-center gap-1 rounded-full bg-[#161920]/80 border border-[#282E3A] backdrop-blur-lg p-1 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.7)]"
            >
              {items.map((item) => {
                const isActive = activeTab === item.name;
                return (
                  <a
                    key={item.name}
                    href={item.url}
                    onClick={() => setActiveTab(item.name)}
                    className={cn(
                      "relative cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors duration-150",
                      isActive
                        ? "text-[#F1F3F6]"
                        : "text-[#B6BCC7] hover:text-[#F1F3F6]"
                    )}
                  >
                    <span className="relative z-10">{item.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="tubelight-lamp-desktop"
                        className="absolute inset-0 rounded-full bg-[#1D222C] border border-[#3C4454]/80 -z-0"
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 320,
                          damping: 30,
                        }}
                      >
                        {/* Feixe Tubelight Ouro Atlético */}
                        <div className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-8 h-[3px] bg-[#D8B768] rounded-t-full">
                          <div className="absolute w-12 h-5 bg-[#D8B768]/25 rounded-full blur-md -top-2 -left-2 pointer-events-none" />
                          <div className="absolute w-8 h-4 bg-[#D8B768]/30 rounded-full blur-sm -top-1 left-0 pointer-events-none" />
                        </div>
                      </motion.div>
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Direita: 1 único CTA objetivo */}
            <div className="justify-self-end">
              <LinkButton
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                className="min-h-[38px] px-4 text-[13px]"
              >
                <span>Agendar aula</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </LinkButton>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE TOP BAR (< 1024px) */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between border-b border-[#282E3A]/90 bg-[#0F1115]/90 px-4 backdrop-blur-lg lg:hidden">
        <a
          href="#inicio"
          onClick={() => setActiveTab(items[0]?.name ?? "")}
          aria-label="Apex Academia — Início"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B768]/80"
        >
          <ApexLogo compact />
        </a>
        <LinkButton
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="sm"
          className="min-h-[38px] px-3.5 text-xs"
        >
          <span>Agendar aula</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </LinkButton>
      </header>

      {/* MOBILE BOTTOM TUBELIGHT DOCK (< 1024px) */}
      <nav
        aria-label="Navegação rápida mobile"
        className="fixed inset-x-0 bottom-0 z-50 px-3 pt-2 lg:hidden"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto grid max-w-md grid-cols-4 items-center rounded-2xl border border-[#3C4454]/80 bg-[#0F1115]/92 p-1.5 backdrop-blur-xl shadow-[0_12px_32px_-8px_rgba(0,0,0,0.9)]">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <a
                key={item.name}
                href={item.url}
                onClick={() => setActiveTab(item.name)}
                className={cn(
                  "relative flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-medium leading-none transition-colors",
                  isActive ? "text-[#F1F3F6]" : "text-[#8C94A2] hover:text-[#F1F3F6]"
                )}
              >
                <Icon
                  className={cn(
                    "relative z-10 h-[18px] w-[18px] transition-colors",
                    isActive ? "text-[#D8B768]" : "text-[#8C94A2]"
                  )}
                  strokeWidth={2.1}
                />
                <span className="relative z-10 truncate">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="tubelight-lamp-mobile"
                    className="absolute inset-0 rounded-xl bg-[#1D222C] border border-[#3C4454]/70 -z-0"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 30,
                    }}
                  >
                    <div className="absolute -top-[2px] left-1/2 -translate-x-1/2 w-7 h-[2.5px] bg-[#D8B768] rounded-t-full" />
                  </motion.div>
                )}
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
