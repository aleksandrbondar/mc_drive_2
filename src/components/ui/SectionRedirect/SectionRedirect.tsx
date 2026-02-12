import styles from './SectionRedirect.module.css';

interface SectionRedirectProps {
  children?: React.ReactNode;
  dataGsapId?: string;
}
export function SectionRedirect({ children, dataGsapId }: SectionRedirectProps) {
  return (
    <div data-gsap-id={dataGsapId} className={styles.container}>
      {children}
    </div>
  );
}