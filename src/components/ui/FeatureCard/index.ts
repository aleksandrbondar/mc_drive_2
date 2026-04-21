import { FeatureCardRoot, FeatureCardTitle, FeatureCardImageWrapper, FeatureCardDescription, FeatureCardContent } from './FeatureCard';

const FeatureCard = Object.assign(FeatureCardRoot, {
  Card: FeatureCardRoot,
  ImageWrapper: FeatureCardImageWrapper,
  Content: FeatureCardContent,
  Title: FeatureCardTitle,
  Description: FeatureCardDescription,
});

export { FeatureCard, FeatureCardTitle, FeatureCardImageWrapper, FeatureCardDescription, FeatureCardContent };