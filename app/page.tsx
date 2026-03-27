import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Plans from "@/components/sections/Plans";
import Flow from "@/components/sections/Flow";
import Why from "@/components/sections/Why";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import ScrollEffects from "@/components/ScrollEffects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Plans />
        <Flow />
        <Why />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ScrollEffects />
    </>
  );
}
