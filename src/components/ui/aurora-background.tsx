import React from "react";
import { cn } from "../../lib/utils";

interface AuroraBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  intensity?: "subtle" | "medium";
}

export const AuroraBackground: React.FC<AuroraBackgroundProps> = ({
  className,
  children,
  intensity = "subtle",
  ...props
}) => {
  const opacityClass = intensity === "medium" ? "opacity-35" : "opacity-20";

  return (
    <div
      className={cn("relative overflow-hidden bg-[#0A0A09]", className)}
      {...props}
    >
      {/* Warm Obsidian + Champagne Atmospheric Aurora Layer (GPU-friendly) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={cn(
            "animate-aurora absolute -inset-[12px] will-change-transform blur-[64px]",
            opacityClass
          )}
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 45% at 22% 20%, rgba(216,184,136,0.38), transparent 65%), radial-gradient(ellipse 55% 45% at 80% 75%, rgba(184,147,94,0.28), transparent 65%)",
            backgroundSize: "180% 180%, 160% 160%",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, transparent 25%, #0A0A09 82%)",
          }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};
