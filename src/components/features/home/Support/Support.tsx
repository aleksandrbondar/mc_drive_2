import { Section, SplitContainer } from '@/components/layout';
import styles from './Support.module.css';
import Image from 'next/image';
import { LinkButton } from '@/components/ui';
import { ExternalLink } from 'lucide-react';

export function Support() {
  return (
    <Section>
      <h2 className={styles.support__title}>Наша група &quot;<strong>піддєржки</strong>&quot;</h2>
      <SplitContainer>
        <SplitContainer.ImageWrapper>
          <Image draggable={false} width={2779} height={2471} src="/home-support.png" alt="Support Image" sizes="(max-width: 1024px) 100vw, 60vw" />
        </SplitContainer.ImageWrapper>

        <SplitContainer.ContentWrapper className={styles.content}>
          <h3>Маєш запитання?</h3>
          <p>
            Зв’яжись з нами зручним для тебе способом — наші клієнт-менеджери завжди на зв’язку!
          </p>
          <p>
            Переходь за посиланням нижче, щоб отримати підтримку та відповіді на всі твої запитання.
          </p>
          <LinkButton
            href={{ pathname: '/support' }}
            aria-label="Перейти на сторінку підтримки"
          >
            Контакти
            <ExternalLink aria-hidden="true" />
          </LinkButton>
        </SplitContainer.ContentWrapper>
      </SplitContainer>
    </Section>
  );
}