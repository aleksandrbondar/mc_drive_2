export const SCROLL_ANIMATION_DEFAULTS = {
  duration: 0.6,
  stagger: 0.3,
  ease: 'power1.out',
  start: 'top 80%',
  interval: 0.33,
} as const;

export const ANIMATION_VARIANTS = {
  'fade-up': {
    from: { y: 80 },
    to: { y: 0 },
  },
  'fade-down': {
    from: { y: -80 },
    to: { y: 0 },
  },
  'fade-left': {
    from: { x: -80 },
    to: { x: 0 },
  },
  'fade-right': {
    from: { x: 80 },
    to: { x: 0 },
  },
  'fade-in': {
    from: { autoAlpha: 0 },
    to: { autoAlpha: 1 },
  },
  'fade-out': {
    from: { autoAlpha: 1 },
    to: { autoAlpha: 0 },
  },
  'scale-up': {
    from: { scale: 0.8 },
    to: { scale: 1 },
  },
  'scale-down': {
    from: { scale: 1.2 },
    to: { scale: 1 },
  },
  'rotate-cw': {
    from: { rotation: -15 },
    to: { rotation: 0 },
  },
  'rotate-ccw': {
    from: { rotation: 15 },
    to: { rotation: 0 },
  },
  'blur-in': {
    from: { filter: 'blur(8px)' },
    to: { filter: 'blur(0px)' },
  },
} as const;