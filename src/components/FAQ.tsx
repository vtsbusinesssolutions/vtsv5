import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from 'lucide-react';

interface FAQProps {
  onOpenContactModal: () => void;
}

const FAQ: React.FC<FAQProps> = ({ onOpenContactModal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };


  const faqs = [
    {
      question: "What is AI automation and how can it help my business?",
      answer: "AI automation uses artificial intelligence to handle repetitive tasks, customer inquiries, and business processes automatically. It can help your business by providing 24/7 customer support, capturing leads, scheduling appointments, and streamlining operations - all while reducing costs and improving efficiency."
    },
    {
      question: "How much does it cost to implement AI chatbots?",
      answer: "Our AI assistant solutions start at $297/month, which includes setup, training, and ongoing support. This is typically 70-90% less expensive than hiring full-time staff, and the AI assistant works 24/7 without breaks, sick days, or vacation time."
    },
    {
      question: "Will AI replace my human employees?",
      answer: "No, AI is designed to complement your team, not replace them. AI handles routine, repetitive tasks so your employees can focus on more valuable work like building relationships, solving complex problems, and growing the business. This makes your team more productive and job satisfaction typically increases."
    },
    {
      question: "How long does it take to set up an AI assistant?",
      answer: "Most AI assistant implementations take 1-2 weeks from start to finish. This includes understanding your business needs, training the AI on your specific information, testing, and going live. We handle all the technical work - you just need to provide information about your business and services."
    },
    {
      question: "What if customers prefer talking to humans?",
      answer: "Our AI assistants are designed to handle routine inquiries and can seamlessly transfer complex issues to human team members when needed. Many customers actually prefer the instant responses and 24/7 availability. The AI learns when to escalate conversations to ensure customer satisfaction."
    },
    {
      question: "Can I customize the AI to match my brand and business?",
      answer: "Absolutely! Our AI assistants are fully customizable to match your brand voice, tone, and specific business needs. We train the AI on your products, services, policies, and frequently asked questions so it responds just like a knowledgeable member of your team."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Got Questions?
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> We Have Answers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about transforming your business with AI automation.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-16">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-600" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400" />
                  )}
                </div>
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${
                openIndex === index 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              } overflow-hidden`}>
                <div className="px-6 pb-6">
                  <div className="h-px bg-gray-200 mb-4"></div>
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Get in touch with our team for personalized answers and a free consultation about your business needs.
            </p>
            <button 
              onClick={onOpenContactModal}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Contact Us Today</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;