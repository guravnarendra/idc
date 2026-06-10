import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedMarquee from "@/components/FeaturedMarquee";
import Clients from "@/components/Clients";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import Statistics from "@/components/Statistics";
import Projects from "@/components/Projects";
import Awards from "@/components/Awards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedMarquee />
        <Clients />
        <About />
        <WhyChooseUs />
        <Services />
        <Statistics />
        <Projects />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
