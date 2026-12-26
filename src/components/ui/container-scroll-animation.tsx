import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, type MotionValue } from "framer-motion";

interface ContainerScrollProps {
  titleComponent: React.ReactNode;
  children: React.ReactNode;
}

export const ContainerScroll: React.FC<ContainerScrollProps> = ({
  titleComponent,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    let rafId = 0;
    const handleResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setIsMobile(window.innerWidth <= 768));
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 0.48], isMobile ? [10, 0] : [20, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.48],
    isMobile ? [0.94, 1] : [1.04, 1]
  );
  const translate = useTransform(scrollYProgress, [0, 0.48], isMobile ? [0, -16] : [0, -48]);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center py-4 md:py-10"
    >
      <div className="relative w-full" style={{ perspective: "1100px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

const Header: React.FC<{
  translate: MotionValue<number>;
  titleComponent: React.ReactNode;
}> = ({ translate, titleComponent }) => (
  <motion.div style={{ translateY: translate }} className="mx-auto max-w-4xl text-center">
    {titleComponent}
  </motion.div>
);

const Card: React.FC<{
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  children: React.ReactNode;
}> = ({ rotate, scale, children }) => (
  <motion.div
    style={{ rotateX: rotate, scale }}
    className="mx-auto mt-8 w-full max-w-5xl rounded-3xl border border-white/15 bg-gradient-to-b from-[#1E293B]/90 via-[#121B2E]/95 to-[#0B1120] p-2.5 sm:p-3.5 shadow-[0_30px_90px_rgba(0,0,0,0.6),0_0_50px_rgba(255,90,31,0.12)] will-change-transform"
  >
    <div className="h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120]">
      {children}
    </div>
  </motion.div>
);
