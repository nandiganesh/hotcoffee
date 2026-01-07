export const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

export const fadeInDelayed = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0.15) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.05,
    },
  },
};

export const fadeInScale = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 0.12, 0.18, 1] } },
};

export const slideInX = (direction = 1) => ({
  hidden: { opacity: 0, x: 32 * direction },
  visible: { opacity: 1, x: 0, transition: { duration: 0.75, ease: [0.22, 0.12, 0.18, 1] } },
});

export const hoverLift = {
  rest: { y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 22 } },
  hover: { y: -6, scale: 1.02, transition: { type: 'spring', stiffness: 260, damping: 22 } },
};
