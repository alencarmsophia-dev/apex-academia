import React, { useRef } from "react";
import { cn } from "../../lib/utils";

interface AnimatedFrameCardProps {
  children: React.ReactNode;
  featured?: boolean;
  className?: string;
  innerClassName?: string;
}

/**
 * Moldura Animada (Borda luminosa giratória GPU + Spotlight sutil no mouse)
 * Visível tanto no desktop quanto no Android/iOS com zero jank.
 */
export function AnimatedFrameCard({
  children,
  featured = false,
  className,
  innerClassName,
}: AnimatedFrameCardProps) {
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
        "group apex-animated-frame rounded-3xl p-[1.5px]",
        !featured && "apex-animated-frame-subtle",
        featured
          ? "shadow-[0_24px_60px_-24px_rgba(216,183,104,0.28)]"
          : "shadow-[0_18px_40px_-24px_rgba(0,0,0,0.8)]",
        className
      )}
    >
      <div
        className={cn(
          "relative z-10 h-full overflow-hidden rounded-[22.5px] bg-[#161920] transition-colors duration-200",
          featured && "bg-gradient-to-b from-[#21242D] via-[#1A1E27] to-[#151820]",
          innerClassName
        )}
      >
        {/* Spotlight interativo no desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block"
          style={{
            background: featured
              ? "radial-gradient(280px circle at var(--gx, 50%) var(--gy, 50%), rgba(216, 183, 104, 0.14), transparent 70%)"
              : "radial-gradient(280px circle at var(--gx, 50%) var(--gy, 50%), rgba(107, 149, 214, 0.12), transparent 70%)",
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
