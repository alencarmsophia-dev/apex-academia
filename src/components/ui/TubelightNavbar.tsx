import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  CreditCard,
  Dumbbell,
  Home,
  Layers,
  MapPin,
  MessageCircle,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { ApexLogo } from "./ApexLogo";
import { LinkButton } from "./Button";

export interface NavItem {
  name: string;
  url: string;
  sectionId: string;
  group: "academia" | "visita";
  icon: LucideIcon;
}

export const SITE_NAV_ITEMS: NavItem[] = [
  { name: "Início", url: "#inicio", sectionId: "inicio", group: "academia", icon: Home },
  { name: "Arena", url: "#arena", sectionId: "arena", group: "academia", icon: Layers },
  { name: "Modalidades", url: "#modalidades", sectionId: "modalidades", group: "academia", icon: Dumbbell },
  { name: "Experiência", url: "#experiencia", sectionId: "experiencia", group: "academia", icon: Sparkles },
  { name: "Planos", url: "#planos", sectionId: "planos", group: "visita", icon: CreditCard },
  { name: "Localização", url: "#localizacao", sectionId: "localizacao", group: "visita", icon: MapPin },
];

interface SiteHeaderProps {
  whatsappUrl: string;
  phoneDisplay: string;
  addressShort: string;
  className?: string;
}

/**
 * Cabeçalho Editorial de SITE com Marca Centralizada & Logo Maior:
 * - Desktop (>= 1024px): Links principais à esquerda (Vault #18 Tubelight) | LOGO + APEX centralizados | Links de visita + CTA à direita.
 * - Mobile (< 1024px): Botão Menu à esquerda | LOGO + APEX centralizados | CTA "Agendar" à direita.
 * - Drawer lateral hierárquico limpo (ZERO números, agrupado por "A Academia" e "Planos & Visita").
 */
