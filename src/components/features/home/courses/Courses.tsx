import styles from './Courses.module.css';
import { Section } from "@/components/layout";
import { useId } from "react";
import { COURSES_LIST_ARIA_LABEL, COURSES_LIST, COURSES_REDIRECT, COURSES_TITLE } from "@/config/home/";
import { LinkButton, CardGrid, SectionRedirect } from '@/components/ui';
import { ExternalLink } from 'lucide-react';
import DOMPurify from 'isomorphic-dompurify';
import Image from 'next/image';



export function Courses() {
  const ariaId = useId();
  const dataGsapId = useId();
  const cardAriaId = useId();
  return (
    <Section aria-labelledby={ariaId} dataGsapId={dataGsapId}>
      <h2
        data-gsap-id={dataGsapId}
        id={ariaId}
        dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(COURSES_TITLE) }
        }
      />

      <CardGrid
        aria-label={COURSES_LIST_ARIA_LABEL} className={styles.list}>
        {COURSES_LIST.map(({ id, imageSrc, imageWidth, imageHeight, title, description }) => (
          <CardGrid.Card
            role="listitem"
            key={id}
            className={styles.item}
            data-gsap-id={dataGsapId}
            aria-labelledby={`${cardAriaId}-${id}`}>

            <CardGrid.Card.Content>
              <CardGrid.Card.Title id={`${cardAriaId}-${id}`}>{title}</CardGrid.Card.Title>
              <CardGrid.Card.Description>
                {description}
              </CardGrid.Card.Description>
            </CardGrid.Card.Content>

            <CardGrid.Card.ImageWrapper>
              <Image
                draggable={false}
                src={imageSrc}
                alt=""
                width={imageWidth}
                height={imageHeight}
              />
            </CardGrid.Card.ImageWrapper>
          </CardGrid.Card>
        ))}
      </CardGrid>

      <SectionRedirect dataGsapId={dataGsapId}>
        <p dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(COURSES_REDIRECT.description) }
        }
        />
        <LinkButton
          href={{ pathname: COURSES_REDIRECT.link.url }}
          aria-label={COURSES_REDIRECT.link.ariaLabel}
          prefetch={false}
        >
          {COURSES_REDIRECT.link.text}
          <ExternalLink aria-hidden="true" />
        </LinkButton>
      </SectionRedirect>

    </Section >
  );
}