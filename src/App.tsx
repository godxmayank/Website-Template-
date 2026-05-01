import { useState } from 'react';
import { motion } from 'motion/react';
import { Hero } from './components/Hero';
import { PrismaHero } from './components/ui/prisma-hero';
import { Services } from './components/Services';
import { AnimatedTestimonials, testimonials } from './components/ui/testimonial';
import SpotlightDemo from './components/ui/spotlight-demo';
import { GooeySection } from './components/GooeySection';
import { FAQSection } from './components/FAQSection';
import { BookingSection } from './components/Sections/BookingSection';
import { VideoStudio } from './components/VideoStudio';
import { CinematicFooter } from './components/ui/motion-footer';
import { StickyButtons } from './components/StickyButtons';
import { StickyFooterBar, DesktopStickyFooter } from './components/StickyFooterBar';
import { BookingModal } from './components/BookingModal';
import { UserProfile } from './components/Profile/UserProfile';
import { DoctorProfile } from './components/DoctorProfile';
import { Calendar, User, Smile, Shield, Star, Clock, MessageSquare } from 'lucide-react';

import { TrustBar } from './components/TrustBar';
import { TransformationSlider } from './components/TransformationSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { LocationSection } from './components/LocationSection';
import { DoctorVideo } from './components/DoctorVideo';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const openBookingModal = () => setIsBookingModalOpen(true);
  const closeBookingModal = () => setIsBookingModalOpen(false);
  
  const openProfile = () => setIsProfileOpen(true);
  const closeProfile = () => setIsProfileOpen(false);

  const handleCostEstimate = () => {
    window.open('https://wa.me/919876543210?text=Hi, I want to know the cost for treatment', '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-stone-200 font-sans selection:bg-orange-500/20 selection:text-orange-500">
      {/* Sophisticated Header */}
      <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-stone-800/80">
        <div className="container mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center font-black text-xl text-black shadow-[0_0_20px_rgba(249,115,22,0.3)]">D</div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight uppercase text-white leading-none">Dr. Mayank</span>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-orange-500">Dental Care</span>
            </div>
          </div>
          
          <nav className="hidden xl:flex items-center gap-10">
            <a href="#" className="text-[11px] font-black uppercase tracking-widest text-stone-400 hover:text-orange-500 transition-colors">Home</a>
            <a href="#services" className="text-[11px] font-black uppercase tracking-widest text-stone-400 hover:text-orange-500 transition-colors">Services</a>
            <a href="#transformations" className="text-[11px] font-black uppercase tracking-widest text-stone-400 hover:text-orange-500 transition-colors">Results</a>
            <a href="#about" className="text-[11px] font-black uppercase tracking-widest text-stone-400 hover:text-orange-500 transition-colors">About</a>
            <a href="#why-choose-us" className="text-[11px] font-black uppercase tracking-widest text-stone-400 hover:text-orange-500 transition-colors">Why Us</a>
            <a href="#reviews" className="text-[11px] font-black uppercase tracking-widest text-stone-400 hover:text-orange-500 transition-colors">Reviews</a>
            <a href="#location" className="text-[11px] font-black uppercase tracking-widest text-stone-400 hover:text-orange-500 transition-colors">Location</a>
          </nav>

          <div className="hidden lg:flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="text-[9px] font-bold text-stone-500 uppercase tracking-widest">Emergency Call</span>
              <a href="tel:+919876543210" className="text-sm font-black text-white hover:text-orange-500 transition-colors">+91 98765 43210</a>
            </div>
            <button
              onClick={openBookingModal}
              className="px-8 py-3.5 bg-orange-600 text-black font-black text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-orange-500 transition-all active:scale-95 shadow-[0_0_30px_rgba(249,115,22,0.2)]"
            >
              Book Your Smile Consultation
            </button>
          </div>
          
          {/* Mobile Booking Trigger */}
          <button
            onClick={openBookingModal}
            className="lg:hidden p-2 text-stone-400 hover:text-orange-500 transition-colors"
            aria-label="Book an appointment"
          >
            <Calendar size={24} />
          </button>
        </div>
      </header>

      <main>
        <PrismaHero onBookClick={openBookingModal} />
        
        <TrustBar />

        <Services onBookClick={openBookingModal} />

        <div id="transformations">
          <TransformationSlider onBookClick={openBookingModal} />
        </div>
        
        <WhyChooseUs />
        
        <DoctorProfile />

        <DoctorVideo />

        <LocationSection />

        {/* Clinical Standards Section */}

        <section className="py-20 bg-[#0a0a0a] border-y border-stone-800/30 overflow-hidden">
          <div className="container mx-auto px-6 lg:px-12 text-center mb-24">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-orange-500 uppercase text-[11px] tracking-[0.3em] font-black mb-6 block"
            >
              Clinical Standards
            </motion.span>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-serif text-white italic font-black leading-tight"
            >
              Uncompromising Quality <br /> & Technology
            </motion.h3>
          </div>
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { icon: Shield, label: 'ISO Certified', desc: 'Global Health Standards' },
                { icon: Smile, label: 'Pain-Free Care', desc: 'Advanced Anesthesia' },
                { icon: Star, label: 'Premium Implants', desc: 'Swiss & German Quality' },
                { icon: Clock, label: 'Lifetime Support', desc: 'Comprehensive Aftercare' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  whileHover="hover"
                  viewport={{ once: true }}
                  variants={{
                    hidden: { opacity: 0, scale: 0.9 },
                    visible: { 
                      opacity: 1, 
                      scale: 1,
                      transition: { delay: i * 0.1 }
                    },
                    hover: { y: -10 }
                  }}
                  className="flex flex-col items-center gap-6 group cursor-default"
                >
                  <motion.div 
                    variants={{
                      hover: { 
                        scale: 1.1,
                        rotate: 5,
                        boxShadow: "0 0 50px rgba(249,115,22,0.4)"
                      }
                    }}
                    className="w-20 h-20 rounded-3xl bg-stone-900 border border-stone-800 flex items-center justify-center text-orange-500 group-hover:border-orange-500 transition-all duration-700 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/5 transition-colors" />
                    <motion.div
                      variants={{
                        hover: { scale: 1.2, color: "#ffffff" }
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      <item.icon size={32} />
                    </motion.div>
                  </motion.div>
                  <div className="text-center">
                    <span className="text-[11px] font-black tracking-[0.2em] uppercase text-stone-200 group-hover:text-orange-500 transition-colors block mb-1">
                      {item.label}
                    </span>
                    <span className="text-[9px] font-medium tracking-wider uppercase text-stone-600 block">
                      {item.desc}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section id="reviews" className="py-32 bg-[#0a0a0a] relative overflow-hidden">
          <div className="container mx-auto px-6 lg:px-12 mb-20 text-center relative z-10">
            <span className="text-orange-500 uppercase text-[11px] tracking-[0.3em] font-black mb-6 block italic">Success Stories</span>
            <h2 className="text-4xl lg:text-6xl font-serif text-stone-100 italic font-black leading-tight">Restoring Confidence, <br /> One Smile at a Time</h2>
          </div>
          <div className="relative z-10">
            <AnimatedTestimonials testimonials={testimonials} />
          </div>
          {/* Subtle background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none" />
        </section>
        
        <SpotlightDemo onBookClick={openBookingModal} />
        
        <GooeySection onBookClick={openBookingModal} />
        
        <FAQSection onBookClick={openBookingModal} />
        
        <BookingSection onManageClick={openProfile} />
      </main>

      <CinematicFooter onBookClick={openBookingModal} />
      
      {/* Overlays */}
      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={closeBookingModal} 
        onManageClick={openProfile}
      />
      <UserProfile isOpen={isProfileOpen} onClose={closeProfile} />
      
      {/* Lead Capture Sticky */}
      <motion.button
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        whileHover={{ scale: 1.05, x: -10 }}
        onClick={handleCostEstimate}
        className="fixed bottom-32 right-6 z-40 bg-white text-black p-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-stone-200 group"
      >
        <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-black">
          <MessageSquare size={20} />
        </div>
        <div className="flex flex-col items-start pr-2">
          <span className="text-[10px] font-black uppercase tracking-widest">Pricing Inquiry</span>
          <span className="text-[11px] font-bold text-stone-500">Get Cost Estimate</span>
        </div>
      </motion.button>

      <StickyButtons />
      <StickyFooterBar onBookClick={openBookingModal} />
      <DesktopStickyFooter onBookClick={openBookingModal} />
    </div>
  );
}
