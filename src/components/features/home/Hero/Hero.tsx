import styles from './Hero.module.css';
import { Section } from '@/components/layout';
import { HeroBrandText, LinkButton, HeroTitle, AnimatedWords, Space } from '@/components/ui';
import { H1_TEXT, HERO_LINK, HERO_ACTION, HERO_IMAGE, BRAND_TEXT } from '@/config/home';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useId } from 'react';

export function Hero() {
  const ariaId = useId();
  const dataGsapId = useId();
  const actionHeaderLabel = `${HERO_ACTION.prefixText} ${HERO_ACTION.words.join(', ')} ${HERO_ACTION.suffixText}`;
  return (
    <Section dataGsapId={dataGsapId} className={styles.section} aria-labelledby={ariaId}>
      <div className={styles.hero}>

        <div className={styles.content}>
          <h1
            className={styles.header}
            style={{ order: 3 }}
            id={ariaId}
            data-gsap-id={dataGsapId}
          >
            {H1_TEXT}
          </h1>

          <HeroBrandText
            style={{ order: 1 }}
            data-gsap-id={dataGsapId}
          >
            {BRAND_TEXT.primary}
            <Space />
            <span>{BRAND_TEXT.accent}</span>
          </HeroBrandText>

          <HeroTitle
            style={{ order: 2 }}
            data-gsap-id={dataGsapId}
            role='text'
            aria-label={actionHeaderLabel}
            className={styles.action}
          >
            <span aria-hidden>{HERO_ACTION.prefixText}</span>
            <Space />
            <AnimatedWords aria-hidden arrayLength={HERO_ACTION.words.length}>
              {[...HERO_ACTION.words, HERO_ACTION.words[0]].map((word, index) => (
                <span key={`${word}-${index}`}>
                  {word}
                </span>
              ))}
            </AnimatedWords>
            <Space />
            <span aria-hidden>{HERO_ACTION.suffixText}</span>
          </HeroTitle>

          <div
            style={{ order: 4 }}
            data-gsap-id={dataGsapId}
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
          data-gsap-id={dataGsapId}
          className={styles.image}
          src={HERO_IMAGE.src}
          width={HERO_IMAGE.width}
          height={HERO_IMAGE.height}
          alt={HERO_IMAGE.alt}
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority
        />

      </div>
    </Section>
  );
}