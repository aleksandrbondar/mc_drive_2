import { Section } from "@/components/layout";
import { FeatureCardGrid, InfoBar } from '@/components/ui';
import { COURSES_LIST, COURSES_LIST_ARIA_LABEL, COURSES_REDIRECT, COURSES_TITLE } from "@/config/public/home";
import { scrollReveal } from '@/utils';
import DOMPurify from 'isomorphic-dompurify';
import Image from 'next/image';
import { useId } from "react";
import styles from './Courses.module.css';



export function Courses() {
  const sectionAriaId = useId();
  const cardAriaId = useId();
  return (
    <Section aria-labelledby={sectionAriaId}>
      <h2
        {...scrollReveal('fade-up')}
        id={sectionAriaId}
        dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(COURSES_TITLE) }
        }
      />

      <FeatureCardGrid
        aria-label={COURSES_LIST_ARIA_LABEL} className={styles.list}>
        {COURSES_LIST.map(({ id, imageSrc, imageWidth, imageHeight, title, description }) => (
          <FeatureCardGrid.Card
            role="listitem"
            key={id}
            className={styles.item}
            {...scrollReveal('fade-up')}
            aria-labelledby={`${cardAriaId}-${id}`}>

            <FeatureCardGrid.Card.Content>
              <FeatureCardGrid.Card.Title id={`${cardAriaId}-${id}`}>{title}</FeatureCardGrid.Card.Title>
              <FeatureCardGrid.Card.Description>
                {description}
              </FeatureCardGrid.Card.Description>
            </FeatureCardGrid.Card.Content>

            <FeatureCardGrid.Card.ImageWrapper>
              <Image
                draggable={false}
                src={imageSrc}
                alt=""
                width={imageWidth}
                height={imageHeight}
              />
            </FeatureCardGrid.Card.ImageWrapper>
          </FeatureCardGrid.Card>
        ))}
      </FeatureCardGrid>

      <InfoBar {...scrollReveal('fade-up')}>
        <InfoBar.Icon name="info" aria-hidden="true" />
        <InfoBar.Title>{COURSES_REDIRECT.description}</InfoBar.Title>
        <InfoBar.Link
          href={{ pathname: COURSES_REDIRECT.link.url }}
          aria-label={COURSES_REDIRECT.link.ariaLabel}
          prefetch={false}
        >
          {COURSES_REDIRECT.link.text}
        </InfoBar.Link>
      </InfoBar>

    </Section >
  );
}