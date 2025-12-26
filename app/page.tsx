import HeroGrid from "@/components/HeroGrid";
import NavBar from "@/components/NavBar";
import AboutSection from "@/components/AbouSection";
import BenefitsSection from "@/components/BenifitsSection";
import ContactSection from "@/components/Contact";
import ServiceSection from "@/components/Service";
import ServiceDecorSection from "@/components/Service-2";
import  ReviewsSection  from "@/components/Reviews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4">
      <NavBar/>
      <HeroGrid />
      <AboutSection />
      <BenefitsSection />
      <ContactSection />
      <ServiceSection />
      <ServiceDecorSection />
      <ReviewsSection />
      <Footer />
    </main>
  );
}