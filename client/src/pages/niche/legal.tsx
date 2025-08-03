import Navigation from "@/components/layout/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import DiscoveryCallModal from "@/components/modals/discovery-call-modal";
import { trackEvent } from "@/lib/analytics";
import { Link } from "wouter";
import { Scale, FileText, Clock, Shield, Users, Phone } from "lucide-react";

const painPoints = [
  "Potential clients calling after hours with no way to capture their information",
  "Time-consuming intake process that delays case evaluation",
  "Missing follow-ups with prospects who need legal services",
  "No efficient way to screen cases before investing consultation time"
];

const solutions = [
  {
    icon: FileText,
    title: "Automated Client Intake",
    description: "Smart forms that capture case details, urgency level, and client information before the first consultation.",
    benefit: "Come to consultations fully prepared with all relevant information"
  },
  {
    icon: Clock,
    title: "24/7 Lead Capture",
    description: "Prospects can submit their legal questions and case details anytime, ensuring no potential client is lost.",
    benefit: "Never miss a potential case due to timing"
  },
  {
    icon: Phone,
    title: "Consultation Scheduling",
    description: "Automated scheduling system that matches client availability with your calendar for consultations.",
    benefit: "Streamline appointment booking and reduce no-shows"
  },
  {
    icon: Shield,
    title: "Case Management Integration",
    description: "Seamlessly transfer qualified leads into your case management system with all intake information.",
    benefit: "Faster case setup and improved client onboarding"
  }
];

const results = [
  { metric: "250%", description: "Increase in consultation bookings" },
  { metric: "90%", description: "Reduction in intake administrative time" },
  { metric: "180%", description: "More qualified case leads" },
  { metric: "24/7", description: "Client inquiry capture and response" }
];

export default function Legal() {
  const [isDiscoveryModalOpen, setIsDiscoveryModalOpen] = useState(false);

  const handleExploreClick = () => {
    trackEvent('explore_legal_solutions', 'niche_page', 'legal');
    setIsDiscoveryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation onOpenDiscoveryModal={() => setIsDiscoveryModalOpen(true)} />
      
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <Link href="/" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6">
              ← Back to Home
            </Link>
            <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Scale className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Legal Services</span>
              <span className="text-white"> Automation</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Stop missing potential clients. Our automated intake and consultation systems work around the clock to capture leads and streamline your practice.
            </p>
          </div>

          {/* Pain Points */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="text-white">Common Challenges</span>
              <span className="gradient-text"> Law Firms Face</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {painPoints.map((painPoint, index) => (
                <div key={index} className="glass-effect rounded-2xl p-6 hover-lift">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold">✗</span>
                    </div>
                    <p className="text-gray-300">{painPoint}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="gradient-text">Automated Solutions</span>
              <span className="text-white"> for Legal Practices</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutions.map((solution, index) => {
                const IconComponent = solution.icon;
                return (
                  <Card key={index} className="glass-effect rounded-2xl p-8 hover-lift">
                    <CardContent className="p-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-4 text-white">{solution.title}</h3>
                      <p className="text-gray-400 mb-4">{solution.description}</p>
                      <div className="text-green-400 font-semibold">→ {solution.benefit}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Results */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="text-white">Measurable</span>
              <span className="gradient-text"> Impact</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {results.map((result, index) => (
                <div key={index} className="text-center glass-effect rounded-2xl p-8 hover-lift">
                  <div className="text-4xl font-bold gradient-text mb-4">{result.metric}</div>
                  <div className="text-gray-400">{result.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Success Story */}
          <div className="glass-effect rounded-3xl p-8 md:p-12 mb-20">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 gradient-text">Client Success</h2>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <blockquote className="text-xl md:text-2xl text-white font-semibold mb-6 text-center">
                "The automated intake system has revolutionized our practice. Clients can submit their case details 24/7, and we arrive at consultations fully prepared. Our conversion rate has doubled since implementation."
              </blockquote>
              
              <div className="flex items-center justify-center space-x-4 mb-8">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
                  alt="Michael Rodriguez"
                  className="w-16 h-16 rounded-full object-cover border-2 border-violet-400"
                />
                <div className="text-left">
                  <div className="text-white font-semibold text-lg">Michael Rodriguez</div>
                  <div className="text-gray-400">Managing Partner</div>
                  <div className="text-gray-500 text-sm">Rodriguez & Associates Law</div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">250%</div>
                  <div className="text-sm text-gray-400">More Consultations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-violet-400">90%</div>
                  <div className="text-sm text-gray-400">Time Savings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">$75K</div>
                  <div className="text-sm text-gray-400">Monthly Growth</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-white">Ready to</span>
              <span className="gradient-text"> Modernize Your Practice?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join forward-thinking law firms that have automated their client intake and doubled their consultation rates.
            </p>
            <Button
              onClick={handleExploreClick}
              className="bg-gradient-to-r from-violet-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              Explore Legal Solutions
            </Button>
          </div>
        </div>
      </div>

      <DiscoveryCallModal 
        isOpen={isDiscoveryModalOpen} 
        onClose={() => setIsDiscoveryModalOpen(false)} 
      />
    </div>
  );
}
