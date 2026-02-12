import styles from './Courses.module.css';
import { Section } from "@/components/layout";
import { useId } from "react";
import { COURSES_LIST, COURSES_TITLE } from "@/config/home.config";
import { GridList, LinkButton, SectionRedirect } from '@/components/ui';
import { ExternalLink } from 'lucide-react';



export function Courses() {
  const ariaId = useId();
  const dataGsapId = useId();
  return (
    <Section aria-labelledby={ariaId} dataGsapId={dataGsapId}>
      <h2 data-gsap-id={dataGsapId} id={ariaId} dangerouslySetInnerHTML={{ __html: COURSES_TITLE }}></h2>
      <GridList list={COURSES_LIST} dataGsapId={dataGsapId} className={styles.list} />
      <SectionRedirect dataGsapId={dataGsapId}>
        <p className={styles.redirectDescription}>Дізнатись більше ви можете на сторінці <b>навчання</b></p>
        <LinkButton
          href={{ pathname: '/courses' }}
          aria-label="Перейти на сторінку курсів"
          prefetch={false}
        >
          Перейти
          <ExternalLink aria-hidden="true" />
        </LinkButton>
      </SectionRedirect>
    </Section >
  );
}