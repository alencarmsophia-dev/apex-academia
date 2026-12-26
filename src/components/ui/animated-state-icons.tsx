import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

/* =====================================================================
   [19] NATIVE ANIMATED STATE ICONS from Surubin Effects Vault v1.3
   ===================================================================== */

interface StateIconProps {
  size?: number;
  color?: string;
  className?: string;
  duration?: number;
}

function useAutoToggle(interval: number) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = setInterval(() => setOn((v) => !v), interval);
    return () => clearInterval(id);
  }, [interval]);
  return on;
}

/* 1. LOADING -> SUCCESS MORPH */
export const SuccessStateIcon: React.FC<StateIconProps> = ({
  size = 24,
  color = "#FF8A3D",
  className,
  duration = 2600,
}) => {
  const done = useAutoToggle(duration);
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("shrink-0", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <motion.circle
        cx="20"
        cy="20"
        r="15"
        stroke={color}
        strokeWidth={2.4}
        strokeDasharray="95"
        animate={done ? { strokeDashoffset: 0, opacity: 1 } : { strokeDashoffset: 32, opacity: 0.45 }}
        transition={{ duration: 0.45 }}
      />
      {!done && (
        <motion.circle
          cx="20"
          cy="20"
          r="15"
          stroke={color}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeDasharray="24 72"
          animate={{ rotate: 360 }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "20px 20px" }}
        />
      )}
      <motion.path
        d="M12.5 20.5l5.2 5.2L28 14.5"
        stroke={color}
        strokeWidth={2.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="28"
        animate={done ? { strokeDashoffset: 0, opacity: 1 } : { strokeDashoffset: 28, opacity: 0 }}
        transition={{ duration: 0.35, delay: done ? 0.15 : 0 }}
      />
    </svg>
  );
};

/* 2. KINETIC PULSE HEARTBEAT ICON */
export const PulseHeartIcon: React.FC<StateIconProps> = ({
  size = 24,
  color = "#38BDF8",
  className,
  duration = 2000,
}) => {
  const beat = useAutoToggle(duration);
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("shrink-0", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <motion.path
        d="M6 21h7l3.5-9 5 18 4-11 2.5 2h6"
        stroke={color}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="64"
        animate={
          beat
            ? { strokeDashoffset: [48, 0], opacity: [0.55, 1] }
            : { strokeDashoffset: 0, opacity: 0.85 }
        }
        transition={{ duration: 0.75, ease: "easeInOut" }}
      />
    </svg>
  );
};

/* 3. KINETIC FLAME / ENERGY ICON */
export const KineticFlameIcon: React.FC<StateIconProps> = ({
  size = 24,
  color = "#FF5A1F",
  className,
  duration = 1900,
}) => {
  const ignite = useAutoToggle(duration);
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("shrink-0", className)}
      style={{ width: size, height: size }}
      animate={{ scale: ignite ? 1.12 : 0.96, y: ignite ? -1.5 : 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      aria-hidden="true"
    >
      <motion.path
        d="M21 5c2.2 5.2 9 8.8 9 17.2A10 10 0 1 1 10 22.2c0-4 2.1-7.4 4.4-9.8.4 3.4 2.4 5 4.2 5C18.6 13.4 19 8.5 21 5Z"
        stroke={color}
        strokeWidth={2.4}
        fill={ignite ? "rgba(255,90,31,0.22)" : "rgba(255,90,31,0.06)"}
        strokeLinejoin="round"
      />
      <motion.path
        d="M20 20c1.4 2.2 3.5 3.6 3.5 6.4a3.5 3.5 0 1 1-7 0c0-1.6.9-3.1 2-4.2"
        stroke="#FFB020"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </motion.svg>
  );
};

/* 4. ANIMATED BELL / LIVE ALERT ICON */
export const BellSparkIcon: React.FC<StateIconProps> = ({
  size = 22,
  color = "#FBBF24",
  className,
  duration = 2800,
}) => {
  const ring = useAutoToggle(duration);
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn("shrink-0", className)}
      style={{ width: size, height: size, transformOrigin: "20px 8px" }}
      animate={ring ? { rotate: [0, 14, -12, 8, -4, 0] } : { rotate: 0 }}
      transition={{ duration: 0.7 }}
      aria-hidden="true"
    >
      <path
        d="M12 25.5V18a8 8 0 1 1 16 0v7.5l3 3.5H9l3-3.5Z"
        stroke={color}
        strokeWidth={2.3}
        strokeLinejoin="round"
      />
      <path
        d="M17 31.5a3 3 0 0 0 6 0"
        stroke={color}
        strokeWidth={2.3}
        strokeLinecap="round"
      />
    </motion.svg>
  );
};

/* 5. INTERACTIVE SEND ARROW ICON */
export const SendStateIcon: React.FC<{ active?: boolean; size?: number; color?: string }> = ({
  active = false,
  size = 20,
  color = "currentColor",
}) => (
  <motion.svg
    viewBox="0 0 24 24"
    fill="none"
    style={{ width: size, height: size }}
    animate={active ? { x: [0, 4, 0], y: [0, -3, 0] } : { x: 0, y: 0 }}
    transition={{ duration: 0.45, ease: "easeOut" }}
    aria-hidden="true"
  >
    <path
      d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7Z"
      stroke={color}
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </motion.svg>
);
