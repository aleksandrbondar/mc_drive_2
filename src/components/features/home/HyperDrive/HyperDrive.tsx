import {
  HYPERDRIVE_DESCRIPTION,
  HYPERDRIVE_IMAGE,
  HYPERDRIVE_LIST,
  HYPERDRIVE_LIST_HEADER,
  HYPERDRIVE_LIST_LINK,
  HYPERDRIVE_TITLE
} from "@/config/home";
import styles from './HyperDrive.module.css'
import { Section } from "@/components/layout";
import { useId } from "react";
import { LinkButton, List, ShadowWrapper } from "@/components/ui";
import Image from "next/image";
import DOMPurify from 'isomorphic-dompurify';
import { ExternalLink } from "lucide-react";

export function HyperDrive() {
  const ariaId = useId();
  const dataGsapId = useId();
  const listAriaId = useId();
  return (
    <Section aria-labelledby={ariaId} dataGsapId={dataGsapId}>
      <h2
        id={ariaId}
        data-gsap-id={dataGsapId}
        dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(HYPERDRIVE_TITLE) }
        }
      />
      <p
        data-gsap-id={dataGsapId}
        className={styles.description}
        dangerouslySetInnerHTML={
          { __html: DOMPurify.sanitize(HYPERDRIVE_DESCRIPTION) }
        }
      />

      <div className={styles.container}>
        <ShadowWrapper
          variant="imageWrapper"
          className={styles.imageWrapper}
          style={{ aspectRatio: `${HYPERDRIVE_IMAGE.width} / ${HYPERDRIVE_IMAGE.height}` }}
        >
          <Image
            draggable={false}
            data-gsap-id={dataGsapId}
            className={styles.image}
            src={HYPERDRIVE_IMAGE.src}
            alt={HYPERDRIVE_IMAGE.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            priority={false}
          />
        </ShadowWrapper>

        <ShadowWrapper className={styles.content} data-gsap-id={dataGsapId}>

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

        </ShadowWrapper>
      </div>
    </Section>
  );
}