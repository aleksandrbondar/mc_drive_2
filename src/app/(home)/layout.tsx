import './home.css';
import { Footer, Header } from '@/components/layout';

export default function HomeLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}