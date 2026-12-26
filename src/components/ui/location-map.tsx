import React, { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  useSpring,
} from "framer-motion";
import { MapPin, ArrowUpRight, Maximize2, Minimize2, Navigation } from "lucide-react";
import { cn } from "../../lib/utils";

interface LocationMapProps {
  location?: string;
  address?: string;
  coordinates?: string;
  mapsUrl?: string;
  className?: string;
}

export const LocationMap: React.FC<LocationMapProps> = ({
  location = "Nova Imperatriz · Imperatriz – MA",
  address = "Av. Bernardo Sayão, 1420 · CEP 65907-000",
  coordinates = "5.5256° S, 47.4797° W",
  mapsUrl = "https://www.google.com/maps/search/?api=1&query=Av.+Bernardo+Sayao+1420+Nova+Imperatriz+Imperatriz+MA",
  className,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-80, 80], [6, -6]);
  const rotateY = useTransform(mouseX, [-80, 80], [-6, 6]);
  const springRotateX = useSpring(rotateX, { stiffness: 260, damping: 28 });
  const springRotateY = useSpring(rotateY, { stiffness: 260, damping: 28 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={containerRef}
      className={cn("relative w-full select-none", className)}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        layout
        onClick={() => setIsExpanded((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsExpanded((prev) => !prev);
          }
        }}
        aria-label={isExpanded ? "Recolher mapa da unidade" : "Expandir mapa da unidade APEX"}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{ height: isExpanded ? 320 : 210 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative w-full cursor-pointer overflow-hidden rounded-xl border border-[#D8B888]/20 bg-[#12110F] shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-colors hover:border-[#D8B888]/40"
      >
        {/* Architectural Obsidian + Champagne Map Grid */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 600 320"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern id="apexMapGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#D8B888"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="pinHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D8B888" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#D8B888" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="600" height="320" fill="#100F0D" />
          <rect width="600" height="320" fill="url(#apexMapGrid)" />

          {/* Urban Blocks */}
          <g fill="#191714" stroke="#D8B888" strokeOpacity="0.08" strokeWidth="0.8">
            <rect x="44" y="26" width="94" height="58" rx="4" />
            <rect x="164" y="22" width="118" height="62" rx="4" />
            <rect x="312" y="24" width="106" height="60" rx="4" />
            <rect x="446" y="28" width="110" height="56" rx="4" />
            <rect x="48" y="114" width="88" height="72" rx="4" />
            <rect x="166" y="114" width="112" height="72" rx="4" />
            <rect x="312" y="114" width="106" height="72" rx="4" />
            <rect x="446" y="114" width="108" height="72" rx="4" />
            <rect x="52" y="218" width="104" height="64" rx="4" />
            <rect x="186" y="218" width="114" height="64" rx="4" />
            <rect x="328" y="218" width="118" height="64" rx="4" />
          </g>

          {/* Primary Avenue: Av. Bernardo Sayão */}
          <motion.path
            d="M 0 100 L 600 100"
            stroke="#D8B888"
            strokeOpacity={isExpanded ? 0.52 : 0.34}
            strokeWidth={isExpanded ? 5 : 4}
            initial={false}
            animate={{ strokeOpacity: isExpanded ? 0.55 : 0.34 }}
          />
          <path d="M 0 202 L 600 202" stroke="#F5F1E8" strokeOpacity="0.12" strokeWidth="2.5" />
          <path d="M 150 0 L 150 320" stroke="#F5F1E8" strokeOpacity="0.12" strokeWidth="2.5" />
          <path d="M 296 0 L 296 320" stroke="#D8B888" strokeOpacity="0.26" strokeWidth="3.5" />
          <path d="M 432 0 L 432 320" stroke="#F5F1E8" strokeOpacity="0.1" strokeWidth="2" />

          {/* Street label when expanded */}
          <AnimatePresence>
            {isExpanded && (
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <text
                  x="62"
                  y="92"
                  fill="#D8B888"
                  fillOpacity="0.78"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.6"
                >
                  AV. BERNARDO SAYÃO
                </text>
                <text
                  x="306"
                  y="272"
                  fill="#9E978B"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.4"
                >
                  NOVA IMPERATRIZ · MA
                </text>
              </motion.g>
            )}
          </AnimatePresence>

          {/* Animated Pin Halo */}
          <circle cx="296" cy="100" r="44" fill="url(#pinHalo)" />
          <motion.circle
            cx="296"
            cy="100"
            r="12"
            fill="none"
            stroke="#D8B888"
            strokeWidth="1.5"
            animate={{ r: [10, 22, 10], opacity: [0.8, 0.1, 0.8] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="296" cy="100" r="6" fill="#D8B888" />
          <circle cx="296" cy="100" r="2.5" fill="#0A0A09" />
        </svg>

        {/* Soft bottom gradient for text legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-[#0A0A09]/45 to-transparent" />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between px-4 pt-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B888]/25 bg-[#0A0A09]/80 px-3 py-1 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D8B888] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D8B888]" />
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#D8B888]">
              Unidade Aberta
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0A0A09]/75 px-2.5 py-1 text-[11px] text-[#9E978B] backdrop-blur-md">
            {isExpanded ? <Minimize2 className="h-3.5 w-3.5 text-[#D8B888]" /> : <Maximize2 className="h-3.5 w-3.5 text-[#D8B888]" />}
            <span className="hidden sm:inline">{isExpanded ? "Recolher" : "Expandir"}</span>
          </span>
        </div>

        {/* Bottom Info Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
          <div>
            <div className="flex items-center gap-2 text-[#D8B888]">
              <MapPin className="h-4 w-4 shrink-0" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em]">
                {coordinates}
              </span>
            </div>
            <p className="mt-1 text-base font-semibold text-[#F5F1E8]">{location}</p>
            <p className="text-xs text-[#9E978B]">{address}</p>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex w-fit items-center gap-2 rounded-[4px] border border-[#D8B888]/40 bg-[#D8B888]/12 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D8B888] backdrop-blur-md transition-colors hover:bg-[#D8B888] hover:text-[#0A0A09]"
          >
            <Navigation className="h-3.5 w-3.5" />
            Abrir no Maps
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Hover subtle champagne sheen */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[#D8B888]/25"
        />
      </motion.div>
    </motion.div>
  );
};
