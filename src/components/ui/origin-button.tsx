import React, { useRef, useState } from "react";
import { cn } from "../../lib/utils";

interface OriginButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  target?: string;
  rel?: string;
  variant?: "primary" | "outline" | "ghost";
  children: React.ReactNode;
}

export const OriginButton: React.FC<OriginButtonProps> = ({
  href,
  target,
  rel,
  variant = "primary",
  className,
  children,
  onMouseEnter,
  onMouseLeave,
  ...props
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleEnter = (e: React.MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (rect) {
      setCoords({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
        active: true,
      });
    }
    if (onMouseEnter) onMouseEnter(e as React.MouseEvent<HTMLButtonElement>);
  };

  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    setCoords((prev) => ({ ...prev, active: false }));
    if (onMouseLeave) onMouseLeave(e as React.MouseEvent<HTMLButtonElement>);
  };

  const baseStyles = cn(
    "relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-[4px] font-sans font-semibold tracking-wide transition-colors duration-300 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B888]/60",
    variant === "primary" &&
      "bg-[#D8B888] text-[#0A0A09] px-7 py-4 text-[15px] shadow-[0_12px_36px_rgba(216,184,136,0.22)] hover:text-[#0A0A09]",
    variant === "outline" &&
      "border border-[#D8B888]/35 bg-[#12110F]/70 text-[#F5F1E8] px-6 py-3.5 text-sm hover:border-[#D8B888] hover:text-[#0A0A09]",
    variant === "ghost" &&
      "text-[#F5F1E8] px-2 py-2 text-sm hover:text-[#D8B888]",
    className
  );

  const rippleColor =
    variant === "primary"
      ? "bg-[#EFE0C6]"
      : variant === "outline"
      ? "bg-[#D8B888]"
      : "bg-transparent";

  const content = (
    <>
      {variant !== "ghost" && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-500 ease-out",
            rippleColor
          )}
          style={{
            left: `${coords.x}%`,
            top: `${coords.y}%`,
            width: "260%",
            aspectRatio: "1 / 1",
            transform: `translate(-50%, -50%) scale(${coords.active ? 1 : 0})`,
          }}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-3">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className={baseStyles}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={baseStyles}
      {...props}
    >
      {content}
    </button>
  );
};
