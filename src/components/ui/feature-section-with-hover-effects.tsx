import { cn } from "@/lib/utils";
import { Globe, Bot, Cog, CheckCircle, ArrowRight, Sparkles, Zap } from "lucide-react";

interface Service {
  title: string;
  description: string;
  benefits: string[];
  painPoint: string;
  icon: React.ReactNode;
}

interface FeaturesSectionWithHoverEffectsProps {
  services: Service[];
}

export function FeaturesSectionWithHoverEffects({ services }: FeaturesSectionWithHoverEffectsProps) {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 relative z-10 py-10 max-w-7xl mx-auto gap-0">
      {services.map((service, index) => (
        <Feature key={service.title} {...service} index={index} scrollToContact={scrollToContact} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  benefits,
  painPoint,
  icon,
  index,
  scrollToContact,
}: Service & { index: number; scrollToContact: () => void }) => {
  return (
    <div
      className={cn(
        "flex flex-col border-r border-b py-20 px-10 relative group/feature border-gray-200/50 bg-white/60 backdrop-blur-xl hover:bg-white/90 transition-all duration-700 hover:scale-105 hover:-translate-y-2 hover:shadow-2xl overflow-hidden",
        index === 0 && "border-l border-gray-200/50 hover:shadow-blue-500/20",
        index === 1 && "hover:shadow-purple-500/20",
        index === 2 && "hover:shadow-green-500/20",
        index >= 3 && "border-b-0"
      )}
    >
      {/* Enhanced hover gradient overlay */}
      <div className="opacity-0 group-hover/feature:opacity-100 transition-all duration-700 absolute inset-0 h-full w-full bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5 pointer-events-none" />
      
      {/* Glowing border effect */}
      <div className="absolute inset-0 opacity-0 group-hover/feature:opacity-100 transition-opacity duration-700">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-xl -z-10"></div>
      </div>
      
      {/* Floating sparkles */}
      <div className="absolute top-4 right-4 opacity-0 group-hover/feature:opacity-100 transition-opacity duration-500 delay-200">
        <Sparkles className="w-4 h-4 text-blue-400 animate-spin" />
      </div>
      <div className="absolute bottom-4 left-4 opacity-0 group-hover/feature:opacity-100 transition-opacity duration-500 delay-400">
        <Zap className="w-4 h-4 text-purple-400 animate-pulse" />
      </div>

      {/* Enhanced Icon */}
      <div className="mb-8 relative z-10 text-blue-600 group-hover/feature:text-blue-700 transition-all duration-500">
        <div className="relative p-6 bg-gradient-to-br from-blue-50 to-cyan-50 group-hover/feature:from-blue-100 group-hover/feature:to-cyan-100 rounded-3xl inline-block transition-all duration-500 group-hover/feature:scale-110 group-hover/feature:rotate-3 shadow-lg group-hover/feature:shadow-xl group-hover/feature:shadow-blue-500/30">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 blur-xl opacity-0 group-hover/feature:opacity-100 transition-opacity duration-500 rounded-3xl -z-10"></div>
          {icon}
        </div>
      </div>

      {/* Enhanced Title */}
      <div className="text-2xl font-black mb-8 relative z-10">
        <div className="absolute left-0 inset-y-0 h-8 group-hover/feature:h-16 w-1 rounded-tr-full rounded-br-full bg-gray-300 group-hover/feature:bg-gradient-to-b group-hover/feature:from-blue-500 group-hover/feature:to-purple-500 transition-all duration-500 origin-center group-hover/feature:shadow-lg group-hover/feature:shadow-blue-500/50" />
        <span className="group-hover/feature:translate-x-4 transition-all duration-500 inline-block text-gray-900 pl-6 group-hover/feature:bg-gradient-to-r group-hover/feature:from-blue-600 group-hover/feature:to-purple-600 group-hover/feature:bg-clip-text group-hover/feature:text-transparent">
          {title}
        </span>
      </div>

      {/* Enhanced Pain Point Alert */}
      <div className="mb-8 p-5 bg-gradient-to-r from-red-50 to-orange-50 border border-red-200/50 rounded-2xl relative z-10 group-hover/feature:from-red-100 group-hover/feature:to-orange-100 group-hover/feature:border-red-300/70 transition-all duration-500 group-hover/feature:scale-105 group-hover/feature:shadow-lg group-hover/feature:shadow-red-500/20">
        <div className="absolute inset-0 bg-gradient-to-r from-red-400/10 to-orange-400/10 blur-xl opacity-0 group-hover/feature:opacity-100 transition-opacity duration-500 rounded-2xl -z-10"></div>
        <p className="text-red-700 font-bold text-sm relative">⚠️ {painPoint}</p>
      </div>

      {/* Enhanced Description */}
      <p className="text-gray-600 mb-10 leading-relaxed relative z-10 group-hover/feature:text-gray-700 transition-colors duration-500 font-medium">
        {description}
      </p>

      {/* Enhanced Benefits */}
      <div className="space-y-4 mb-10 relative z-10">
        {benefits.map((benefit, idx) => (
          <div 
            key={idx} 
            className="flex items-center space-x-4 group-hover/feature:translate-x-2 transition-all duration-500 hover:scale-105" 
            style={{ transitionDelay: `${idx * 100}ms` }}
          >
            <div className="relative">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 group-hover/feature:text-green-700 transition-all duration-300 group-hover/feature:scale-110" />
              <div className="absolute inset-0 bg-green-400/30 blur-lg opacity-0 group-hover/feature:opacity-100 transition-opacity duration-300 rounded-full -z-10"></div>
            </div>
            <span className="text-gray-600 group-hover/feature:text-gray-800 transition-colors duration-300 font-medium">{benefit}</span>
          </div>
        ))}
      </div>

      {/* Enhanced CTA Button */}
      <button 
        onClick={scrollToContact}
        className="w-full group/btn relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 relative z-10 shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-purple-500/40 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/50 to-purple-400/50 blur-xl opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 -z-10"></div>
        <span className="relative flex items-center justify-center space-x-3">
          <span>Get Started Today</span>
          <ArrowRight className="w-6 h-6 group-hover/btn:translate-x-2 group-hover/btn:scale-110 transition-all duration-300" />
        </span>
      </button>
    </div>
  );
};