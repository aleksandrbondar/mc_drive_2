import { ShadowWrapper } from '../ShadowWrapper';
import styles from './SectionRedirect.module.css';

interface SectionRedirectProps {
  children?: React.ReactNode;
  dataGsapId?: string;
}
export function SectionRedirect({ children, dataGsapId }: SectionRedirectProps) {
  return (
    <ShadowWrapper variant='accent' data-gsap-id={dataGsapId} className={styles.container}>
      {children}
    </ShadowWrapper>
  );
}