import Navbar from "@/react-app/components/Navbar";
import HeroSection from "@/react-app/components/HeroSection";
import AboutSection from "@/react-app/components/AboutSection";
import ServicesSection from "@/react-app/components/ServicesSection";
import LeadForm from "@/react-app/components/LeadForm";
import VideosSection from "@/react-app/components/VideosSection";
import FAQSection from "@/react-app/components/FAQSection";
import Footer from "@/react-app/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <LeadForm />
        <VideosSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
