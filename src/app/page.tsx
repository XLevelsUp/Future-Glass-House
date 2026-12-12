import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Partners from "@/components/sections/Partners";
import Services from "@/components/sections/Services";
import GlassSpecifications from "@/components/sections/GlassSpecifications";
import ToughenedGlass from "@/components/sections/ToughenedGlass";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <WhyChooseUs />
      <Partners />
      <Services />
      <GlassSpecifications />
      <ToughenedGlass />
      <Contact />
    </>
  );
}
