import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// --- Dental Testimonials Data ---
export const testimonials = [
  {
    quote:
      "I had a very severe toothache and visited Dr. Mayank for a root canal. The procedure was absolutely painless and the care I received was exceptional. Best dentist in Patna!",
    name: "Saurav Kumar",
    designation: "Root Canal Patient",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    quote:
      "Getting dental implants was a big decision for me. Dr. Mayank explained the whole process clearly. The results are permanent and look completely natural. Thank you!",
    name: "Vikash Singh",
    designation: "Dental Implant Patient",
    src: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070&auto=format&fit=crop",
  },
  {
    quote:
      "I'm extremely happy with my teeth whitening results. My smile looks much brighter and I feel more confident. The clinic is very clean and professional.",
    name: "Anjali Gupta",
    designation: "Cosmetic Dentistry Client",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop",
  },
  {
    quote:
      "Highly professional staff and Dr. Mayank is very patient. He uses the latest technology which makes the treatments very comfortable. Highly recommended for kids too.",
    name: "Rajesh Ranjan",
    designation: "Family Patient",
    src: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=1887&auto=format&fit=crop",
  },
  {
    quote:
      "The best place for braces in Bihar. Very reasonable pricing and excellent follow-up care. My alignment transformation is exactly as promised.",
    name: "Priya Sharma",
    designation: "Aligners Patient",
    src: "https://images.unsplash.com/photo-1557053910-d9eadeed1c58?q=80&w=1887&auto=format&fit=crop",
  },
];

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

// --- Main Animated Testimonials Component ---
export const AnimatedTestimonials = ({
  testimonials,
  autoplay = true,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = React.useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(handleNext, 5000);
    return () => clearInterval(interval);
  }, [autoplay, handleNext]);

  const isActive = (index: number) => index === active;

  const randomRotate = () => `${Math.floor(Math.random() * 16) - 8}deg`;

  return (
    <div 
      className="mx-auto max-w-sm px-4 py-20 font-sans antialiased md:max-w-4xl md:px-8 lg:px-12"
      role="region"
      aria-roledescription="carousel"
      aria-label="Patient Testimonials"
    >
      <div className="relative grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-20">
        {/* Image Section */}
        <div className="flex items-center justify-center" aria-hidden="true">
            <div className="relative h-80 w-full max-w-xs">
              <AnimatePresence>
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.src}
                    initial={{ opacity: 0, scale: 0.9, y: 50, rotate: randomRotate() }}
                    animate={{
                      opacity: isActive(index) ? 1 : 0.4,
                      scale: isActive(index) ? 1 : 0.9,
                      y: isActive(index) ? 0 : 20,
                      zIndex: isActive(index) ? testimonials.length : testimonials.length - Math.abs(index - active),
                      rotate: isActive(index) ? '0deg' : randomRotate(),
                    }}
                    exit={{ opacity: 0, scale: 0.9, y: -50 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="absolute inset-0 origin-bottom"
                    style={{ perspective: '1000px' }}
                  >
                    <img
                      src={testimonial.src}
                      alt={`Portrait of ${testimonial.name}`}
                      width={500}
                      height={500}
                      draggable={false}
                      className="h-full w-full rounded-2xl object-cover shadow-2xl border border-stone-800 grayscale hover:grayscale-0 transition-all"
                      onError={(e) => {
                        e.currentTarget.src = `https://placehold.co/500x500/141412/amber-600?text=${testimonial.name.charAt(0)}`;
                        e.currentTarget.onerror = null;
                      }}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
        </div>

        {/* Text and Controls Section */}
        <div className="flex flex-col justify-center py-4">
          <div 
            id="testimonial-content"
            className="flex flex-col justify-between"
            aria-live="polite"
            aria-atomic="true"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                  <div>
                      <h3 className="text-2xl font-serif text-stone-100 italic">
                          {testimonials[active].name}
                      </h3>
                      <p className="text-[10px] uppercase tracking-widest text-stone-500 font-bold mt-1">
                          {testimonials[active].designation}
                      </p>
                      <motion.p className="mt-8 text-lg font-serif text-stone-400 leading-relaxed italic">
                          "{testimonials[active].quote}"
                      </motion.p>
                  </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="sr-only" aria-live="polite">
            Testimonial {active + 1} of {testimonials.length}
          </div>

          <div className="flex gap-4 pt-12">
            <button
              onClick={handlePrev}
              type="button"
              aria-label="Previous testimonial"
              aria-controls="testimonial-content"
              className="group flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 border border-stone-800 transition-all hover:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              <ArrowLeft className="h-5 w-5 text-stone-500 transition-colors group-hover:text-amber-500" />
            </button>
            <button
              onClick={handleNext}
              type="button"
              aria-label="Next testimonial"
              aria-controls="testimonial-content"
              className="group flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 border border-stone-800 transition-all hover:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            >
              <ArrowRight className="h-5 w-5 text-stone-500 transition-colors group-hover:text-amber-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export function Component() {
  return (
    <div className="relative flex min-h-[600px] w-full items-center justify-center overflow-hidden bg-[#0a0a0a] border-y border-stone-900">
        <style>
            {`
                @keyframes animate-grid {
                    0% { background-position: 0% 50%; }
                    100% { background-position: 100% 50%; }
                }
                .animated-grid {
                    width: 200%;
                    height: 200%;
                    background-image: 
                        linear-gradient(to right, #1c1c1a 1px, transparent 1px), 
                        linear-gradient(to bottom, #1c1c1a 1px, transparent 1px);
                    background-size: 3rem 3rem;
                    animation: animate-grid 40s linear infinite alternate;
                }
            `}
        </style>
        <div className="animated-grid absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20" />
        
        <div className="z-10 w-full">
            <AnimatedTestimonials testimonials={testimonials} />
        </div>
    </div>
  );
}
