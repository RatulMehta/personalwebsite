import type { Transition, Variants } from "framer-motion";

/** Reveal ease — cubic-bezier(0.16, 1, 0.3, 1). */
export const easeOut = [0.16, 1, 0.3, 1] as const;
/** Springy overshoot for press / hover — cubic-bezier(0.3, 1.3, 0.5, 1). */
export const easeSpring = [0.3, 1.3, 0.5, 1] as const;

export const revealTransition: Transition = { duration: 0.5, ease: easeOut };
export const springTransition: Transition = { duration: 0.24, ease: easeSpring };

/** 16px rise + fade. Use with initial="hidden" whileInView="show". */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: revealTransition },
};

/** Parent that staggers revealVariants children by 60ms. */
export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

/** Spread onto a motion element for spring hover/press: `<motion.button {...pressProps} />`. */
export const pressProps = {
  whileHover: { scale: 1.04, transition: springTransition },
  whileTap: { scale: 0.96, transition: springTransition },
} as const;
