"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * #14 ContainerScroll — Inclinação 3D suave controlada pelo scroll no desktop, leve no mobile
 */
export function ContainerScroll({
  titleComponent,
  children,
}: {
  titleComponent: React.ReactNode;
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.98, 1] : [0.94, 1]);
  const y = useTransform(scrollYProgress, [0, 1], isMobile ? [0, 0] : [24, 0]);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="mb-8 sm:mb-10 text-center">{titleComponent}</div>
      <div style={{ perspective: "1200px" }}>
        <motion.div
          style={{
            rotateX: rotate,
            scale,
            y,
            transformOrigin: "center top",
          }}
          className="rounded-[24px] border border-white/[0.12] bg-[#101216] p-2 sm:p-3 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.12)]"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
