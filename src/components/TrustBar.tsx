import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const REVIEWS = [
  "Pain-free treatment, highly recommended",
  "Best dentist in Patna. Very professional.",
  "Modern clinic with amazing staff!"
];

export function TrustBar() {
  return (
    <div className="bg-[#0d0d0c] border-y border-stone-800/30 py-6 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-orange-500 text-orange-500" />
            ))}
          </div>
          <div className="h-8 w-px bg-stone-800 hidden md:block" />
          <div className="flex flex-col">
            <span className="text-white font-black text-lg leading-none">4.8/5 Rating</span>
            <span className="text-stone-500 text-[10px] uppercase tracking-widest font-bold mt-1">500+ Verified Google Reviews</span>
          </div>
        </div>

        <div className="flex-1 max-w-2xl overflow-hidden relative">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex items-center gap-12 whitespace-nowrap"
          >
            {[...REVIEWS, ...REVIEWS, ...REVIEWS].map((text, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500/30" />
                <span className="text-stone-400 italic font-serif text-sm">"{text}"</span>
              </div>
            ))}
          </motion.div>
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#0d0d0c] to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#0d0d0c] to-transparent z-10" />
        </div>

        <button className="flex items-center gap-3 group">
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center p-1.5 group-hover:bg-orange-500 transition-colors">
            <svg viewBox="0 0 24 24" className="w-full h-full fill-white group-hover:fill-black">
              <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.908 4.152-1.24 1.24-3.152 2.508-6.932 2.508-6.192 0-11-5.008-11-11.2s4.808-11.2 11-11.2c3.352 0 5.792 1.32 7.512 2.952l2.312-2.312c-2.08-2.04-5.132-3.64-9.824-3.64-8.732 0-16 7.152-16 16.112s7.268 16.112 16 16.112c4.712 0 8.248-1.552 10.972-4.408 2.824-2.824 3.712-6.8 3.712-10.224 0-.96-.08-1.84-.24-2.672h-14.444z" />
            </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-stone-500 group-hover:text-orange-500 transition-colors">Read All Reviews</span>
        </button>
      </div>
    </div>
  );
}
