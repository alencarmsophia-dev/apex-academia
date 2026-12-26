"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * #22 GlowCard — Spotlight Volt Lime sincronizado com o cursor no desktop, zero custo no mobile
 */
export function GlowCard({
  children,
  className,
  accent = "rgba(200, 255, 0, 0.14)",
}: {
  children: React.ReactNode;
  className?: string;
  accent?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--gx", `${(e.clientX - rect.left).toFixed(1)}px`);
    ref.current.style.setProperty("--gy", `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101216] transition-colors duration-200 hover:border-[#C8FF00]/35",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 hidden lg:block"
        style={{
          background: `radial-gradient(300px circle at var(--gx, 50%) var(--gy, 50%), ${accent}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
