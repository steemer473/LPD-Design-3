import { Link } from "wouter";
import { trackEvent } from "@/lib/analytics";
import { Home, Scale, Heart, Settings } from "lucide-react";

const niches = [
  {
    id: "real-estate",
    title: "Real Estate",
    description: "Automated lead capture, CRM integration, and AI-powered client communication for agents and brokers",
    icon: Home,
    gradient: "from-blue-500 to-cyan-500",
    hoverColor: "group-hover:text-blue-400",
    linkColor: "text-blue-400 group-hover:text-cyan-400",
    successMetric: "300% increase in qualified leads",
    client: "Johnson Realty Group",
    path: "/niche/real-estate"
  },
  {
    id: "legal",
    title: "Legal Services",
    description: "Client intake automation, appointment scheduling, and case management systems for law firms",
    icon: Scale,
    gradient: "from-violet-500 to-purple-500",
    hoverColor: "group-hover:text-violet-400",
    linkColor: "text-violet-400 group-hover:text-purple-400",
    successMetric: "250% more consultations",
    client: "Martinez Law Partners",
    path: "/niche/legal"
  },
  {
    id: "wellness",
    title: "Wellness & Medical",
    description: "Patient management, telehealth integration, and automated follow-up systems for healthcare providers",
    icon: Heart,
    gradient: "from-green-500 to-emerald-500",
    hoverColor: "group-hover:text-green-400",
    linkColor: "text-green-400 group-hover:text-emerald-400",
    successMetric: "400% patient retention",
    client: "Wellness Center Pro",
    path: "/niche/wellness"
  },
  {
    id: "trades",
    title: "Trades & Contractors",
    description: "Job scheduling, estimate automation, and customer communication for HVAC, plumbing, and construction",
    icon: Settings,
    gradient: "from-orange-500 to-red-500",
    hoverColor: "group-hover:text-orange-400",
    linkColor: "text-orange-400 group-hover:text-red-400",
    successMetric: "200% more bookings",
    client: "Elite HVAC Services",
    path: "/niche/trades"
  }
];

export default function NicheServicesGrid() {
  const handleNicheClick = (nicheId: string) => {
    trackEvent('niche_click', 'navigation', nicheId);
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800 bg-opacity-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Specialized Solutions</span>
            <span className="text-white"> for Your Industry</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Our intelligent solutions combine professionally branded sites, built-in CRM, marketing automation, and AI tools—tailored for your industry's unique challenges
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {niches.map((niche) => {
            const IconComponent = niche.icon;
            return (
              <Link
                key={niche.id}
                href={niche.path}
                onClick={() => handleNicheClick(niche.id)}
              >
                <div className="group glass-effect rounded-2xl p-8 hover-lift cursor-pointer">
                  <div className={`w-16 h-16 bg-gradient-to-r ${niche.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className={`text-2xl font-bold mb-4 text-white transition-colors duration-300 ${niche.hoverColor}`}>
                    {niche.title}
                  </h3>
                  <p className="text-gray-400 mb-6 group-hover:text-gray-300 transition-colors duration-300">
                    {niche.description}
                  </p>
                  <div className={`text-sm font-semibold transition-colors duration-300 ${niche.linkColor}`}>
                    Learn More →
                  </div>
                  
                  {/* Mini Case Snippet */}
                  <div className="mt-6 pt-6 border-t border-gray-700">
                    <div className="text-sm text-gray-500 mb-2">Success Story</div>
                    <div className="text-lg font-semibold text-green-400">{niche.successMetric}</div>
                    <div className="text-sm text-gray-400">{niche.client}</div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
