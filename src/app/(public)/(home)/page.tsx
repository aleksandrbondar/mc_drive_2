import { Courses, Hero, HyperDrive, Race4Fun, Support } from "@/components/features/home";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MC-Drive | Мультимовна школа вивчення мов",
  description: "Мультимовна школа вивчення мов.",
  keywords: ["English", "Polish", "German"],
  authors: [{ name: "Aleks" }],
  robots: {
    index: true,
    follow: true,
  }
};

export default function Home() {
  return (
    <>
      <Hero />
      <Courses />
      <HyperDrive />
      <Race4Fun />
      <Support />
    </>
  );
}