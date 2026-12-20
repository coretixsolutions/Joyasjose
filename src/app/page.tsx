import CursorSpotlight from "@/components/ui/CursorSpotlight";
import Preloader from "@/components/ui/Preloader";
import ScrollProgress from "@/components/ui/ScrollProgress";
import About from "@/components/site/About";
import Contact from "@/components/site/Contact";
import Experience from "@/components/site/Experience";
import Faq from "@/components/site/Faq";
import Footer from "@/components/site/Footer";
import Hero from "@/components/site/Hero";
import JsonLd from "@/components/site/JsonLd";
import Marquee from "@/components/site/Marquee";
import Nav from "@/components/site/Nav";
import Process from "@/components/site/Process";
import Services from "@/components/site/Services";
import Testimonials from "@/components/site/Testimonials";
import Toolkit from "@/components/site/Toolkit";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <JsonLd />
      <Preloader />
      <ScrollProgress />
      <CursorSpotlight />
      <Nav />
      <main id="main" className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Process />
        <Toolkit />
        <Experience />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
