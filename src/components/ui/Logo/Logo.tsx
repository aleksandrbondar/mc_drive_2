'use client';

import Image from 'next/image';
import { useAutoplay } from './useAutoplay';
import styles from './Logo.module.css';

const VIDEO_SRC = '/logo-video.webm';
const POSTER_SRC = '/logo-image.webp';

function LogoImage() {
  return (
    <Image
      src={POSTER_SRC}
      alt="Логотип Multilingual Centre Drive"
      className={styles.image}
      fill
      sizes='100px'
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
    >
      <source src={VIDEO_SRC} type="video/webm" />
    </video>
  );
}

export function Logo() {
  const canAutoplay = useAutoplay(VIDEO_SRC);
  return (
    <div className={styles.logo}>
      {canAutoplay ? <LogoVideo /> : <LogoImage />}
    </div>
  );
}