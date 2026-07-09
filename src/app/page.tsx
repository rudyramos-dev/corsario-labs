import { Preloader } from "@/components/Preloader";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorGlow } from "@/components/CursorGlow";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TechMarquee } from "@/components/TechMarquee";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { CtaBanner } from "@/components/CtaBanner";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WaveDivider } from "@/components/WaveDivider";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechMarquee />
        <Services />
        <WaveDivider fill="var(--color-abyss)" flip className="bg-deep" />
        <Process />
        <WaveDivider fill="var(--color-navy)" />
        <About />
        <WaveDivider fill="var(--color-deep)" flip className="bg-navy" />
        <Testimonials />
        <WaveDivider fill="var(--color-abyss)" flip className="bg-deep" />
        <CtaBanner />
        <WaveDivider fill="var(--color-deep)" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
