/**
 * Shared Framer Motion presets for the portfolio.
 * Keeps motion cohesive, natural, and respectful of prefers-reduced-motion
 * (enforced globally via <MotionConfig reducedMotion="user"> in src/main.jsx).
 */

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

export const SPRING_JELLY = {
  type: "spring",
  stiffness: 380,
  damping: 24,
  mass: 0.8,
}

export const VIEWPORT = {
  once: true,
  amount: 0.15,
}

export const headingReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
}

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_EDITORIAL },
  },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
}

export const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: EASE_EDITORIAL },
  },
}

export const pillItem = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: SPRING_JELLY,
  },
}
