import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Hero from "@/components/sections/Hero";
import Trust from "@/components/sections/Trust";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Results from "@/components/sections/Results";
import Industries from "@/components/sections/Industries";
import WhySafvex from "@/components/sections/WhySafvex";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Portfolio from "@/components/sections/Portfolio";
import PremiumShowcase from "@/components/sections/PremiumShowcase";
import Packages from "@/components/sections/Packages";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Contact from "@/components/sections/Contact";
import { servicesSchema, faqSchema } from "@/lib/schema";
import { services, faqs } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            servicesSchema(
              services.map(({ title, blurb }) => ({ title, blurb }))
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <Trust />
        <About />
        <Services />
        <Results />
        <Industries />
        <WhySafvex />
        <Process />
        <Testimonials />
        <Portfolio />
        <PremiumShowcase />
        <Packages />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
