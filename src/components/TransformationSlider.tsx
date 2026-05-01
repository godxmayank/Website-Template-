import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { LightningSplit } from './ui/lightning-split';

const TRANSFORMATIONS = [
  {
    title: "Professional Teeth Whitening",
    desc: "Achieve a brighter, more confident smile with our advanced stain removal technology.",
    duration: "1 Session Results",
    before: "https://images.unsplash.com/photo-1559757175-570098df3536?q=80&w=1200&auto=format&fit=crop", 
    after: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Invisalign Alignment",
    desc: "Modern orthodontic solution for a perfectly straight smile without traditional braces.",
    duration: "14 Month Transformation",
    before: "https://images.unsplash.com/photo-1507089947368-19c1ac975141?q=80&w=1200&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1200&auto=format&fit=crop",
  }
];

interface TransformationSliderProps {
  onBookClick?: () => void;
}

export function TransformationSlider({ onBookClick }: TransformationSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="py-32 bg-[#0a0a0a] overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 text-center mb-16">
        <span className="text-orange-500 uppercase text-[11px] tracking-[0.3em] font-black mb-4 block">Proven Results</span>
        <h2 className="text-4xl lg:text-7xl font-serif text-white italic font-black leading-tight">Patient Transformations</h2>
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        <div className="relative aspect-video lg:aspect-[21/9] rounded-[3rem] overflow-hidden border border-stone-800 bg-stone-900 shadow-[0_0_100px_rgba(0,0,0,0.5)] group max-w-6xl mx-auto">
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <LightningSplit 
                leftComponent={
                  <div className="relative w-full h-full">
                    <img 
                      src={TRANSFORMATIONS[currentIndex].before} 
                      className="absolute inset-0 w-full h-full object-cover grayscale-[0.1] brightness-[0.85]"
                      alt="Before"
                    />
                    <div className="absolute bottom-10 left-10 z-30">
                      <span className="bg-black/60 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 text-[10px] uppercase tracking-[0.3em] font-black text-white shadow-2xl">
                        Before
                      </span>
                    </div>
                  </div>
                }
                rightComponent={
                  <div className="relative w-full h-full">
                    <img 
                      src={TRANSFORMATIONS[currentIndex].after} 
                      className="absolute inset-0 w-full h-full object-cover"
                      alt="After"
                    />
                    <div className="absolute bottom-10 right-10 z-30">
                      <span className="bg-orange-500 px-6 py-2 rounded-full text-[10px] uppercase tracking-[0.3em] font-black text-black shadow-2xl">
                        After
                      </span>
                    </div>
                  </div>
                }
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center space-y-10">
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-12">
               <button 
                onClick={() => setCurrentIndex(prev => (prev === 0 ? TRANSFORMATIONS.length - 1 : prev - 1))}
                className="w-14 h-14 rounded-full border border-stone-800 flex items-center justify-center text-white hover:border-orange-500 hover:text-orange-500 transition-all bg-stone-900/50 hover:bg-stone-900"
              >
                <ChevronLeft size={24} />
              </button>
              
              <div className="space-y-1">
                <h3 className="text-3xl lg:text-4xl font-serif text-white italic font-black">
                  {TRANSFORMATIONS[currentIndex].title}
                </h3>
                <p className="text-stone-500 text-[11px] uppercase tracking-[0.4em] font-bold">
                  {TRANSFORMATIONS[currentIndex].duration}
                </p>
              </div>

              <button 
                onClick={() => setCurrentIndex(prev => (prev === TRANSFORMATIONS.length - 1 ? 0 : prev + 1))}
                className="w-14 h-14 rounded-full border border-stone-800 flex items-center justify-center text-white hover:border-orange-500 hover:text-orange-500 transition-all bg-stone-900/50 hover:bg-stone-900"
              >
                <ChevronRight size={24} />
              </button>
            </div>
            <p className="text-stone-400 text-sm max-w-md mx-auto leading-relaxed">
              {TRANSFORMATIONS[currentIndex].desc}
            </p>
          </div>

          <button 
            onClick={onBookClick}
            className="group relative px-14 py-6 bg-orange-500 text-black text-[11px] font-black uppercase tracking-[0.3em] rounded-full hover:bg-white transition-all shadow-[0_20px_50px_rgba(249,115,22,0.2)] active:scale-95">
            Book Your Smile Transformation
            <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          </button>
        </div>
      </div>
    </section>
  );
}

