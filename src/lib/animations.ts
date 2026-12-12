import type { Variants } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

// Shared Framer Motion variants. `custom` is an optional delay in seconds.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({ opacity: 1, transition: { duration: 0.8, delay } }),
};
