import styles from './Hero.module.css';
import { Section } from '@/components/layout';
import { HeroBrandText, HeroAction, LinkButton, DecorativeCurcle } from '@/components/ui';
import { BRAND_TEXT, H1_TEXT, HERO_LINK, HERO_ACTION } from '@/config/home';
import Image from 'next/image';
import { useId } from 'react';



export function Hero() {
  const id = useId();
  const gsapId = useId();
  return (
    <Section gsapId={gsapId} ariaLabelBy={id}>
      <div className={styles.heroWrapper}>
        <div className={styles.hero}>

          <div className={styles.contentWrapper}>
            <h1 id={id} data-gsap={gsapId} className={styles.header}>
              {H1_TEXT}
              <DecorativeCurcle />
            </h1>

            <HeroAction dataGsap={gsapId} className={styles.heroAction} {...HERO_ACTION} />

            <LinkButton
              href={{ pathname: HERO_LINK.url }}
              ariaLabel={HERO_LINK.ariaLabel}
              dataGsap={gsapId}
            >
              {HERO_LINK.text}
            </LinkButton>
          </div>

          <div className={styles.imageWrapper}>
            <Image
              data-gsap={gsapId}
              style={{
                objectFit: 'cover',
                objectPosition: 'bottom',
              }}
              src="/home_hero.jpeg"
              fill
              alt="Студенти Multilingual Center Drive вивчають іноземні мови в інтерактивному класі"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
            <div data-gsap={gsapId} >
              <HeroBrandText {...BRAND_TEXT} />
            </div>
          </div>

        </div>
      </div>
    </Section>
  );
}