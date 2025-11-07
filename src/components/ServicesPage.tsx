import React from 'react';
import { Bot, Globe, Target, Cog, ArrowRight, CheckCircle, Star, Users, Clock, DollarSign, Zap } from 'lucide-react';

interface ServicesPageProps {
  onOpenContactModal: () => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenContactModal }) => {

  const services = [
    {
      icon: <Bot className="w-12 h-12" />,
      title: "AI Assistants for Websites",
      description: "Intelligent AI assistants that engage visitors 24/7, answer questions instantly, and convert more leads into customers.",
      features: [
        "24/7 customer support",
        "Lead qualification & capture",
        "Appointment scheduling",
        "Multi-language support",
        "CRM integration",
        "Custom conversation flows"
      ],
      benefits: [
        "Increase lead conversion by 40%",
        "Reduce response time to seconds",
        "Save 30+ hours per week",
        "Never miss a potential customer"
      ],
      price: "Starting at $297/month",
      popular: true
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: "Custom Websites",
      description: "Professional, conversion-optimized websites designed to turn visitors into customers and grow your business.",
      features: [
        "Mobile-responsive design",
        "SEO optimized",
        "Fast loading speeds",
        "Conversion tracking",
        "Content management system",
        "Analytics integration"
      ],
      benefits: [
        "Professional online presence",
        "Higher search rankings",
        "Better user experience",
        "Increased credibility"
      ],
      popular: false
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: "Lead Generation",
      description: "Automated lead generation systems that find decision-makers in key positions (which are typically hard to locate), qualify and nurture prospects with highly personalized icebreakers to increase trustworthiness and grow your customer base.",
      features: [
        "Automated lead capture",
        "Highly personalized icebreaker to increase trustworthiness",
        "Lead scoring & qualification",
        "LinkedIn lead capture",
        "Email marketing automation",
        "Social media integration",
        "Follow-up sequences"
      ],
      benefits: [
        "3x more qualified leads",
        "Automated nurturing process",
        "Higher conversion rates",
        "Predictable revenue growth"
      ],
      popular: false
    },
    {
      icon: <Cog className="w-12 h-12" />,
      title: "Process Automation",
      description: "Automate repetitive business tasks and workflows to save time, reduce errors, and increase efficiency.",
      features: [
        "Workflow automation",
        "Data integration",
        "Report generation",
        "Task scheduling",
        "Document processing",
        "API integrations"
      ],
      benefits: [
        "Save 40+ hours per week",
        "Eliminate human errors",
        "Improve team productivity",
        "Scale without hiring"
      ],
      popular: false
    }
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: "14-day", label: "Free Trial - Cancel Anytime" },
    { icon: <Clock className="w-8 h-8" />, value: "24/7", label: "System Availability" },
    { icon: <Zap className="w-8 h-8" />, value: "Fast", label: "Speedy Delivery" },
    { icon: <Zap className="w-8 h-8" />, value: "90%", label: "Cost Reduction" }
  ];

  return (
    <section id="services-page" className="py-12 bg-gradient-to-br from-blue-50/30 via-white to-purple-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> AI-Powered Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your business with our comprehensive suite of AI automation tools designed to increase revenue, reduce costs, and streamline operations.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-2xl shadow-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-2xl mb-4">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <div key={index} className={`relative bg-white rounded-3xl p-8 shadow-xl border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
              service.popular ? 'border-blue-500' : 'border-gray-200'
            }`}>
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-4 mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-3xl">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                </div>
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed text-lg">{service.description}</p>

              {/* Features */}
              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-4 text-lg">What's Included:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-8">
                <h4 className="font-bold text-gray-900 mb-4 text-lg">Key Benefits:</h4>
                <div className="space-y-2">
                  {service.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={onOpenContactModal}
                className={`w-full font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 ${
                  service.popular 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/30' 
                    : 'bg-gray-900 hover:bg-gray-800 text-white'
                }`}
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Automate Your Business?
          </h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Get a free consultation and discover which services will have the biggest impact on your business growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onOpenContactModal}
              className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-4 rounded-xl transition-all duration-200 transform hover:scale-105 inline-flex items-center justify-center space-x-2"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold px-8 py-4 rounded-xl transition-all duration-200 inline-flex items-center justify-center space-x-2">
              <span>Start Free 14-Day Trial</span>
            </button>
          </div>
          <p className="text-white/80 text-sm mt-4">
            ✨ Free 14 day trial - Cancel anytime, no commitments
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;