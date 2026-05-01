import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Phone, Users, Award, ShieldCheck, Cpu, CheckCircle2 } from "lucide-react";
import React, { useState } from "react";

const TRUST_INDICATORS = [
  { icon: Users, label: "5000+", sublabel: "Happy Patients" },
  { icon: Award, label: "10+", sublabel: "Years Experience" },
  { icon: ShieldCheck, label: "BDS, MDS", sublabel: "Certified" },
  { icon: Cpu, label: "Advanced", sublabel: "Technology" },
];

interface PrismaHeroProps {
  onBookClick?: () => void;
}

const Tooltip = ({ text, children }: { text: string; children: React.ReactNode }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-4 py-2 bg-stone-900/90 border border-stone-800 backdrop-blur-md rounded-xl text-[9px] font-black text-orange-500 uppercase tracking-[0.2em] shadow-2xl whitespace-nowrap z-50 pointer-events-none"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-stone-900 border-r border-b border-stone-800 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const PrismaHero = ({ onBookClick }: PrismaHeroProps) => {
  const [fetchingNews, setFetchingNews] = useState(false);

  const handleViewCases = () => {
    document.getElementById('transformations')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] w-full bg-[#0a0a0a] flex items-center overflow-hidden">
      {/* Background radial gradient for depth */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(249,115,22,0.05)_0%,transparent_50%)] pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-center gap-16">
          
          {/* Left Content Column */}
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <span className="text-orange-500 uppercase text-[10px] tracking-[0.4em] font-black italic flex items-center gap-2">
                <span className="w-8 h-px bg-orange-500" />
                Your Smile, Our Expertise
              </span>
              <h1 className="text-5xl lg:text-8xl font-serif text-white italic leading-[1.05] tracking-tight font-black">
                Advanced Dental Care <br />
                for a <span className="text-orange-500 not-italic font-sans font-black tracking-tighter uppercase text-[0.8em]">Healthy Smile</span>
              </h1>
              <p className="text-stone-400 text-base lg:text-lg max-w-lg leading-relaxed font-medium">
                Expert dental treatments with compassion and care. Using the latest clinical 
                advancements to ensure your comfort and long-term oral health. Trusted by 5000+ happy patients.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-wrap gap-4 items-center">
                <Tooltip text="Schedule your consultation">
                  <motion.button
                    whileHover={{ 
                      scale: 1.03, 
                      boxShadow: "0 0 50px rgba(249,115,22,0.5)",
                      backgroundColor: "rgb(251, 146, 60)" 
                    }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onBookClick}
                    aria-label="Book an appointment"
                    className="group flex items-center gap-3 bg-orange-600 text-black px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest transition-colors shadow-[0_0_40px_rgba(249,115,22,0.2)]"
                  >
                    Book Your Smile Consultation
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Tooltip>
                
                <div className="flex flex-col">
                  <span className="text-orange-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                    Next Slot: Today, 6:30 PM
                  </span>
                  <span className="text-stone-500 text-[9px] uppercase tracking-widest font-bold mt-1">Limited availability this week</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-8 items-center pt-2">
                <Tooltip text="Get instant support">
                  <motion.a
                    whileHover={{ 
                      scale: 1.03,
                      boxShadow: "0 0 30px rgba(249,115,22,0.1)",
                      borderColor: "rgba(249, 115, 22, 0.3)"
                    }}
                    whileTap={{ scale: 0.97 }}
                    href="https://wa.me/+919876543210"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="flex items-center gap-3 border border-stone-800 text-stone-300 px-6 py-3.5 rounded-full font-black text-[10px] uppercase tracking-widest hover:text-orange-500 transition-all bg-stone-900/50"
                  >
                    <Phone size={14} />
                    Consult on WhatsApp
                  </motion.a>
                </Tooltip>

                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-fit flex items-center gap-3 text-stone-400 hover:text-orange-500 text-[10px] uppercase font-black tracking-[0.2em] transition-all group"
                >
                  <div className="w-8 h-px bg-stone-800 group-hover:bg-orange-500 group-hover:w-12 transition-all duration-500" />
                  View Patient Cases
                </button>
              </div>
            </motion.div>

            {/* Trust Indicators Grid */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-stone-900"
            >
              {TRUST_INDICATORS.map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-orange-500">
                    <item.icon size={20} strokeWidth={2.5} />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-white font-black text-sm uppercase tracking-tighter">{item.label}</div>
                    <div className="text-stone-500 text-[10px] uppercase font-bold tracking-widest">{item.sublabel}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-stone-800 shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop"
                alt="Modern dental treatment showing a relaxed patient and professional dentist" 
                className="w-full h-full object-cover brightness-95 grayscale-[0.1] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-out"
                referrerPolicy="no-referrer"
              />
              {/* Overlays for premium feel and readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent opacity-40 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[3rem]" />
            </div>

            {/* Floating Info card */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-stone-900 border border-stone-800 p-6 rounded-3xl shadow-2xl backdrop-blur-xl max-w-[240px]"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-black">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-stone-100 text-[10px] font-black uppercase tracking-widest">ISO Certified</span>
              </div>
              <p className="text-stone-400 text-[11px] leading-relaxed italic">
                "Our technology ensures 100% painless root canal treatments."
              </p>
            </motion.div>

            {/* Decorative circles */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-orange-600/10 blur-[100px] rounded-full pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export { PrismaHero };
