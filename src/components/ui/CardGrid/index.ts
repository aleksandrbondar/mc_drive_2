import { Card } from '../Card';
import { CardGridRoot } from './CardGrid';

const CardGrid = Object.assign(CardGridRoot, {
  Card: Card,
});

export { CardGrid, Card };