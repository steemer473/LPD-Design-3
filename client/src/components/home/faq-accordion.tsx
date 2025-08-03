import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do you replace duct-taped websites and disconnected tools?",
    answer: "We eliminate the hassle of DIY websites, disconnected CRMs, and bloated tech stacks by delivering elegant, done-for-you solutions. Our future-ready digital platforms combine professionally branded sites, built-in CRM, marketing automation, and AI tools—all under one roof. No tech headaches, no bloat."
  },
  {
    question: "How quickly can you set up my system?",
    answer: "Most systems are live within 2-3 weeks. This includes custom design, CRM integration, automation setup, and thorough testing. We'll have you capturing leads and automating your workflow faster than traditional development."
  },
  {
    question: "What makes this better than WordPress and plugin chaos?",
    answer: "We leverage platforms like Replit and GHL to create lean, scalable systems with no WordPress maintenance or plugin chaos. Our intelligent solutions are designed for growth and automation—from lead capture to follow-up and reputation management, everything is automated and branded for your business."
  },
  {
    question: "Is this really SaaS + Strategy in one solution?",
    answer: "Absolutely! Whether you're a real estate agent, lawyer, coach, or contractor, we combine strategy with software to help you launch and grow. You get the technology platform plus the strategic guidance to maximize results—all in one comprehensive solution."
  },
  {
    question: "Can you integrate with my existing tools?",
    answer: "Absolutely! We integrate with popular tools like Google Analytics, Facebook Ads, Zapier, and most CRM systems. Our goal is to enhance your existing workflow, not replace everything you're already using effectively."
  },
  {
    question: "What if I need changes after launch?",
    answer: "Changes and updates are part of our service. Your monthly fee includes content updates, feature additions, and optimization improvements. For major redesigns or custom development, we provide transparent pricing and dedicated project management."
  }
];

export default function FAQAccordion() {
  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800 bg-opacity-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Frequently Asked</span>
            <span className="gradient-text"> Questions</span>
          </h2>
          <p className="text-xl text-gray-400">
            Everything you need to know about our AI-powered digital systems
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="glass-effect rounded-2xl px-8 border-none">
              <AccordionTrigger className="text-left text-lg font-semibold text-white hover:text-blue-400 transition-colors duration-300 py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
