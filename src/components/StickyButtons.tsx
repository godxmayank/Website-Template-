import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export function StickyButtons() {
  return (
    <div className="fixed bottom-24 sm:bottom-20 left-0 right-0 px-8 pointer-events-none z-40 flex justify-between items-center sm:block">
      {/* Phone Button - Bottom Left */}
      <motion.a
        href="tel:+910000000000"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto sm:fixed sm:bottom-20 sm:left-8 flex items-center gap-4 bg-stone-900 border border-stone-800 p-2 pr-6 rounded-full shadow-2xl hover:border-orange-600 transition-all group outline-none focus:ring-2 focus:ring-orange-500/50"
        aria-label="Emergency Call"
      >
        <div className="w-10 h-10 bg-orange-600 text-black rounded-full flex items-center justify-center shadow-lg">
          <Phone size={18} fill="currentColor" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-stone-500 font-bold leading-none mb-1">Emergency</span>
          <span className="text-xs text-stone-200 group-hover:text-orange-500 transition-colors font-mono tracking-tighter">+91 000 000 0000</span>
        </div>
      </motion.a>

      {/* WhatsApp Button - Bottom Right */}
      <motion.a
        href="https://wa.me/+910000000000"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto sm:fixed sm:bottom-20 sm:right-8 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl transform transition-transform outline-none focus:ring-4 focus:ring-green-400/50"
        aria-label="WhatsApp Booking"
      >
        <MessageCircle size={28} fill="currentColor" />
      </motion.a>
    </div>
  );
}
