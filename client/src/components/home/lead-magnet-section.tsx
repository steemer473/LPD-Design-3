import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Check } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { useToast } from "@/hooks/use-toast";

export default function LeadMagnetSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    industry: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.industry) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    trackEvent('lead_magnet_download', 'lead_generation', formData.industry);

    try {
      // TODO: Integrate with Go HighLevel API for lead capture
      // const response = await apiRequest('POST', '/api/lead-magnet', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Download Started!",
        description: "Check your email for the Systems Readiness Audit. We'll also send you a calendar link for a strategy session.",
      });
      
      setFormData({ name: "", email: "", industry: "" });
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      title: "Lead Capture Analysis",
      description: "Identify missed opportunities in your current funnel"
    },
    {
      title: "Automation Opportunities",
      description: "Find tasks that can be automated to save time"
    },
    {
      title: "Custom Recommendations",
      description: "Specific action plan for your business"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="glass-effect rounded-3xl p-8 md:p-12 text-center hover-lift">
          <div className="mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Download className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Free Systems Readiness Audit</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Discover exactly where your current digital setup is costing you leads and revenue
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-left">
                <div className="flex items-center space-x-3 mb-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-white font-semibold">{benefit.title}</span>
                </div>
                <p className="text-gray-400 text-sm ml-8">{benefit.description}</p>
              </div>
            ))}
          </div>
          
          {/* Lead Magnet Form */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
            <Input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-slate-800 bg-opacity-50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
              required
            />
            
            <Input
              type="email"
              placeholder="Business Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-slate-800 bg-opacity-50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
              required
            />
            
            <Select value={formData.industry} onValueChange={(value) => setFormData({ ...formData, industry: value })}>
              <SelectTrigger className="bg-slate-800 bg-opacity-50 border-gray-600 text-white focus:border-blue-500">
                <SelectValue placeholder="Select Your Industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="real-estate">Real Estate</SelectItem>
                <SelectItem value="legal">Legal Services</SelectItem>
                <SelectItem value="wellness">Wellness & Medical</SelectItem>
                <SelectItem value="trades">Trades & Contractors</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-emerald-500 hover:to-green-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              {isSubmitting ? "Processing..." : "Download Free Audit"}
            </Button>
          </form>
          
          <p className="text-gray-500 text-sm mt-4">
            No spam, just actionable insights you can implement immediately.
          </p>
        </div>
      </div>
    </section>
  );
}
