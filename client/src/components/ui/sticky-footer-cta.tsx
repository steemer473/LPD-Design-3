import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface StickyFooterCTAProps {
  onOpenDiscoveryModal: () => void;
}

export default function StickyFooterCTA({ onOpenDiscoveryModal }: StickyFooterCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('section');
      if (heroSection) {
        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        const scrollPosition = window.scrollY;
        setIsVisible(scrollPosition > heroBottom);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookCall = () => {
    onOpenDiscoveryModal();
    trackEvent('sticky_footer_book_call', 'lead_generation', 'sticky_cta');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    trackEvent('scroll_to_top', 'navigation', 'sticky_footer');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 glass-effect border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="hidden md:block">
          <div className="text-white font-semibold">Ready to eliminate tech headaches and grow your business?</div>
          <div className="text-gray-400 text-sm">No WordPress maintenance. No plugin chaos. Just elegant, automated solutions.</div>
        </div>
        <div className="flex space-x-4 w-full md:w-auto">
          <Button
            onClick={handleBookCall}
            className="flex-1 md:flex-none bg-gradient-to-r from-blue-500 to-violet-500 hover:from-violet-500 hover:to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
          >
            Book Free Call
          </Button>
          <Button
            onClick={scrollToTop}
            variant="ghost"
            size="icon"
            className="glass-effect text-white px-4 py-3 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all duration-300 md:hidden"
          >
            <ArrowUp className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
