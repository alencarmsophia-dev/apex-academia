import React from "react";
import { cn } from "../../lib/utils";

/* =====================================================================
   [07] NATIVE AURORA BACKGROUND (Vivid Midnight + Solar Ember + Cobalt)
   from Surubin Effects Vault v1.3
   ===================================================================== */

interface AuroraBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const AuroraBackground: React.FC<AuroraBackgroundProps> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={cn("relative overflow-hidden bg-[#0B1120]", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="animate-aurora absolute -inset-[15%] opacity-55 will-change-transform blur-[72px]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 48% 42% at 18% 22%, rgba(255, 90, 31, 0.34), transparent 68%), radial-gradient(ellipse 52% 46% at 82% 28%, rgba(14, 165, 233, 0.30), transparent 68%), radial-gradient(ellipse 46% 40% at 50% 85%, rgba(245, 158, 11, 0.22), transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, transparent 35%, rgba(11,17,32,0.88) 100%)",
          }}
        />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};
