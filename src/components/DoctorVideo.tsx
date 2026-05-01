import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Award, Users, X, AlertCircle } from 'lucide-react';

export function DoctorVideo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Official Introduction Video ID
  const VIDEO_ID = "dQw4w9WgXcQ"; 
  const THUMBNAIL_URL = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop";

  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="aspect-video rounded-[3rem] overflow-hidden border border-stone-800 shadow-2xl relative cursor-pointer"
                 onClick={() => setIsPlaying(true)}>
              <img 
                src={THUMBNAIL_URL} 
                className="w-full h-full object-cover brightness-75 group-hover:scale-105 transition-transform duration-1000"
                alt="Dr. Mayank Bhaskar Clinic"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-24 h-24 rounded-full bg-orange-500 flex items-center justify-center text-black shadow-[0_0_50px_rgba(249,115,22,0.4)] ring-8 ring-orange-500/20"
                >
                  <Play fill="currentColor" size={32} />
                </motion.div>
              </div>
              
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl hidden md:block">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-black text-xs uppercase tracking-widest mb-1 italic">Personal Introduction</h4>
                    <p className="text-stone-400 text-[10px] uppercase font-bold tracking-[0.2em]">Quality Care Philosophy</p>
                  </div>
                  <div className="flex items-center gap-2 text-orange-500 text-[10px] font-black uppercase tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                    Watch Now
                  </div>
                </div>
              </div>
            </div>
            
            {/* Visual accents */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l-2 border-b-2 border-orange-500/20 pointer-events-none rounded-bl-3xl" />
          </div>

          <div className="space-y-10">
            <div>
              <span className="text-orange-500 uppercase text-[11px] tracking-[0.3em] font-black mb-6 block">The Founder</span>
              <h2 className="text-4xl lg:text-6xl font-serif text-white italic font-black mb-6 leading-tight">Meet Dr. <br /> Mayank Bhaskar</h2>
              <p className="text-stone-400 text-lg leading-relaxed max-w-md">
                "My mission is to combine Swiss clinical precision with a gentle, patient-first approach. We don't just treat teeth; we restore confidence."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-orange-500">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-white font-black text-sm uppercase tracking-tighter">10+ Years</h4>
                  <p className="text-stone-500 text-[10px] uppercase tracking-widest font-bold">Clinical Experience</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-orange-500">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="text-white font-black text-sm uppercase tracking-tighter">5000+ Cases</h4>
                  <p className="text-stone-500 text-[10px] uppercase tracking-widest font-bold">Patients Treated</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-stone-800 flex items-center justify-center text-[10px] font-black text-white overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="Patient" />
                  </div>
                ))}
              </div>
              <div className="text-stone-500 text-[10px] uppercase tracking-widest font-bold">
                Joined by <span className="text-white">Recent Patients</span> this week
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Video Modal */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-md"
            onClick={() => setIsPlaying(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl aspect-video bg-stone-900 rounded-[2rem] overflow-hidden shadow-[0_0_100px_rgba(249,115,22,0.1)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setIsPlaying(false)}
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md transition-colors"
              >
                <X size={24} />
              </button>

              {!hasError ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${VIDEO_ID}`}
                  title="Doctor Introduction"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onError={() => setHasError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <AlertCircle size={48} className="text-orange-500" />
                  <h3 className="text-2xl font-serif text-white italic font-black">Video Unavailable</h3>
                  <p className="text-stone-400 max-w-xs">We couldn't load the introduction video. Please try again later or visit us in person.</p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
