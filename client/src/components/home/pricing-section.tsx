import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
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
      "Email support"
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
      "Priority support"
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
      "24/7 phone support"
    ],
    gradient: "from-green-500 to-emerald-500"
  }
];

const addOns = [
  {
    name: "Custom Domain",
    description: "Professional branding",
    price: "$197/year"
  },
  {
    name: "AI Content Creation",
    description: "Automated blog posts & content",
    price: "$297/month"
  },
  {
    name: "Custom Automation",
    description: "Tailored workflows for your business",
    price: "$497 setup"
  }
];

export default function PricingSection() {
  const handleSelectPlan = (planName: string) => {
    trackEvent('select_plan', 'pricing', planName.toLowerCase());
    // Would integrate with Go HighLevel checkout here
  };

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Transparent</span>
            <span className="gradient-text"> Pricing</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            SaaS + Strategy in one solution. Whether you're a real estate agent, lawyer, coach, or contractor, we combine strategy with software to help you launch and grow.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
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
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">{feature}</span>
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
        <div className="glass-effect rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold mb-6 text-center text-white">Add-On Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {addOns.map((addon, index) => (
              <div key={index} className="text-center">
                <div className="text-lg font-semibold text-white mb-2">{addon.name}</div>
                <div className="text-gray-400 mb-2">{addon.description}</div>
                <div className="text-blue-400 font-bold">{addon.price}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/pricing">
              <Button variant="outline" className="glass-effect text-white border-gray-600 hover:border-gray-400">
                View Detailed Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
