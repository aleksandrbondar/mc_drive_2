export interface AnimationVariant {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
}

export interface ElementAnimationConfig {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  order: number;
  delay: number;
  duration: number;
  ease: string;
}

export type AnimationDirection = 'enter' | 'enterBack';