import Navigation from "@/components/layout/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { useState } from "react";
import DiscoveryCallModal from "@/components/modals/discovery-call-modal";
import { trackEvent } from "@/lib/analytics";
import { Link } from "wouter";

const plans = [
  {
    name: "Starter",
    price: "$2,997",
    monthly: "$297/month",
    description: "Perfect for new businesses",
    features: [
      "Professional website design",
      "Basic CRM integration",
      "Lead capture forms",
      "Email support",
      "Mobile-responsive design",
      "Basic SEO optimization",
      "SSL certificate included",
      "Monthly performance reports"
    ],
    gradient: "from-blue-500 to-violet-500"
  },
  {
    name: "Growth",
    price: "$4,997",
    monthly: "$497/month",
    description: "Best for growing businesses",
    popular: true,
    features: [
      "Everything in Starter",
      "AI chatbot integration",
      "Advanced automation workflows",
      "Multi-channel CRM",
      "Priority support",
      "A/B testing capabilities",
      "Advanced analytics dashboard",
      "Social media integration",
      "Email marketing automation",
      "Custom landing pages"
    ],
    gradient: "from-violet-500 to-purple-500"
  },
  {
    name: "Pro",
    price: "$7,997",
    monthly: "$797/month",
    description: "For established businesses",
    features: [
      "Everything in Growth",
      "Custom integrations",
      "Advanced analytics & reporting",
      "Dedicated account manager",
      "24/7 phone support",
      "White-label solutions",
      "API access",
      "Custom automation workflows",
      "Advanced security features",
      "Unlimited revisions",
      "Priority feature requests"
    ],
    gradient: "from-green-500 to-emerald-500"
  }
];

const addOns = [
  {
    name: "Custom Domain",
    description: "Professional branding with your own domain",
    price: "$197/year",
    features: ["Domain registration", "DNS management", "Professional email addresses"]
  },
  {
    name: "AI Content Creation",
    description: "Automated blog posts and content generation",
    price: "$297/month",
    features: ["Weekly blog posts", "Social media content", "Email templates", "SEO optimization"]
  },
  {
    name: "Custom Automation",
    description: "Tailored workflows specific to your business",
    price: "$497 setup",
    features: ["Custom workflow design", "Integration setup", "Training & documentation", "30-day support"]
  },
  {
    name: "Advanced Analytics",
    description: "Comprehensive tracking and reporting",
    price: "$197/month",
    features: ["Custom dashboards", "Conversion tracking", "ROI analysis", "Monthly strategy calls"]
  },
  {
    name: "Maintenance & Support",
    description: "Priority support and system maintenance",
    price: "$397/month",
    features: ["24/7 monitoring", "Regular updates", "Performance optimization", "Backup management"]
  },
  {
    name: "Training & Consultation",
    description: "Team training and strategic consultation",
    price: "$197/hour",
    features: ["Team training sessions", "Strategy development", "Best practices guidance", "Custom documentation"]
  }
];

export default function Pricing() {
  const [isDiscoveryModalOpen, setIsDiscoveryModalOpen] = useState(false);

  const handleSelectPlan = (planName: string) => {
    trackEvent('select_plan_detailed', 'pricing', planName.toLowerCase());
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Detailed</span>
              <span className="gradient-text"> Pricing</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Transparent pricing for AI-powered digital systems. No hidden fees, no WordPress maintenance chaos.
            </p>
          </div>

          {/* Pricing Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {plans.map((plan, index) => (
              <Card key={index} className={`glass-effect rounded-2xl p-8 hover-lift relative ${plan.popular ? 'border-2 border-gradient-to-r from-blue-500 to-violet-500' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-violet-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <CardContent className="p-0">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold mb-4 text-white">{plan.name}</h3>
                    <div className="text-4xl font-bold mb-2">
                      <span className="gradient-text">{plan.price}</span>
                    </div>
                    <div className="text-gray-400 mb-4">One-time setup + {plan.monthly}</div>
                    <div className="text-sm text-gray-500">{plan.description}</div>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    onClick={() => handleSelectPlan(plan.name)}
                    className={`w-full bg-gradient-to-r ${plan.gradient} hover:shadow-lg transition-all duration-300 text-white py-3 rounded-xl font-semibold`}
                  >
                    Choose {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Add-On Services */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="gradient-text">Add-On Services</span>
              </h2>
              <p className="text-xl text-gray-400">
                Enhance your system with additional features and services
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {addOns.map((addon, index) => (
                <Card key={index} className="glass-effect rounded-2xl p-6 hover-lift">
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-white mb-2">{addon.name}</h3>
                      <p className="text-gray-400 text-sm mb-4">{addon.description}</p>
                      <div className="text-2xl font-bold text-blue-400">{addon.price}</div>
                    </div>
                    
                    <ul className="space-y-2 mb-6">
                      {addon.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <Check className="w-4 h-4 text-green-400" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button
                      onClick={() => setIsDiscoveryModalOpen(true)}
                      variant="outline"
                      className="w-full glass-effect text-white border-gray-600 hover:border-gray-400"
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="glass-effect rounded-3xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center gradient-text">
              Pricing Questions?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">What's included in the setup fee?</h3>
                <p className="text-gray-400 text-sm">Complete system design, CRM integration, automation setup, testing, and launch. No hidden costs.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Can I switch plans later?</h3>
                <p className="text-gray-400 text-sm">Yes! You can upgrade or downgrade your plan at any time. We'll help you transition smoothly.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Do you offer refunds?</h3>
                <p className="text-gray-400 text-sm">We offer a 30-day satisfaction guarantee. If you're not happy, we'll work to make it right or provide a refund.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">What about contract terms?</h3>
                <p className="text-gray-400 text-sm">Monthly plans with no long-term contracts. You can cancel anytime with 30 days notice.</p>
              </div>
            </div>
            
            <div className="text-center">
              <Button
                onClick={() => setIsDiscoveryModalOpen(true)}
                className="bg-gradient-to-r from-blue-500 to-violet-500 hover:from-violet-500 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                Discuss Custom Pricing
              </Button>
            </div>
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
