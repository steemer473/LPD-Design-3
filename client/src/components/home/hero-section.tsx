import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

interface HeroSectionProps {
  onOpenDiscoveryModal: () => void;
}

export default function HeroSection({ onOpenDiscoveryModal }: HeroSectionProps) {
  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
      trackEvent('scroll_to_pricing', 'navigation', 'hero_view_plans');
    }
  };

  const handleBookCall = () => {
    onOpenDiscoveryModal();
    trackEvent('open_discovery_modal', 'lead_generation', 'hero_book_call');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500 rounded-full opacity-10 blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500 rounded-full opacity-10 blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-500 rounded-full opacity-5 blur-3xl animate-float-delayed-2"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <div className="glass-effect rounded-3xl p-8 md:p-12 lg:p-16 hover-lift">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">Smart Digital Systems</span><br />
            <span className="text-white">for Small Businesses</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-4xl mx-auto leading-relaxed">
            We specialize in building AI-powered, automation-first digital systems. Our services eliminate the hassle of DIY websites, disconnected CRMs, and bloated tech stacks by delivering elegant, done-for-you solutions tailored to business goals.
          </p>
          
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Built for entrepreneurs who need more than "just a website."
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              onClick={handleBookCall}
              className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-violet-500 hover:from-violet-500 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <span className="relative z-10">Book Free Discovery Call</span>
            </Button>
            
            <Button
              onClick={scrollToPricing}
              variant="outline"
              className="glass-effect text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:bg-opacity-20 transition-all duration-300 border border-gray-600 hover:border-gray-400"
            >
              View Plans & Pricing
            </Button>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold gradient-text">500%</div>
              <div className="text-gray-400">Avg Lead Increase</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold gradient-text">80%</div>
              <div className="text-gray-400">Time Saved</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold gradient-text">24/7</div>
              <div className="text-gray-400">AI Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
