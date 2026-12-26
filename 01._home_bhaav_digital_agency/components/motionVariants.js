/**
 * Pure animation configuration helpers for Framer Motion v11.
 */

export const ACCORDION_BODY_VARIANTS = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.26, ease: [0.4, 0, 0.2, 1] }
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
  }
};

export const INDUSTRY_IMAGE_VARIANTS = {
  initial: { opacity: 0, scale: 1.04 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] }
  }
};
