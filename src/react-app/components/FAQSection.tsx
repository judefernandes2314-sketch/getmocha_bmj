import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/react-app/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What is e-waste and why should I recycle it?",
    answer: "E-waste (electronic waste) includes discarded electronic devices like phones, computers, TVs, and appliances. These contain hazardous materials like lead, mercury, and cadmium that can harm the environment if dumped in landfills. Recycling e-waste through proper e-waste disposal services in India helps recover valuable materials and protects our environment."
  },
  {
    question: "Is the e-waste pickup service really free?",
    answer: "Yes! BookMyJunk offers completely free doorstep e-waste collection across 100+ cities in India. There are no hidden charges for our electronic waste pickup service. We believe everyone should have access to responsible e-waste recycling near them without any cost barriers."
  },
  {
    question: "What types of electronics do you accept?",
    answer: "We accept all types of e-waste including mobile phones, laptops, computers, TVs, monitors, refrigerators, air conditioners, washing machines, microwaves, batteries, UPS systems, cables, chargers, and all other electronic items. If it's electronic, we'll recycle it!"
  },
  {
    question: "How do I schedule an e-waste pickup?",
    answer: "Scheduling is easy! Simply fill out the form on our website with your name, location, and details about your e-waste items. Alternatively, download our app from Google Play Store for even faster booking. Our team will contact you within 24 hours to confirm your pickup slot."
  },
  {
    question: "Which cities do you provide e-waste pickup service?",
    answer: "We provide e-waste management solutions across 100+ cities in India including Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, Jaipur, Lucknow, and many more. We're the best e-waste recycler in Mumbai, Delhi, and other major cities with a growing network."
  },
  {
    question: "Is my data safe when I dispose of old phones/laptops?",
    answer: "Absolutely! Data security is our top priority. We follow industry-standard data destruction protocols for all storage devices. You'll receive a Certificate of Data Destruction confirming that all your personal information has been permanently erased before the device is recycled."
  },
  {
    question: "How to recycle old electronics responsibly?",
    answer: "The best way to recycle old electronics is through a certified e-waste recycler like BookMyJunk. Simply schedule a free pickup, and we'll handle everything else. We ensure zero landfill disposal - all materials are either reused, recycled, or disposed of following environmental guidelines."
  },
  {
    question: "Do you provide corporate e-waste disposal services?",
    answer: "Yes! We offer comprehensive corporate e-waste management solutions including bulk collection, IT asset disposition, data destruction services, and compliance documentation. Contact us for customized solutions for your business's e-waste disposal needs."
  },
  {
    question: "What happens to my e-waste after pickup?",
    answer: "After collection, your e-waste goes to our certified recycling facility. Items are sorted, hazardous components are safely extracted, valuable materials like copper, gold, and plastics are recovered for reuse, and remaining materials are disposed of responsibly. Nothing goes to landfill!"
  },
  {
    question: "Do I need a minimum quantity of e-waste for pickup?",
    answer: "No minimum quantity required! Whether you have a single old phone or a houseful of electronics, we'll pick it up. However, for very small items like just cables or one phone, we recommend collecting a few items together for a more efficient pickup."
  }
];

export default function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Got Questions?</span>
          <h2 
            className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about our e-waste disposal services in India. 
            Can't find what you're looking for? Contact us anytime!
          </p>
        </div>

        <Accordion type="single" collapsible className="border-emerald-200">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-emerald-100">
              <AccordionTrigger className="hover:no-underline hover:bg-emerald-50/50 text-left">
                <span className="flex items-start gap-3 pr-4">
                  <HelpCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="font-medium text-foreground">{faq.question}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pl-8">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Contact CTA */}
        <div className="mt-12 text-center bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
          <h3 className="text-xl font-semibold text-foreground mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>
            Still have questions?
          </h3>
          <p className="text-muted-foreground mb-4">
            Our team is here to help with all your e-waste recycling queries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+919876543210"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Us
            </a>
            <a 
              href="mailto:info@bookmyjunk.com"
              className="inline-flex items-center justify-center gap-2 bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white font-medium px-6 py-3 rounded-xl transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
