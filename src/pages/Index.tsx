import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PortfolioSection from "@/components/PortfolioSection";
import WhyAISection from "@/components/WhyAISection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import DiagnosisSection from "@/components/DiagnosisSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SideDecoration from "@/components/SideDecoration";
import AmbientOrbs from "@/components/AmbientOrbs";

const Index = () => {
  return (
    <div className="min-h-screen bg-background noise-bg relative">
      <AmbientOrbs />
      <SideDecoration />
      <Navbar />
      <main className="lg:mx-14 relative z-10">
        <HeroSection />
        <PortfolioSection />
        <WhyAISection />
        <ServicesSection />
        <TestimonialsSection />
        <AboutSection />
        <DiagnosisSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;