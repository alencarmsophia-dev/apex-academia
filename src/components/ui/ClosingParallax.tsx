import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { APEX_CONTACT } from "../../data/apexData";
import { LinkButton } from "./Button";
import { VerticalCutReveal } from "./VerticalCutReveal";

interface ClosingParallaxProps {
  whatsappUrl: string;
}

/**
 * Seção Final Parallax Multicamada (Desktop + Android 60fps):
 * Foto full-bleed de fundo deslizando em profundidade real durante o scroll,
 * feixe atmosférico intermediário e bloco de chamada flutuante em primeiro plano.
 */
export function ClosingParallax({ whatsappUrl }: ClosingParallaxProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // 3 camadas em velocidades distintas para parallax imediatamente perceptível
  const bgY = useTransform(scrollYProgress, [0, 1], ["-16%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.16, 1.03]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);
  const cardY = useTransform(scrollYProgress, [0, 1], [28, -22]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[540px] sm:min-h-[600px] items-center overflow-hidden border-t border-[#282E3A] bg-[#0B0D11] py-20 lg:py-28"
    >
      {/* Camada 1: Fotografia dramática em parallax real */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute -inset-y-24 inset-x-0 will-change-transform"
      >
        <picture>
          <source srcSet="/assets/img/parallax-closing.webp" type="image/webp" />
          <img
            src="/assets/img/parallax-closing.jpg"
            alt="Plataformas olímpicas sob holofotes dourados na Apex Academia"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </picture>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,17,21,0.82) 0%, rgba(15,17,21,0.58) 50%, rgba(11,13,17,0.92) 100%)",
          }}
        />
      </motion.div>

      {/* Camada 2: Brilho cobalto/ouro em profundidade intermediária */}
      <motion.div
        aria-hidden="true"
        style={{ y: glowY }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(216,183,104,0.38) 0%, rgba(53,89,146,0.28) 50%, transparent 75%)",
          }}
        />
      </motion.div>

      {/* Camada 3: Conteúdo em primeiro plano */}
      <motion.div
        style={{ y: cardY }}
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 will-change-transform"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-[#7D6633]/80 bg-[#0F1115]/80 px-4 py-1.5 backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-[#D8B768]" />
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8B768]">
            {APEX_CONTACT.addressLine1} · Nova Imperatriz
          </span>
        </div>

        <h2 className="mt-5 font-display text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.01em] text-[#F1F3F6]">
          <VerticalCutReveal className="justify-center">
            Seu próximo nível começa hoje
          </VerticalCutReveal>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#D0D5DE]">
          Venha treinar uma sessão gratuita, sentir os equipamentos na prática e conversar com a
          nossa equipe sem compromisso.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          >
            <span>Agendar aula experimental</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </LinkButton>

          <LinkButton
            href="#planos"
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            <span>Rever planos</span>
          </LinkButton>
        </div>
      </motion.div>
    </section>
  );
}
