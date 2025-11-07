import React from 'react';
import { CheckCircle, X, ArrowRight, TrendingUp, Clock, Users, Zap } from 'lucide-react';

interface PainPointsVsDreamStateProps {
  onOpenContactModal: () => void;
}

const PainPointsVsDreamState: React.FC<PainPointsVsDreamStateProps> = ({ onOpenContactModal }) => {

  const problems = [
    "Missing leads outside business hours",
    "Slow response times losing customers", 
    "Manual processes eating up time",
    "High staff costs for basic tasks",
    "Inconsistent customer service quality",
    "No data insights for decision making"
  ];

  const solutions = [
    "24/7 automated lead capture",
    "Instant responses to all inquiries",
    "Fully automated workflows", 
    "90% reduction in operational costs",
    "Consistent, professional service",
    "Real-time analytics and insights"
  ];

  const benefits = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Save 40+ Hours Weekly",
      description: "Automate repetitive tasks and focus on growing your business"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Capture Potential Clients Even at 3AM",
      description: "Finally put a stop to mass revenue loss with 24/7 automated lead capture"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Improve Customer Satisfaction",
      description: "Provide instant, accurate responses to customer inquiries and get more referrals"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "The Perfect Worker",
      description: "This is an employee that works 24/7 and only charges less than the average salary"
    }
  ];

  return (
    <section id="about" className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Stop Losing Money to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600"> Manual Processes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every minute you spend on manual tasks is money lost. See how AI automation transforms your business operations.
          </p>
        </div>

        {/* Before vs After Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Before - Problems */}
          <div className="bg-white rounded-2xl p-8 border-l-4 border-red-500 shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 animate-slide-in-left group">
            <div className="absolute inset-0 bg-gradient-to-r from-red-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <X className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-red-700 transition-colors duration-300">Your Current Challenges</h3>
            </div>
            
            <div className="space-y-4">
              {problems.map((problem, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-3 group-hover:translate-x-2 transition-all duration-500 hover:scale-105"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5 group-hover:text-red-600 transition-colors duration-300" />
                  <span className="text-gray-700 group-hover:text-gray-800 transition-colors duration-300">{problem}</span>
                </div>
              ))}
            </div>
          </div>

          {/* After - Solutions */}
          <div className="bg-white rounded-2xl p-8 border-l-4 border-green-500 shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 animate-slide-in-right group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-700 transition-colors duration-300">With Our AI Solutions</h3>
            </div>
            
            <div className="space-y-4">
              {solutions.map((solution, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-3 group-hover:translate-x-2 transition-all duration-500 hover:scale-105"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5 group-hover:text-green-600 transition-colors duration-300" />
                  <span className="text-gray-700 group-hover:text-gray-800 transition-colors duration-300">{solution}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-6 text-center shadow-lg"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-2xl mb-4">
                {benefit.icon}
              </div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h4>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PainPointsVsDreamState;