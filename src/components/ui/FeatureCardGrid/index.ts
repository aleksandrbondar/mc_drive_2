import { FeatureCard } from '../FeatureCard';
import { FeatureCardGridRoot } from './FeatureCardGrid';

const FeatureCardGrid = Object.assign(FeatureCardGridRoot, {
  Card: FeatureCard,
});

export { FeatureCardGrid, FeatureCard };