"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

/** Fades + slides children into view once when scrolled to. */
export function Reveal({ as = "div", children, delay = 0, y = 40, x = 0, scale = 1, className, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Gentle infinite float, used for emoji badges. */
export function Float({ children, className, delay = 0, distance = 12, duration = 4 }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1, y: [0, -distance, 0] }}
      transition={{
        opacity: { duration: 0.6, delay },
        scale: { duration: 0.6, delay, type: "spring" },
        y: { duration, delay, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {children}
    </motion.span>
  );
}

export { motion, ease };
