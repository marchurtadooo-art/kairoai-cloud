import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyAISection from "@/components/WhyAISection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import DiagnosisSection from "@/components/DiagnosisSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <WhyAISection />
        <ServicesSection />
        <AboutSection />
        <DiagnosisSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
