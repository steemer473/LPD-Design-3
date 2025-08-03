import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trackEvent } from "@/lib/analytics";
import { useToast } from "@/hooks/use-toast";

interface DiscoveryCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiscoveryCallModal({ isOpen, onClose }: DiscoveryCallModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    industry: "",
    preferredTime: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.businessName || !formData.industry) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    trackEvent('discovery_call_submit', 'lead_generation', formData.industry);

    try {
      // TODO: Integrate with Go HighLevel API for CRM submission
      // const response = await apiRequest('POST', '/api/discovery-call', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Thank you!",
        description: "We'll send you a calendar link within the next few minutes to schedule your free discovery call.",
      });
      
      setFormData({
        name: "",
        email: "",
        phone: "",
        businessName: "",
        industry: "",
        preferredTime: ""
      });
      onClose();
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-effect border-gray-700 max-w-md max-h-screen overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white">Book Your Free Discovery Call</DialogTitle>
          <DialogDescription className="text-gray-400">
            Let's discuss how AI-powered automation can transform your business. No sales pressure—just a strategic conversation about your goals.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="text-sm font-medium text-gray-300">Name *</Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your full name"
              className="bg-slate-800 bg-opacity-50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="email" className="text-sm font-medium text-gray-300">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              className="bg-slate-800 bg-opacity-50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="phone" className="text-sm font-medium text-gray-300">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="(555) 123-4567"
              className="bg-slate-800 bg-opacity-50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="businessName" className="text-sm font-medium text-gray-300">Business Name *</Label>
            <Input
              id="businessName"
              type="text"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              placeholder="Your business name"
              className="bg-slate-800 bg-opacity-50 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500"
              required
            />
          </div>
          
          <div>
            <Label htmlFor="industry" className="text-sm font-medium text-gray-300">Industry *</Label>
            <Select value={formData.industry} onValueChange={(value) => setFormData({ ...formData, industry: value })}>
              <SelectTrigger className="bg-slate-800 bg-opacity-50 border-gray-600 text-white focus:border-blue-500">
                <SelectValue placeholder="Select your industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="real-estate">Real Estate</SelectItem>
                <SelectItem value="legal">Legal Services</SelectItem>
                <SelectItem value="wellness">Wellness & Medical</SelectItem>
                <SelectItem value="trades">Trades & Contractors</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="preferredTime" className="text-sm font-medium text-gray-300">Preferred Call Time</Label>
            <Select value={formData.preferredTime} onValueChange={(value) => setFormData({ ...formData, preferredTime: value })}>
              <SelectTrigger className="bg-slate-800 bg-opacity-50 border-gray-600 text-white focus:border-blue-500">
                <SelectValue placeholder="Select preferred time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="morning">Morning (9am - 12pm)</SelectItem>
                <SelectItem value="afternoon">Afternoon (12pm - 5pm)</SelectItem>
                <SelectItem value="evening">Evening (5pm - 8pm)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-500 to-violet-500 hover:from-violet-500 hover:to-cyan-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            {isSubmitting ? "Booking..." : "Book My Free Call"}
          </Button>
        </form>
        
        <p className="text-gray-500 text-sm text-center">
          We'll send you a calendar link to choose your preferred time slot.
        </p>
      </DialogContent>
    </Dialog>
  );
}
