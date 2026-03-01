'use client';

import Image from 'next/image';
import { useAutoplay } from './useAutoplay';
import styles from './Logo.module.css';
import { POSTER_SRC, SITE_NAME, VIDEO_SRC } from '@/config/home';
import { ShadowWrapper } from '../ShadowWrapper';

function LogoImage() {
  return (
    <Image
      src={POSTER_SRC}
      alt={`Логотип ${SITE_NAME}`}
      className={styles.image}
      fill
      sizes="100px"
      priority
    />
  );
}

function LogoVideo() {
  return (
    <video
      className={styles.video}
      poster={POSTER_SRC}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={`Анімований логотип ${SITE_NAME}`}
    >
      <source src={VIDEO_SRC} type="video/webm" />
    </video>
  );
}

export function Logo() {
  const canAutoplay = useAutoplay(VIDEO_SRC);
  return (
    <ShadowWrapper variant='accent' className={styles.logo}>
      {canAutoplay ? <LogoVideo /> : <LogoImage />}
    </ShadowWrapper>
  );
}