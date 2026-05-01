import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-[#0a0a0a] overflow-hidden">
      {/* Subtle organic shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-amber-900/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-stone-900/20 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center text-center lg:text-left lg:items-start lg:grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-amber-600 uppercase text-xs tracking-[0.3em] font-semibold mb-6 block">Care Delivery Redefined</span>
          <h1 className="text-5xl lg:text-7xl font-serif leading-[1.1] text-stone-100 mb-8">
            Restore Your <br />
            <span className="italic text-stone-400">Natural Wellness</span>
          </h1>
          <p className="text-lg text-stone-400 max-w-md mb-10 leading-relaxed">
            Bespoke clinical treatments designed for lasting results. 
            Advanced technology meets expert medical care in a refined environment.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button
              onClick={onBookClick}
              className="w-full sm:w-auto px-10 py-4 bg-amber-600 text-stone-950 font-bold uppercase tracking-widest text-xs hover:bg-amber-500 transition-all active:scale-95"
              aria-label="Book an appointment now"
            >
              Book Your Smile Consultation
            </button>
            <a 
              href="#services" 
              className="text-stone-500 text-xs uppercase tracking-widest font-bold flex items-center gap-2 hover:text-amber-500 transition-colors py-2"
            >
              Our Treatments
              <ArrowRight size={14} />
            </a>
          </div>
          
          <div className="mt-16 flex items-center gap-4 text-[10px] uppercase tracking-widest text-stone-500">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-sm border border-stone-800 bg-stone-900 overflow-hidden">
                  <img 
                    src={`https://i.pravatar.cc/100?img=${i + 20}`} 
                    alt="Satisfied Patient"
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
            <p>Rated <span className="text-amber-500 font-mono">4.9/5</span> by over 2k clients</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden lg:block relative"
        >
          <div className="relative w-full aspect-[4/5] max-w-md mx-auto">
             <div className="absolute inset-0 border border-stone-800 rounded-lg bg-[#141412] flex items-center justify-center p-12">
                <div className="w-full h-full border border-stone-800/50 flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-600/5 via-transparent to-transparent" />
                   <div className="text-center relative z-10">
                      <span className="text-[150px] font-serif text-stone-900 leading-none select-none">V</span>
                   </div>
                </div>
                
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-8 -left-8 bg-stone-950 border border-stone-800 p-6 rounded-lg shadow-2xl"
                >
                  <p className="text-sm font-serif text-stone-200">Excellence in Care</p>
                  <p className="text-[10px] uppercase tracking-widest text-stone-500 mt-1">Verified Clinical Group</p>
                </motion.div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
