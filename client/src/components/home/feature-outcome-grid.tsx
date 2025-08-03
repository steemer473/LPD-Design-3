import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { MessageSquare, Clock, BarChart3, Zap, Heart, Shield } from "lucide-react";

interface FeatureOutcomeGridProps {
  onOpenDiscoveryModal: () => void;
}

const goHighLevelFeatures = [
  {
    icon: MessageSquare,
    title: "Multi-Channel CRM",
    description: "Unified inbox for SMS, email, Facebook, and Google messages",
    outcome: "75% faster response times",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Clock,
    title: "Automated Workflows",
    description: "Smart sequences that nurture leads without manual intervention",
    outcome: "300% more qualified leads",
    gradient: "from-violet-500 to-purple-500"
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Real-time tracking of campaigns, conversions, and ROI",
    outcome: "250% better ROI visibility",
    gradient: "from-green-500 to-emerald-500"
  }
];

const replitFeatures = [
  {
    icon: Zap,
    title: "Lightning Fast Hosting",
    description: "Global edge network ensures sub-2-second load times",
    outcome: "40% higher conversion rates",
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: Heart,
    title: "Custom Development",
    description: "Tailored features and integrations for your specific needs",
    outcome: "100% unique solutions",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level security with automatic backups and monitoring",
    outcome: "99.9% uptime guarantee",
    gradient: "from-cyan-500 to-blue-500"
  }
];

export default function FeatureOutcomeGrid({ onOpenDiscoveryModal }: FeatureOutcomeGridProps) {
  const handleSeeInAction = () => {
    onOpenDiscoveryModal();
    trackEvent('see_features_in_action', 'lead_generation', 'feature_outcome_grid');
  };

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800 bg-opacity-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Designed for Growth</span>
            <span className="gradient-text"> and Automation</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We leverage platforms like Replit and GHL to create lean, scalable systems—no WordPress maintenance or plugin chaos. From lead capture to follow-up and reputation management, our systems are automated and branded for your business.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* GoHighLevel Features */}
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-violet-500 px-4 py-2 rounded-full text-white font-semibold">
                <span>GoHighLevel Platform</span>
              </div>
            </div>
            
            {goHighLevelFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="glass-effect rounded-2xl p-8 hover-lift">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                      <p className="text-gray-400 mb-4">{feature.description}</p>
                      <div className="text-green-400 font-semibold">→ {feature.outcome}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Replit Features */}
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 rounded-full text-white font-semibold">
                <span>Replit Platform</span>
              </div>
            </div>
            
            {replitFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="glass-effect rounded-2xl p-8 hover-lift">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                      <p className="text-gray-400 mb-4">{feature.description}</p>
                      <div className="text-green-400 font-semibold">→ {feature.outcome}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="text-center mt-16">
          <Button
            onClick={handleSeeInAction}
            className="bg-gradient-to-r from-blue-500 to-violet-500 hover:from-violet-500 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            See These Features in Action
          </Button>
        </div>
      </div>
    </section>
  );
}
