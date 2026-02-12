import { Courses, Hero } from "@/components/features/home";

export default function Home() {
  return (
    <>
      <Hero />
      <Courses />
      <div style={{ height: '100vh' }} />
    </>
  );
}