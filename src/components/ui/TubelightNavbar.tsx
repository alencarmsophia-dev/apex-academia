import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { cn } from "../../lib/utils";
import { ApexLogo } from "./ApexLogo";
import { LinkButton } from "./Button";

export interface NavItem {
  name: string;
  url: string;
  sectionId: string;
  number: string;
  hint: string;
}

interface SiteHeaderProps {
  items: NavItem[];
  whatsappUrl: string;
  phoneDisplay: string;
  addressShort: string;
  className?: string;
}

/**
 * Cabeçalho de SITE (Desktop + Smartphone):
 * - Desktop (>= 1024px): Vault #18 Tubelight Navbar com feixe dourado deslizante em mola.
 * - Mobile (< 1024px): Barra superior editorial limpa + Menu Cinético em Cascata (inspirado no #20 Sterling Gate)
 *   — 100% experiência de SITE de academia (sem barra inferior de aplicativo).
 */
export function SiteHeader({
  items,
  whatsappUrl,
  phoneDisplay,
  addressShort,
  className,
}: SiteHeaderProps) {
  const [activeTab, setActiveTab] = useState(items[0]?.name ?? "");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      {/* DESKTOP HEADER (>= 1024px) — Vault #18 Tubelight Navbar */}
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
                ? "bg-[#0F1115]/88 backdrop-blur-xl border border-[#282E3A] shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85)] px-3 pl-5 py-2"
                : "bg-transparent border border-transparent px-1 py-1.5"
            )}
          >
            <a
              href="#inicio"
              onClick={() => setActiveTab(items[0]?.name ?? "")}
              className="justify-self-start rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B768]/80"
              aria-label="Apex Academia — Voltar ao início"
            >
              <ApexLogo compact={scrolled} />
            </a>

            <nav
              aria-label="Navegação principal"
              className="justify-self-center flex items-center gap-1 rounded-full bg-[#161920]/85 border border-[#282E3A] backdrop-blur-lg p-1 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.7)]"
            >
              {items.map((item) => {
                const isActive = activeTab === item.name;
                return (
                  <a
                    key={item.name}
                    href={item.url}
                    onClick={() => setActiveTab(item.name)}
                    className={cn(
                      "relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150",
                      isActive ? "text-[#F1F3F6]" : "text-[#B6BCC7] hover:text-[#F1F3F6]"
                    )}
                  >
                    <span className="relative z-10">{item.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="tubelight-lamp-desktop"
                        className="absolute inset-0 rounded-full bg-[#1D222C] border border-[#3C4454]/80 -z-0"
                        initial={false}
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      >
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

      {/* MOBILE SITE HEADER (< 1024px) — Editorial Top Bar (ZERO app bottom dock) */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-4 transition-all duration-300 lg:hidden",
          scrolled || menuOpen
            ? "border-b border-[#282E3A] bg-[#0F1115]/92 backdrop-blur-xl shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]"
            : "border-b border-transparent bg-gradient-to-b from-[#0F1115]/85 to-transparent"
        )}
      >
        <a
          href="#inicio"
          onClick={() => {
            setActiveTab(items[0]?.name ?? "");
            setMenuOpen(false);
          }}
          aria-label="Apex Academia — Início"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B768]/80"
        >
          <ApexLogo compact />
        </a>

        <div className="flex items-center gap-2">
          <LinkButton
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
            className="min-h-[40px] px-3.5 text-xs"
          >
            <span>Agendar</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </LinkButton>

          {/* Botão Menu Cinético com ícone animado (Vault #19 MenuCloseIcon controlado por estado) */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu de navegação"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#3C4454] bg-[#161920]/90 text-[#F1F3F6] transition-colors hover:border-[#D8B768]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B768]"
          >
            <svg viewBox="0 0 40 40" fill="none" className="h-6 w-6" aria-hidden="true">
              <motion.line
                x1="10"
                x2="30"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                animate={menuOpen ? { y1: 20, y2: 20, rotate: 45 } : { y1: 13, y2: 13, rotate: 0 }}
                transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                style={{ transformOrigin: "20px 20px" }}
              />
              <motion.line
                x1="10"
                y1="20"
                x2="30"
                y2="20"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.18 }}
                style={{ transformOrigin: "20px 20px" }}
              />
              <motion.line
                x1="10"
                x2="30"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                animate={menuOpen ? { y1: 20, y2: 20, rotate: -45 } : { y1: 27, y2: 27, rotate: 0 }}
                transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                style={{ transformOrigin: "20px 20px" }}
              />
            </svg>
          </button>
        </div>
      </header>

      {/* MOBILE KINETIC CASCADE MENU OVERLAY (inspirado no Vault #20 Sterling Gate em 3 camadas) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            {/* Camada 1: Véu Ouro Atlético */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-[#D8B768]"
            />
            {/* Camada 2: Véu Cobalto Esportivo */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 bg-[#355992]"
            />
            {/* Camada 3: Painel Grafite Editorial */}
            <motion.nav
              aria-label="Menu do site"
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.46, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-full flex-col justify-between bg-[#0F1115] px-6 pt-24 pb-8 overflow-y-auto"
            >
              <div className="space-y-2">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#6B95D6]">
                  Navegar pelo site
                </p>
                {items.map((item, idx) => {
                  const isActive = activeTab === item.name;
                  return (
                    <motion.a
                      key={item.name}
                      href={item.url}
                      onClick={() => {
                        setActiveTab(item.name);
                        setMenuOpen(false);
                      }}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.32, delay: 0.14 + idx * 0.05 }}
                      className={cn(
                        "group flex items-center justify-between rounded-2xl border px-4 py-3.5 transition-colors",
                        isActive
                          ? "border-[#7D6633] bg-[#1D222C]"
                          : "border-[#282E3A] bg-[#161920]/70 hover:border-[#3C4454]"
                      )}
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs font-semibold text-[#D8B768]">
                          {item.number}
                        </span>
                        <div>
                          <p className="font-display text-2xl font-bold uppercase tracking-wide text-[#F1F3F6]">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#8C94A2]">{item.hint}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-[#D8B768] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </motion.a>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.35 }}
                className="mt-6 space-y-4 border-t border-[#282E3A] pt-5"
              >
                <div className="flex items-start gap-2.5 text-xs text-[#B6BCC7]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B768]" />
                  <span>{addressShort}</span>
                </div>
                <LinkButton
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp {phoneDisplay}</span>
                </LinkButton>
              </motion.div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
