import './home.css';
import { Footer, Header } from '@/components/layout';

export default function HomeLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <>
      <Header />
      <main role="main" aria-label="Основний контент сторінки">{children}</main>
      <Footer />
    </>
  );
}