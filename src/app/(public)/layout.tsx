import { ScrollAnimationProvider } from '@/components/providers';
import './public.css';
import { Footer, Header } from '@/components/layout';

export default function PublicLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <>
      <Header />
      <ScrollAnimationProvider>
        {children}
        <section style={{ height: '100vh' }} />
      </ScrollAnimationProvider>

      <Footer />
    </>
  );
}