export function SiteHeader({
  whatsappUrl,
  phoneDisplay,
  addressShort,
  className,
}: SiteHeaderProps) {
  const [activeTab, setActiveTab] = useState(SITE_NAV_ITEMS[0].name);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const leftDesktopLinks = SITE_NAV_ITEMS.slice(0, 4); // Início, Arena, Modalidades, Experiência
  const rightDesktopLinks = SITE_NAV_ITEMS.slice(4);   // Planos, Localização
  const academiaGroup = SITE_NAV_ITEMS.filter((i) => i.group === "academia");
  const visitaGroup = SITE_NAV_ITEMS.filter((i) => i.group === "visita");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = SITE_NAV_ITEMS.map((item) => ({
      name: item.name,
      el: document.getElementById(item.sectionId),
    })).filter((s): s is { name: string; el: HTMLElement } => Boolean(s.el));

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
  }, []);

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

  const renderDesktopLink = (item: NavItem) => {
    const isActive = activeTab === item.name;
    return (
      <a
        key={item.name}
        href={item.url}
        onClick={() => setActiveTab(item.name)}
        className={cn(
          "relative cursor-pointer rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-150",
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
            <div className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-7 h-[2.5px] bg-[#D8B768] rounded-t-full">
              <div className="absolute w-10 h-4 bg-[#D8B768]/25 rounded-full blur-md -top-1.5 -left-1.5 pointer-events-none" />
            </div>
          </motion.div>
        )}
      </a>
    );
  };

  return (
    <>
      {/* DESKTOP HEADER (>= 1024px) — Logo + Nome Centralizados com Hierarquia Limpa */}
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
                ? "bg-[#0F1115]/90 backdrop-blur-xl border border-[#282E3A] shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85)] px-4 py-2"
                : "bg-[#0F1115]/45 backdrop-blur-md border border-white/[0.06] px-5 py-2.5"
            )}
          >
            {/* Esquerda: Links da Academia */}
            <nav aria-label="Links principais" className="justify-self-start flex items-center gap-0.5">
              {leftDesktopLinks.map(renderDesktopLink)}
            </nav>

            {/* Centro: Logo Maior + Nome Centralizado */}
            <a
              href="#inicio"
              onClick={() => setActiveTab(SITE_NAV_ITEMS[0].name)}
              className="justify-self-center rounded-xl px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B768]/80"
              aria-label="Apex Academia — Voltar ao início"
            >
              <ApexLogo size={scrolled ? "sm" : "md"} showSubtitle={!scrolled} />
            </a>

            {/* Direita: Links de Visita + CTA */}
            <div className="justify-self-end flex items-center gap-2">
              <nav aria-label="Planos e visita" className="flex items-center gap-0.5">
                {rightDesktopLinks.map(renderDesktopLink)}
              </nav>
              <LinkButton
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                className="ml-1 min-h-[38px] px-4 text-[13px]"
              >
                <span>Agendar</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </LinkButton>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE HEADER (< 1024px) — Botão Menu | LOGO + APEX Centralizados | CTA */}
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 grid h-[68px] grid-cols-[44px_1fr_auto] items-center gap-2 px-3.5 transition-all duration-300 lg:hidden",
          scrolled || menuOpen
            ? "border-b border-[#282E3A] bg-[#0F1115]/94 backdrop-blur-xl shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)]"
            : "border-b border-transparent bg-gradient-to-b from-[#0F1115]/88 via-[#0F1115]/50 to-transparent"
        )}
      >
        {/* Esquerda: Botão abrir menu */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-label="Abrir menu de navegação"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#282E3A] bg-[#161920]/85 text-[#F1F3F6] transition-colors hover:border-[#D8B768]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B768]"
        >
          <span className="flex flex-col gap-[5px]" aria-hidden="true">
            <span className="h-[2px] w-5 rounded-full bg-[#F1F3F6]" />
            <span className="h-[2px] w-3.5 rounded-full bg-[#D8B768]" />
            <span className="h-[2px] w-5 rounded-full bg-[#F1F3F6]" />
          </span>
        </button>

        {/* Centro: Logo Maior + Nome Centralizados */}
        <a
          href="#inicio"
          onClick={() => {
            setActiveTab(SITE_NAV_ITEMS[0].name);
            setMenuOpen(false);
          }}
          aria-label="Apex Academia — Início"
          className="justify-self-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B768]/80"
        >
          <ApexLogo size="sm" showSubtitle={false} />
        </a>

        {/* Direita: CTA enxuto */}
        <LinkButton
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="sm"
          className="min-h-[38px] px-3 text-xs"
        >
          <span>Agendar</span>
        </LinkButton>
      </header>

      {/* MOBILE HIERARCHICAL DRAWER MENU (Limpo, organizado por seções, ZERO números) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop escurecido */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-[#050608]/75 backdrop-blur-sm"
            />

            {/* Drawer lateral esquerdo limpo */}
            <motion.aside
              aria-label="Menu de navegação"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="relative flex h-full w-[84%] max-w-[330px] flex-col justify-between border-r border-[#282E3A] bg-[#0F1115] shadow-[20px_0_60px_-15px_rgba(0,0,0,0.95)]"
            >
              {/* Topo do drawer */}
              <div className="flex items-center justify-between border-b border-[#282E3A] px-5 py-4">
                <ApexLogo size="sm" showSubtitle />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#282E3A] bg-[#161920] text-[#B6BCC7] transition-colors hover:text-[#F1F3F6]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Links agrupados com hierarquia clara */}
              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
                <div>
                  <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B95D6]">
                    A Academia
                  </p>
                  <ul className="mt-2 space-y-1">
                    {academiaGroup.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.name;
                      return (
                        <li key={item.name}>
                          <a
                            href={item.url}
                            onClick={() => {
                              setActiveTab(item.name);
                              setMenuOpen(false);
                            }}
                            className={cn(
                              "flex min-h-[46px] items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors",
                              isActive
                                ? "bg-[#1D222C] text-[#F1F3F6] border border-[#3C4454]/80"
                                : "text-[#B6BCC7] hover:bg-[#161920] hover:text-[#F1F3F6]"
                            )}
                          >
                            <span className="flex items-center gap-3">
                              <Icon
                                className={cn(
                                  "h-4 w-4",
                                  isActive ? "text-[#D8B768]" : "text-[#8C94A2]"
                                )}
                              />
                              <span>{item.name}</span>
                            </span>
                            <ChevronRight className="h-4 w-4 text-[#8C94A2]" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="border-t border-[#282E3A] pt-5">
                  <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D8B768]">
                    Planos & Visita
                  </p>
                  <ul className="mt-2 space-y-1">
                    {visitaGroup.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.name;
                      return (
                        <li key={item.name}>
                          <a
                            href={item.url}
                            onClick={() => {
                              setActiveTab(item.name);
                              setMenuOpen(false);
                            }}
                            className={cn(
                              "flex min-h-[46px] items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors",
                              isActive
                                ? "bg-[#1D222C] text-[#F1F3F6] border border-[#3C4454]/80"
                                : "text-[#B6BCC7] hover:bg-[#161920] hover:text-[#F1F3F6]"
                            )}
                          >
                            <span className="flex items-center gap-3">
                              <Icon
                                className={cn(
                                  "h-4 w-4",
                                  isActive ? "text-[#D8B768]" : "text-[#8C94A2]"
                                )}
                              />
                              <span>{item.name}</span>
                            </span>
                            <ChevronRight className="h-4 w-4 text-[#8C94A2]" />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Rodapé do drawer com ação principal */}
              <div className="border-t border-[#282E3A] bg-[#161920]/70 p-4 space-y-3">
                <p className="flex items-start gap-2 text-xs leading-relaxed text-[#8C94A2]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D8B768]" />
                  <span>{addressShort}</span>
                </p>
                <LinkButton
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp {phoneDisplay}</span>
                </LinkButton>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
