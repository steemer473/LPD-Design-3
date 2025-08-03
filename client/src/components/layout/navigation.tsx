import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavigationProps {
  onOpenDiscoveryModal: () => void;
}

export default function Navigation({ onOpenDiscoveryModal }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [location] = useLocation();

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-200px 0px -200px 0px' }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const isActive = (sectionId: string) => activeSection === sectionId;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-effect">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-violet-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">LP</span>
            </div>
            <span className="text-xl font-bold text-white">Level Play Digital</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {location === "/" && (
              <>
                <button
                  onClick={() => scrollToSection('services')}
                  className={cn(
                    "text-gray-300 hover:text-white transition-colors duration-200",
                    isActive('services') && "text-blue-400"
                  )}
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection('features')}
                  className={cn(
                    "text-gray-300 hover:text-white transition-colors duration-200",
                    isActive('features') && "text-blue-400"
                  )}
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection('pricing')}
                  className={cn(
                    "text-gray-300 hover:text-white transition-colors duration-200",
                    isActive('pricing') && "text-blue-400"
                  )}
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className={cn(
                    "text-gray-300 hover:text-white transition-colors duration-200",
                    isActive('testimonials') && "text-blue-400"
                  )}
                >
                  Testimonials
                </button>
                <button
                  onClick={() => scrollToSection('faq')}
                  className={cn(
                    "text-gray-300 hover:text-white transition-colors duration-200",
                    isActive('faq') && "text-blue-400"
                  )}
                >
                  FAQ
                </button>
              </>
            )}
            {location !== "/" && (
              <Link href="/" className="text-gray-300 hover:text-white transition-colors duration-200">
                Home
              </Link>
            )}
            <Button
              onClick={onOpenDiscoveryModal}
              className="bg-gradient-to-r from-blue-500 to-violet-500 hover:from-violet-500 hover:to-cyan-500 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300"
            >
              Book Free Call
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-800 bg-opacity-95 backdrop-blur-lg border-t border-gray-700">
          <div className="px-4 py-6 space-y-4">
            {location === "/" ? (
              <>
                <button
                  onClick={() => scrollToSection('services')}
                  className="block text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection('features')}
                  className="block text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="block text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Pricing
                </button>
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="block text-gray-300 hover:text-white transition-colors duration-200"
                >
                  Testimonials
                </button>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="block text-gray-300 hover:text-white transition-colors duration-200"
                >
                  FAQ
                </button>
              </>
            ) : (
              <Link href="/" className="block text-gray-300 hover:text-white transition-colors duration-200">
                Home
              </Link>
            )}
            <Button
              onClick={() => {
                onOpenDiscoveryModal();
                setIsMobileMenuOpen(false);
              }}
              className="w-full bg-gradient-to-r from-blue-500 to-violet-500 text-white px-6 py-3 rounded-lg font-semibold mt-4"
            >
              Book Free Call
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
