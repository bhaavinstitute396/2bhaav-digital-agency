/**
 * Pure animation configuration and slot calculation helpers separated from
 * presentation components for Framer Motion v11.
 */

export function getLayeredCardState(slotOffset, isCompactViewport, reduceMotion) {
  const spreadX = isCompactViewport ? 14 : 28;
  const spreadY = isCompactViewport ? 9 : 16;

  if (reduceMotion) {
    return {
      x: 0,
      y: slotOffset === 0 ? 0 : 8,
      scale: slotOffset === 0 ? 1 : 0.96,
      rotate: 0,
      opacity: slotOffset === 0 ? 1 : 0,
      zIndex: slotOffset === 0 ? 30 : 1
    };
  }

  switch (slotOffset) {
    case 0:
      return {
        x: 0,
        y: 0,
        scale: 1,
        rotate: 0,
        opacity: 1,
        zIndex: 35
      };
    case 1:
      return {
        x: spreadX,
        y: spreadY,
        scale: 0.94,
        rotate: 3,
        opacity: 0.95,
        zIndex: 28
      };
    case 2:
      return {
        x: spreadX * 1.9,
        y: spreadY * 1.85,
        scale: 0.88,
        rotate: 5.5,
        opacity: 0.86,
        zIndex: 22
      };
    case 3:
      return {
        x: -spreadX * 0.95,
        y: spreadY * 1.65,
        scale: 0.83,
        rotate: -4,
        opacity: 0.78,
        zIndex: 16
      };
    case 4:
      return {
        x: -spreadX * 1.65,
        y: spreadY * 0.65,
        scale: 0.79,
        rotate: -6.5,
        opacity: 0.66,
        zIndex: 10
      };
    default:
      // Outgoing / back-left card transitioning behind the front deck
      return {
        x: -spreadX * 0.8,
        y: -spreadY * 0.85,
        scale: 0.87,
        rotate: -3,
        opacity: 0.74,
        zIndex: 14
      };
  }
}

export const CARD_SPRING_TRANSITION = {
  type: 'spring',
  stiffness: 170,
  damping: 23,
  mass: 0.95
};

export function getFloatingLoopAnimation(index, reduceMotion) {
  if (reduceMotion) {
    return { y: 0 };
  }
  return {
    y: [0, -6, 0, 5, 0]
  };
}

export function getFloatingLoopTransition(index) {
  return {
    duration: 4.2 + (index % 3) * 0.55,
    repeat: Infinity,
    ease: 'easeInOut'
  };
}

export const DYNAMIC_CONTENT_VARIANTS = {
  initial: { opacity: 0, y: 14 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] }
  }
};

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
