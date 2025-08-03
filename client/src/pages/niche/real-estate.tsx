import Navigation from "@/components/layout/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import DiscoveryCallModal from "@/components/modals/discovery-call-modal";
import { trackEvent } from "@/lib/analytics";
import { Link } from "wouter";
import { Home, Users, MessageSquare, BarChart3, Calendar, DollarSign } from "lucide-react";

const painPoints = [
  "Leads falling through the cracks while you're showing properties",
  "Manual follow-up that takes hours and still misses prospects",
  "No way to qualify leads before wasting time on unqualified buyers",
  "Losing potential clients to faster-responding competitors"
];

const solutions = [
  {
    icon: MessageSquare,
    title: "24/7 Lead Qualification",
    description: "AI chatbot pre-qualifies prospects, capturing budget, timeline, and preferences before you even meet them.",
    benefit: "Only spend time with qualified, motivated buyers"
  },
  {
    icon: Calendar,
    title: "Automated Appointment Scheduling",
    description: "Prospects can book showings directly from your website based on your real-time availability.",
    benefit: "Fill your calendar with qualified appointments automatically"
  },
  {
    icon: Users,
    title: "Smart CRM Integration",
    description: "Every lead, interaction, and showing is automatically tracked and organized in your CRM.",
    benefit: "Never lose track of a prospect again"
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Track lead sources, conversion rates, and ROI to optimize your marketing spend.",
    benefit: "Double down on what works, eliminate what doesn't"
  }
];

const results = [
  { metric: "300%", description: "Increase in qualified leads within 90 days" },
  { metric: "85%", description: "Reduction in time spent on lead management" },
  { metric: "150%", description: "Improvement in conversion rates" },
  { metric: "24/7", description: "Lead capture and qualification" }
];

export default function RealEstate() {
  const [isDiscoveryModalOpen, setIsDiscoveryModalOpen] = useState(false);

  const handleExploreClick = () => {
    trackEvent('explore_real_estate_solutions', 'niche_page', 'real_estate');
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
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Home className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Real Estate</span>
              <span className="text-white"> Digital Systems</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Stop losing leads to competitors. Our AI-powered systems work 24/7 to capture, qualify, and nurture prospects while you focus on closing deals.
            </p>
          </div>

          {/* Pain Points */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="text-white">Are You Tired of</span>
              <span className="gradient-text"> These Problems?</span>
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
              <span className="gradient-text">Our Solutions</span>
              <span className="text-white"> for Real Estate</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutions.map((solution, index) => {
                const IconComponent = solution.icon;
                return (
                  <Card key={index} className="glass-effect rounded-2xl p-8 hover-lift">
                    <CardContent className="p-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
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
              <span className="text-white">Proven</span>
              <span className="gradient-text"> Results</span>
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
              <h2 className="text-2xl md:text-3xl font-bold mb-4 gradient-text">Success Story</h2>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <blockquote className="text-xl md:text-2xl text-white font-semibold mb-6 text-center">
                "Level Play Digital's system transformed our real estate practice. We went from manually chasing leads to having qualified prospects book their own appointments. Our conversion rate tripled in just 3 months."
              </blockquote>
              
              <div className="flex items-center justify-center space-x-4 mb-8">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
                  alt="Sarah Johnson"
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-400"
                />
                <div className="text-left">
                  <div className="text-white font-semibold text-lg">Sarah Johnson</div>
                  <div className="text-gray-400">Senior Real Estate Agent</div>
                  <div className="text-gray-500 text-sm">Century 21 Premier</div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">300%</div>
                  <div className="text-sm text-gray-400">More Qualified Leads</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">85%</div>
                  <div className="text-sm text-gray-400">Time Savings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-violet-400">$150K</div>
                  <div className="text-sm text-gray-400">Additional Revenue</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-white">Ready to</span>
              <span className="gradient-text"> Transform Your Practice?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join successful real estate professionals who have automated their lead generation and tripled their conversion rates.
            </p>
            <Button
              onClick={handleExploreClick}
              className="bg-gradient-to-r from-blue-500 to-violet-500 hover:from-violet-500 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              Explore Real Estate Solutions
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
