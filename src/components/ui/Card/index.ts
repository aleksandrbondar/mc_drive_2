import { CardRoot, CardTitle, CardImageWrapper, CardDescription, CardContent } from './Card';

const Card = Object.assign(CardRoot, {
  Card: CardRoot,
  ImageWrapper: CardImageWrapper,
  Content: CardContent,
  Title: CardTitle,
  Description: CardDescription,
});

export { Card, CardTitle, CardImageWrapper, CardDescription, CardContent };