import styles from './Hero.module.css';
import { Section } from '@/components/layout';
import { HeroBrandText, LinkButton, HeroTitle, AnimatedWords } from '@/components/ui';
import { H1_TEXT, HERO_LINK, HERO_ACTION, HERO_IMAGE } from '@/config/home.config';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useId } from 'react';



export function Hero() {
  const ariaId = useId();
  const dataGsapId = useId();
  const actionAriaLabel = `${HERO_ACTION.prefixText} ${HERO_ACTION.words.join(', ')} ${HERO_ACTION.suffixText}`;
  return (
    <Section dataGsapId={dataGsapId} aria-labelledby={ariaId}>
      <div className={styles.container}>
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
            />

            <HeroTitle
              style={{ order: 2 }}
              data-gsap-id={dataGsapId}
              role='text'
              aria-label={actionAriaLabel}
              className={styles.action}
            >
              <span aria-hidden>{HERO_ACTION.prefixText}</span>
              {`\u00A0`}
              <AnimatedWords aria-hidden wordsArray={HERO_ACTION.words} />
              {`\u00A0`}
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
      </div>
    </Section>
  );
}