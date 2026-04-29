import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import YouTubeSection from "@/components/YouTubeSection";
import SNSSection from "@/components/SNSSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <YouTubeSection />
      <SNSSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
