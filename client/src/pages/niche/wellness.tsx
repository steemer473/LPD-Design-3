import Navigation from "@/components/layout/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import DiscoveryCallModal from "@/components/modals/discovery-call-modal";
import { trackEvent } from "@/lib/analytics";
import { Link } from "wouter";
import { Heart, Calendar, Users, MessageCircle, BarChart3, Stethoscope } from "lucide-react";

const painPoints = [
  "Patients missing appointments due to poor reminder systems",
  "Manual appointment scheduling eating up staff time",
  "No efficient way to follow up with patients after treatment",
  "Lost revenue from poor patient retention and referral systems"
];

const solutions = [
  {
    icon: Calendar,
    title: "Automated Appointment Scheduling",
    description: "Patients can book, reschedule, and receive automatic reminders for appointments through multiple channels.",
    benefit: "Reduce no-shows by 70% and free up staff time"
  },
  {
    icon: MessageCircle,
    title: "Patient Communication Hub",
    description: "Automated follow-ups, treatment reminders, and health tips sent via SMS, email, or patient portal.",
    benefit: "Improve patient engagement and treatment compliance"
  },
  {
    icon: Users,
    title: "Patient Management System",
    description: "Comprehensive tracking of patient history, treatment plans, and progress with automated workflows.",
    benefit: "Deliver personalized care while reducing administrative burden"
  },
  {
    icon: BarChart3,
    title: "Health Analytics Dashboard",
    description: "Track patient outcomes, satisfaction scores, and practice performance with actionable insights.",
    benefit: "Make data-driven decisions to improve patient care"
  }
];

const results = [
  { metric: "400%", description: "Improvement in patient retention rates" },
  { metric: "70%", description: "Reduction in missed appointments" },
  { metric: "85%", description: "Increase in patient satisfaction scores" },
  { metric: "24/7", description: "Patient support and appointment booking" }
];

export default function Wellness() {
  const [isDiscoveryModalOpen, setIsDiscoveryModalOpen] = useState(false);

  const handleExploreClick = () => {
    trackEvent('explore_wellness_solutions', 'niche_page', 'wellness');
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
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Wellness & Medical</span>
              <span className="text-white"> Practice Automation</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Transform patient care with AI-powered systems that automate scheduling, improve communication, and enhance patient outcomes while reducing administrative overhead.
            </p>
          </div>

          {/* Pain Points */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              <span className="text-white">Healthcare Challenges</span>
              <span className="gradient-text"> We Solve</span>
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
              <span className="gradient-text">Healthcare Technology</span>
              <span className="text-white"> Solutions</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutions.map((solution, index) => {
                const IconComponent = solution.icon;
                return (
                  <Card key={index} className="glass-effect rounded-2xl p-8 hover-lift">
                    <CardContent className="p-0">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6">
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
              <span className="text-white">Patient Care</span>
              <span className="gradient-text"> Outcomes</span>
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
              <h2 className="text-2xl md:text-3xl font-bold mb-4 gradient-text">Healthcare Success</h2>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Stethoscope className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <blockquote className="text-xl md:text-2xl text-white font-semibold mb-6 text-center">
                "Patient engagement has never been better. The AI chatbot handles appointment scheduling and follow-ups, allowing us to focus on patient care. Our retention rate improved dramatically in just two months."
              </blockquote>
              
              <div className="flex items-center justify-center space-x-4 mb-8">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
                  alt="Dr. Jennifer Chen"
                  className="w-16 h-16 rounded-full object-cover border-2 border-green-400"
                />
                <div className="text-left">
                  <div className="text-white font-semibold text-lg">Dr. Jennifer Chen</div>
                  <div className="text-gray-400">Wellness Center Director</div>
                  <div className="text-gray-500 text-sm">Harmony Health Center</div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">400%</div>
                  <div className="text-sm text-gray-400">Patient Retention</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">95%</div>
                  <div className="text-sm text-gray-400">Satisfaction Score</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">60%</div>
                  <div className="text-sm text-gray-400">Time Efficiency</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-white">Ready to</span>
              <span className="gradient-text"> Enhance Patient Care?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Join healthcare providers who have revolutionized patient engagement and improved outcomes with our AI-powered systems.
            </p>
            <Button
              onClick={handleExploreClick}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-emerald-500 hover:to-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              Explore Wellness Solutions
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
