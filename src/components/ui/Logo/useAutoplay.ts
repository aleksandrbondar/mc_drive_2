
import { useState, useEffect } from 'react';

export function useAutoplay(videoSrc: string) {
  const [canAutoplay, setCanAutoplay] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    const testVideo = document.createElement('video');

    const checkAutoplay = async () => {
      testVideo.muted = true;
      testVideo.playsInline = true;
      testVideo.volume = 0;
      testVideo.src = videoSrc;

      try {
        await testVideo.play();
        if (isMounted) setCanAutoplay(true);
      } catch (error) {
        console.warn("Autoplay blocked or failed");
      }
    };

    checkAutoplay();
    return () => {
      isMounted = false;
      testVideo.remove();
    };
  }, [videoSrc]);

  return canAutoplay;
}