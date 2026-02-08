import { Section } from '@/components/layout';
import styles from './Hero.module.css';
import { HeroBrandText, HeroAction, LinkButton } from '@/components/ui';
import Image from 'next/image';
import { useId } from 'react';

export function Hero() {
  const id = useId();
  const dataGsap = 'hero';
  return (
    <Section dataGsap={dataGsap} ariaLabelBy={id}>
      <div className={styles.heroWrapper}>
        <div className={styles.hero}>

          <div className={styles.contentWrapper}>

            <h1 id={id} data-gsap={dataGsap} className={styles.header}>
              Центр для вивчення англійської, німецької та польської, який допомагає вам
              стати експертом у спілкуванні. З нами ви зможете вільно спілкуватися, розуміти
              та використовувати мову у повсякденному житті.
            </h1>

            <div data-gsap={dataGsap} style={{ order: '-1' }}>
              <HeroAction className={styles.heroAction} />
            </div>

            <div data-gsap={dataGsap}>
              <LinkButton
                href={{ pathname: '/courses' }}
                ariaLabel="Переглянути доступні курси іноземних мов"
              >
                Йди на обгін
              </LinkButton>
            </div>
          </div>

          <div className={styles.imageWrapper}>
            <Image
              data-gsap={dataGsap}
              style={{ objectFit: 'cover', objectPosition: 'bottom' }}
              src="/home_hero.jpeg"
              fill
              alt="Студенти Multilingual Center Drive вивчають іноземні мови в інтерактивному класі"
              sizes="(max-width: 1024px) 100vw, 60vw"
              priority
            />
            <div data-gsap={dataGsap}>
              <HeroBrandText />
            </div>
          </div>

        </div>
      </div>
    </Section>
  );
}