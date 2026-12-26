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
      rafId = requestAnimationFrame(() => {
        setIsMobile(window.innerWidth <= 768);
      });
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 0.45], isMobile ? [8, 0] : [16, 0]);
  const scale = useTransform(
    scrollYProgress,
    [0, 0.45],
    isMobile ? [0.95, 1] : [1.03, 1]
  );
  const translate = useTransform(scrollYProgress, [0, 0.45], isMobile ? [0, -18] : [0, -48]);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center py-6 md:py-12"
    >
      <div
        className="relative w-full"
        style={{ perspective: isMobile ? "none" : "1100px" }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale} isMobile={isMobile}>
          {children}
        </Card>
      </div>
    </div>
  );
};

const Header: React.FC<{
  translate: MotionValue<number>;
  titleComponent: React.ReactNode;
}> = ({ translate, titleComponent }) => {
  return (
    <motion.div
      style={{ translateY: translate }}
      className="mx-auto max-w-4xl text-center"
    >
      {titleComponent}
    </motion.div>
  );
};

const Card: React.FC<{
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  isMobile: boolean;
  children: React.ReactNode;
}> = ({ rotate, scale, isMobile, children }) => {
  return (
    <motion.div
      style={{
        rotateX: isMobile ? 0 : rotate,
        scale,
      }}
      className="mx-auto mt-8 w-full max-w-5xl rounded-2xl border border-[#D8B888]/22 bg-[#11100E] p-2 sm:p-3 shadow-[0_28px_80px_rgba(0,0,0,0.72)] will-change-transform"
    >
      <div className="h-full w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#0A0A09]">
        {children}
      </div>
    </motion.div>
  );
};
