import styles from './Hero.module.css';
import { Section } from '@/components/layout';
import { HeroBrandName, LinkButton, HeroTitle, Space, WordCarousel } from '@/components/ui';
import { H1_TEXT, HERO_LINK, HERO_ACTION, HERO_IMAGE, BRAND_NAME } from '@/config/public/home';
import { SCROLL_ANIMATION_DEFAULTS } from '@/config/scrollAnimation';
import { scrollReveal } from '@/utils';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useId } from 'react';

export function Hero() {
  const sectionAriaId = useId();
  const actionHeaderLabel = `${HERO_ACTION.prefixText} ${HERO_ACTION.words.join(', ')} ${HERO_ACTION.suffixText}`;
  return (
    <Section className={styles.section} aria-labelledby={sectionAriaId}>
      <div className={styles.hero}>

        <div className={styles.content}>
          <HeroBrandName
            {...scrollReveal('fade-left', { delay: SCROLL_ANIMATION_DEFAULTS.stagger * 5 })}
          >
            {BRAND_NAME.primary}
            <HeroBrandName.Accent>{BRAND_NAME.accent}</HeroBrandName.Accent>
          </HeroBrandName>

          <HeroTitle
            {...scrollReveal('fade-up')}
            role='text'
            aria-label={actionHeaderLabel}
            className={styles.action}
          >
            <span aria-hidden>{HERO_ACTION.prefixText}</span>
            <Space />
            <WordCarousel aria-hidden arrayLength={HERO_ACTION.words.length}>
              {[...HERO_ACTION.words, HERO_ACTION.words[0]].map((word, index) => (
                <WordCarousel.Item key={`${word}-${index}`}>
                  {word}
                </WordCarousel.Item>
              ))}
            </WordCarousel>
            <Space />
            <span aria-hidden>{HERO_ACTION.suffixText}</span>
          </HeroTitle>

          <h1
            className={styles.header}
            id={sectionAriaId}
            {...scrollReveal('fade-up')}
          >
            {H1_TEXT}
          </h1>

          <div
            {...scrollReveal('fade-up')}
          >
            <LinkButton
              href={{ pathname: HERO_LINK.url }}
              aria-label={HERO_LINK.ariaLabel}
            >
              {HERO_LINK.text}
              <ExternalLink aria-hidden="true" />
            </LinkButton>
          </div>
        </div>

        <Image
          {...scrollReveal('fade-up')}
          className={styles.image}
          src={HERO_IMAGE.src}
          width={HERO_IMAGE.width}
          height={HERO_IMAGE.height}
          alt={HERO_IMAGE.alt}
          sizes="(max-width: 1024px) 100vw, 60vw"
          draggable={false}
          priority
        />

      </div>
    </Section>
  );
}