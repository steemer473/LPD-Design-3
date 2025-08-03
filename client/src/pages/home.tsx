import Navigation from "@/components/layout/navigation";
import HeroSection from "@/components/home/hero-section";
import NicheServicesGrid from "@/components/home/niche-services-grid";
import AISimplifiedSection from "@/components/home/ai-simplified-section";
import FeatureOutcomeGrid from "@/components/home/feature-outcome-grid";
import PricingSection from "@/components/home/pricing-section";
import TestimonialsCarousel from "@/components/home/testimonials-carousel";
import LeadMagnetSection from "@/components/home/lead-magnet-section";
import FAQAccordion from "@/components/home/faq-accordion";
import Footer from "@/components/layout/footer";
import StickyFooterCTA from "@/components/ui/sticky-footer-cta";
import DiscoveryCallModal from "@/components/modals/discovery-call-modal";
import { useState } from "react";

export default function Home() {
  const [isDiscoveryModalOpen, setIsDiscoveryModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden">
      <Navigation onOpenDiscoveryModal={() => setIsDiscoveryModalOpen(true)} />
      
      <HeroSection onOpenDiscoveryModal={() => setIsDiscoveryModalOpen(true)} />
      
      <NicheServicesGrid />
      
      <AISimplifiedSection />
      
      <FeatureOutcomeGrid onOpenDiscoveryModal={() => setIsDiscoveryModalOpen(true)} />
      
      <PricingSection />
      
      <TestimonialsCarousel />
      
      <LeadMagnetSection />
      
      <FAQAccordion />
      
      <Footer onOpenDiscoveryModal={() => setIsDiscoveryModalOpen(true)} />
      
      <StickyFooterCTA onOpenDiscoveryModal={() => setIsDiscoveryModalOpen(true)} />
      
      <DiscoveryCallModal 
        isOpen={isDiscoveryModalOpen} 
        onClose={() => setIsDiscoveryModalOpen(false)} 
      />
    </div>
  );
}
