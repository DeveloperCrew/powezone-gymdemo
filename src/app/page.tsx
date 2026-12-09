import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Programs from "@/components/sections/Programs";
import About from "@/components/sections/About";
import Schedule from "@/components/sections/Schedule";
import Skills from "@/components/sections/Skills";
import Pricing from "@/components/sections/Pricing";
import Trainers from "@/components/sections/Trainers";
import Instagram from "@/components/sections/Instagram";
import Testimonials from "@/components/sections/Testimonials";
import CallToAction from "@/components/sections/CallToAction";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Programs />
        <About />
        <Schedule />
        <Skills />
        <Pricing />
        <Trainers />
        <Instagram />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
