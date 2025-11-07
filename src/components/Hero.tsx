import React from 'react';
import { ArrowRight, Play, Star, Users, Zap } from 'lucide-react';

interface HeroProps {
  onOpenContactModal: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenContactModal }) => {

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="text-left">
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 mt-8 leading-tight">
              Find clients even after 6 p.m with
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"> AI-Powered </span>
              Automation
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
              No more losing clients. Our AI assistants and automation systems capture every lead, serve customers 24/7, and grow your revenue.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button 
                onClick={onOpenContactModal}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-2 hover:bg-gray-50">
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="ml-2">4.9/5 rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Tailored to your needs</span>
              </div>
              <div className="flex items-center space-x-2 text-green-600 font-semibold">
                <span>🎯 Free 14 day trial - Cancel anytime</span>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image/Demo */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
              {/* Mock Chat Interface */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3 pb-4 border-b border-gray-200">
                  <img 
                    src="/20250807_2355_Closeup with Bright Background_remix_01k23x1xc1ffsbwgcmbfb1zdzq.png" 
                    alt="Clara - AI Assistant" 
                    className="w-10 h-10 rounded-full object-cover border-2 border-blue-200"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">Clara</h3>
                    <p className="text-sm text-green-600">● Online 24/7</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-xs">
                      <p className="text-sm text-gray-800">Hi! How can I help you today?</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <div className="bg-blue-600 text-white rounded-lg px-4 py-2 max-w-xs">
                      <p className="text-sm">I need help with pricing</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-xs">
                      <p className="text-sm text-gray-800">I'd be happy to help! Our pricing varies depending on the situation.</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-start">
                    <div className="bg-gray-100 rounded-lg px-4 py-2 max-w-xs">
                      <p className="text-sm text-gray-800">Why don't you tell me more about your situation so I can help you out?</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <div className="bg-blue-600 text-white rounded-lg px-4 py-2 max-w-xs overflow-hidden">
                      <p className="text-sm">I'm trying to build...</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 relative overflow-hidden">
                  {/* Gradient overlay to simulate message being cut off */}
                  <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Response time: Instant</span>
                    <span>Available: 24/7</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
              24/7 Active
            </div>
            <div className="absolute -bottom-4 -left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
              Instant Response
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;