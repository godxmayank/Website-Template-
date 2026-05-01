import React from 'react';
import { GooeyText } from './ui/gooey-text-morphing';

interface GooeySectionProps {
  onBookClick?: () => void;
}

export function GooeySection({ onBookClick }: GooeySectionProps) {
  return (
    <section className="py-32 bg-[#0a0a0a] border-t border-stone-900 overflow-hidden text-center">
      <div className="container mx-auto px-6 lg:px-12">
        <div>
          <span className="text-amber-600 uppercase text-[10px] tracking-widest font-bold mb-12 block italic">Our Core Philosophy</span>
          
          <div className="h-[120px] md:h-[200px] flex items-center justify-center w-full">
            <GooeyText
              texts={["Care", "Trust", "Safety", "Excellence", "Precision", "Humanity"]}
              morphTime={1.5}
              cooldownTime={0.5}
              className="w-full"
              textClassName="text-6xl md:text-9xl font-serif text-stone-100 italic"
            />
          </div>
          
          <div className="mt-16 max-w-xl mx-auto flex flex-col items-center gap-10">
            <p className="text-stone-500 text-sm leading-relaxed uppercase tracking-[0.3em] font-bold text-[10px]">
              We believe healthcare is a dynamic evolution of science and compassion, constantly morphing to meet your specific clinical needs.
            </p>
            
            {onBookClick && (
              <button 
                onClick={onBookClick}
                className="px-10 py-4 bg-stone-900 border border-stone-800 text-stone-400 text-[10px] uppercase tracking-[0.3em] font-bold hover:border-amber-600 hover:text-amber-500 transition-all rounded-full"
              >
                Start Your Journey
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
