import { MessageCircle, FileText, BarChart3 } from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Smart Chatbots",
    description: "AI-powered conversations that qualify leads and book appointments 24/7, even while you sleep",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: FileText,
    title: "Dynamic Content",
    description: "Personalized content that adapts to each visitor's industry and interests in real-time",
    gradient: "from-violet-500 to-purple-500"
  },
  {
    icon: BarChart3,
    title: "Analytics Insights",
    description: "Deep insights into customer behavior and conversion patterns to optimize your funnel",
    gradient: "from-green-500 to-emerald-500"
  }
];

export default function AISimplifiedSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Future-Ready Digital Platforms</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We replace duct-taped websites and disconnected tools with intelligent solutions that automate, convert, and grow your business—all under one roof. No tech headaches, no bloat.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className={`w-24 h-24 bg-gradient-to-r ${feature.gradient} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-12 h-12 text-white" />
                  </div>
                  {/* Connection Line */}
                  {index < features.length - 1 && (
                    <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-blue-500 to-violet-500 opacity-30"></div>
                  )}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
