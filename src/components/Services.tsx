import React from 'react';
import { Bot, Globe, Cog, ArrowRight, CheckCircle, Zap, Clock, DollarSign } from 'lucide-react';

interface ServicesProps {
  onOpenContactModal: () => void;
}

const Services: React.FC<ServicesProps> = ({ onOpenContactModal }) => {

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Small CTA Section */}
        <div className="max-w-md mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
            <p className="text-lg mb-4 leading-relaxed">
              Start your <strong>14-day free trial</strong> with cancel anytime so you can see how our system works. If it's bringing you money you can keep it and if you feel like it's not for you - you can cancel anytime.
            </p>
            <button 
              onClick={onOpenContactModal}
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <button 
            onClick={onOpenContactModal}
            className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg transition-all duration-200 transform hover:scale-105 inline-flex items-center space-x-2"
          >
            <span>Get Started Today</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;