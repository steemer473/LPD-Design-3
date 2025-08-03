import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { trackEvent } from "@/lib/analytics";

interface FooterProps {
  onOpenDiscoveryModal: () => void;
}

export default function Footer({ onOpenDiscoveryModal }: FooterProps) {
  const handleBookCall = () => {
    onOpenDiscoveryModal();
    trackEvent('footer_book_call', 'lead_generation', 'footer_cta');
  };

  const handleDownloadAudit = () => {
    const leadMagnetSection = document.querySelector('[data-section="lead-magnet"]');
    if (leadMagnetSection) {
      leadMagnetSection.scrollIntoView({ behavior: 'smooth' });
    }
    trackEvent('footer_download_audit', 'lead_generation', 'footer_cta');
  };

  return (
    <footer className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="glass-effect rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="text-white">Ready to Transform Your</span>
            <span className="gradient-text"> Digital Presence?</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
            Join solo entrepreneurs and small business owners who have replaced duct-taped websites with future-ready digital platforms that automate, convert, and grow their business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button
              onClick={handleBookCall}
              className="bg-gradient-to-r from-blue-500 to-violet-500 hover:from-violet-500 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              Book Your Free Discovery Call
            </Button>
            
            <Button
              onClick={handleDownloadAudit}
              variant="outline"
              className="glass-effect text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:bg-opacity-20 transition-all duration-300 border border-gray-600 hover:border-gray-400"
            >
              Get Free Systems Audit
            </Button>
          </div>
          
          <div className="border-t border-gray-700 pt-8 mt-12">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-violet-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">LP</span>
                </div>
                <span className="text-xl font-bold text-white">Level Play Digital</span>
              </Link>
              
              <div className="flex space-x-8 text-gray-400">
                <Link href="#privacy" className="hover:text-white transition-colors duration-200">
                  Privacy Policy
                </Link>
                <Link href="#terms" className="hover:text-white transition-colors duration-200">
                  Terms of Service
                </Link>
                <Link href="#contact" className="hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </div>
            </div>
            
            <div className="text-center mt-8 text-gray-500">
              <p>&copy; 2024 Level Play Digital. All rights reserved. | Smart Digital Systems for Small Businesses</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
