import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Vault #14 — Container Scroll Animation (Inclinação 3D controlada pelo scroll)
 * Ativo tanto no Desktop quanto no Smartphone (Android/iOS) com GPU 60fps
 * dentro de uma moldura luminosa animada.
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

  // Visível e tátil nos dois: 3D tilt + escala + elevação ao rolar
  const rotateX = useTransform(scrollYProgress, [0, 1], isMobile ? [16, 0] : [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.92, 1] : [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], isMobile ? [28, 0] : [42, 0]);
  const titleY = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <motion.div style={{ y: titleY }} className="mb-8 sm:mb-10 text-center">
        {titleComponent}
      </motion.div>

      <div style={{ perspective: "1200px" }}>
        <motion.div
          style={{
            rotateX,
            scale,
            y,
            transformOrigin: "center top",
          }}
          className="apex-animated-frame rounded-[26px] p-[1.5px] shadow-[0_36px_90px_-24px_rgba(0,0,0,0.92)]"
        >
          <div className="relative z-10 overflow-hidden rounded-[24.5px] bg-[#161920] p-2 sm:p-3">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
