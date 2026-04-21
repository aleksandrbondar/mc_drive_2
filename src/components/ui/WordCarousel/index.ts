import { WordCarouselItem, WordCarouselWrapper } from "./WordCarousel";

const WordCarousel = Object.assign(WordCarouselWrapper, {
  Item: WordCarouselItem,
});

export { WordCarousel };