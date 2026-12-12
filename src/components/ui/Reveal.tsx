"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

// Wrap any content to fade it up when it scrolls into view.
export default function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}

// Heading lines that slide up from behind a mask, one after another.
export function LineReveal({
  lines,
  className = "",
  delay = 0,
  animateOnLoad = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  delay?: number;
  animateOnLoad?: boolean;
}) {
  const trigger = animateOnLoad
    ? { initial: "hidden", animate: "visible" }
    : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.5 } };

  return (
    <motion.span className={`block ${className}`} {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: "110%" },
              visible: { y: "0%", transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: delay + i * 0.1 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
