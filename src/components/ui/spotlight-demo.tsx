import React from "react";
import { GlowCard } from "./spotlight-card";
import { Shield, Sparkles, Clock, Globe } from "lucide-react";

interface SpotlightDemoProps {
  onBookClick?: () => void;
}

export default function SpotlightDemo({ onBookClick }: SpotlightDemoProps) {
  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Painless Care",
      description: "Advanced local anesthesia and precision clinical techniques ensure a 100% painless experience."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Aesthetic Mastery",
      description: "Specialized in natural-looking veneers and clinical whitening for a perfect, confident smile."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Precision Timing",
      description: "We value your schedule. Zero-wait policy ensures your consultation begins exactly on time."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Standards",
      description: "Using world-class ISO certified dental materials and the latest international clinical protocols."
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-[#0a0a0a] border-t border-stone-900">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-16 text-center">
          <span className="text-orange-500 uppercase text-[10px] tracking-widest font-black mb-4 block italic">Clinical Foundation</span>
          <h2 className="text-4xl lg:text-5xl font-serif text-stone-100 italic">Why Dr. Mayank?</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <GlowCard 
              key={index} 
              glowColor="orange" 
              customSize 
              className="h-full border-stone-800/50 bg-stone-900/20"
            >
              <div className="flex flex-col h-full gap-6 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-orange-600/5 border border-orange-600/20 flex items-center justify-center shadow-lg text-orange-500">
                  {feature.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-serif text-stone-100 italic">{feature.title}</h3>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>

        {onBookClick && (
          <div className="mt-20 text-center">
            <button 
              onClick={onBookClick}
              className="px-12 py-5 bg-orange-600 text-black text-[10px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-orange-500 transition-all active:scale-95 shadow-[0_0_50px_rgba(249,115,22,0.2)]"
            >
              Experience Clinical Excellence — Book Now
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
