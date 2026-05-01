import { motion } from 'motion/react';
import { Home, Stethoscope, Calendar, Phone } from 'lucide-react';
import { cn } from '../lib/utils';

interface StickyFooterBarProps {
  onBookClick: () => void;
}

export function StickyFooterBar({ onBookClick }: StickyFooterBarProps) {
  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-4 pointer-events-none md:hidden"
    >
      <div className="mx-auto max-w-md w-full bg-stone-900/90 backdrop-blur-xl border border-stone-800 rounded-2xl shadow-2xl pointer-events-auto overflow-hidden">
        <div className="flex items-center justify-around p-2">
          <a 
            href="#" 
            className="flex flex-col items-center gap-1 p-2 text-stone-500 hover:text-amber-500 transition-colors"
            aria-label="Home"
          >
            <Home size={18} />
            <span className="text-[10px] uppercase tracking-widest font-bold">Home</span>
          </a>
          
          <a 
            href="#services" 
            className="flex flex-col items-center gap-1 p-2 text-stone-500 hover:text-amber-500 transition-colors"
            aria-label="Services"
          >
            <Stethoscope size={18} />
            <span className="text-[10px] uppercase tracking-widest font-bold">Care</span>
          </a>

          <button 
            onClick={onBookClick}
            className="flex flex-col items-center gap-1 p-2 text-amber-500"
            aria-label="Book Appointment"
          >
            <div className="bg-amber-600 text-stone-950 p-2 rounded-lg -mt-6 shadow-lg shadow-amber-900/20 border-2 border-[#0a0a0a]">
              <Calendar size={20} />
            </div>
            <span className="text-[10px] uppercase tracking-widest font-bold mt-1">Book</span>
          </button>

          <a 
            href="tel:+1234567890" 
            className="flex flex-col items-center gap-1 p-2 text-stone-500 hover:text-amber-500 transition-colors"
            aria-label="Call"
          >
            <Phone size={18} />
            <span className="text-[10px] uppercase tracking-widest font-bold">Call</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

// Full-width version for Desktop (optional, but requested as "sticky footer")
export function DesktopStickyFooter({ onBookClick }: StickyFooterBarProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="hidden md:block fixed bottom-0 left-0 right-0 z-30 bg-[#0a0a0a]/60 backdrop-blur-md border-t border-stone-800/50 pointer-events-none"
    >
      <div className="container mx-auto px-12 h-12 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-stone-500 font-bold pointer-events-auto">
        <div className="flex gap-8">
          <a href="#" className="hover:text-amber-500 transition-colors uppercase">Nav: Home</a>
          <a href="#services" className="hover:text-amber-500 transition-colors uppercase">Treatments</a>
          <a href="tel:+1234567890" className="hover:text-amber-500 transition-colors font-mono tracking-tighter normal-case font-medium">+1 (234) 567 890</a>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => document.getElementById('transformations')?.scrollIntoView({ behavior: 'smooth' })}
            className="hover:text-orange-500 transition-colors uppercase"
          >
            Proof: Case Studies
          </button>
          <span className="italic text-stone-600 normal-case tracking-normal font-serif">Clinical Excellence Since 2012</span>
          <button 
            onClick={onBookClick}
            className="text-orange-600 hover:text-orange-500 transition-colors"
          >
            Secure Your Session
          </button>
        </div>
      </div>
    </motion.div>
  );
}
