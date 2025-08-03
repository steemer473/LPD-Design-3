import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    title: "Real Estate Agent",
    company: "Century 21 Premier",
    quote: "Level Play Digital transformed our lead generation completely. We went from 5 leads per month to 50+ qualified prospects consistently.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
    metrics: [
      { value: "1000%", label: "Lead Increase" },
      { value: "85%", label: "Time Saved" },
      { value: "$150K", label: "Extra Revenue" }
    ]
  },
  {
    name: "Michael Rodriguez",
    title: "Partner",
    company: "Rodriguez & Associates Law",
    quote: "The automated intake system has revolutionized our practice. Clients can schedule consultations 24/7, and our conversion rate has doubled.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
    metrics: [
      { value: "200%", label: "Consultation Rate" },
      { value: "90%", label: "Client Satisfaction" },
      { value: "$75K", label: "Monthly Growth" }
    ]
  },
  {
    name: "Dr. Jennifer Chen",
    title: "Wellness Center Director",
    company: "Harmony Health Center",
    quote: "Patient engagement has never been better. The AI chatbot handles appointment scheduling and follow-ups, allowing us to focus on patient care.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
    metrics: [
      { value: "400%", label: "Patient Retention" },
      { value: "95%", label: "Satisfaction Score" },
      { value: "60%", label: "Time Efficiency" }
    ]
  }
];

export default function TestimonialsCarousel() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const previousTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentTestimonial];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800 bg-opacity-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Client</span>
            <span className="gradient-text"> Success Stories</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            See how our AI-powered systems have transformed businesses across industries
          </p>
        </div>
        
        <div className="relative">
          <div className="glass-effect rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold mb-6 text-white leading-relaxed">
                "{current.quote}"
              </div>
              
              <div className="flex items-center justify-center space-x-4 mb-6">
                <img
                  src={current.image}
                  alt={`${current.name} - ${current.title}`}
                  className="w-16 h-16 rounded-full object-cover border-2 border-blue-400"
                />
                <div className="text-left">
                  <div className="text-white font-semibold text-lg">{current.name}</div>
                  <div className="text-gray-400">{current.title}</div>
                  <div className="text-gray-500 text-sm">{current.company}</div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-6 mt-8">
                {current.metrics.map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-green-400">{metric.value}</div>
                    <div className="text-sm text-gray-400">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Carousel Controls */}
          <div className="flex justify-center items-center space-x-4 mt-8">
            <Button
              variant="ghost"
              size="icon"
              onClick={previousTestimonial}
              className="glass-effect p-3 rounded-full hover:bg-white hover:bg-opacity-20 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </Button>
            
            {/* Dots indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    index === currentTestimonial
                      ? 'bg-blue-500'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={nextTestimonial}
              className="glass-effect p-3 rounded-full hover:bg-white hover:bg-opacity-20 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
