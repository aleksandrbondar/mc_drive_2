import {
  HYPERDRIVE_DESCRIPTION,
  HYPERDRIVE_IMAGE,
  HYPERDRIVE_LIST,
  HYPERDRIVE_LIST_HEADER,
  HYPERDRIVE_LIST_LINK,
  HYPERDRIVE_TITLE
} from "@/config/public/home";
import styles from './HyperDrive.module.css'
import { Section, SplitContainer } from "@/components/layout";
import { useId } from "react";
import { LinkButton, List } from "@/components/ui";
import Image from "next/image";
import DOMPurify from 'isomorphic-dompurify';
import { ExternalLink } from "lucide-react";
import { scrollReveal } from '@/utils';

export function HyperDrive() {
  const sectionAriaId = useId();
  const listAriaId = useId();
  return (
    <Section aria-labelledby={sectionAriaId}>
      <h2
        id={sectionAriaId}
        {...scrollReveal('fade-up')}
        dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(HYPERDRIVE_TITLE) }
        }
      />
      <p
        {...scrollReveal('fade-up')}
        className={styles.description}
        dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(HYPERDRIVE_DESCRIPTION) }
        }
      />

      <SplitContainer>
        <SplitContainer.ImageWrapper>
          <Image
            draggable={false}
            {...scrollReveal('fade-up')}
            src={HYPERDRIVE_IMAGE.src}
            alt={HYPERDRIVE_IMAGE.alt}
            width={HYPERDRIVE_IMAGE.width}
            height={HYPERDRIVE_IMAGE.height}
            sizes="(max-width: 1024px) 100vw, 60vw"
            priority={false}
          />
        </SplitContainer.ImageWrapper>

        <SplitContainer.ContentWrapper {...scrollReveal('fade-up')}>

          <h3
            id={listAriaId}
            dangerouslySetInnerHTML={
              { __html: DOMPurify.sanitize(HYPERDRIVE_LIST_HEADER) }
            }
          />
          <List aria-labelledby={listAriaId} role="list">
            {HYPERDRIVE_LIST.map(item => (
              <List.Item
                role="listitem"
                key={item.id}
              >
                {item.text}
              </List.Item>
            ))}
          </List>

          <LinkButton
            href={{ pathname: HYPERDRIVE_LIST_LINK.url }}
            aria-label={HYPERDRIVE_LIST_LINK.ariaLabel}
            prefetch={false}
          >
            {HYPERDRIVE_LIST_LINK.text}
            <ExternalLink aria-hidden="true" />
          </LinkButton>

        </SplitContainer.ContentWrapper>
      </SplitContainer>
    </Section>
  );
}