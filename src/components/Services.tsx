import { Stethoscope, Activity, Heart, Sparkles, ShieldCheck, Layers, ArrowRight, Crown, Smile, Waves, Star, Shield } from 'lucide-react';
import { motion } from 'motion/react';

const SERVICES = [
  {
    title: 'Teeth Whitening',
    description: 'Advanced laser whitening for professional results and a brilliant smile.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Root Canal',
    description: 'Expert therapy using state-of-the-art diagnostic imaging for pain-free relief.',
    icon: Activity,
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Dental Implants',
    description: 'Permanent solution for missing teeth with precision Swiss and German quality.',
    icon: ShieldCheck,
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Braces & Aligners',
    description: 'Clear Invisalign and aesthetic braces tailored for discreet smile correction.',
    icon: Layers,
    image: 'https://images.unsplash.com/photo-1633511090164-b43840ea1607?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Bespoke smile makeovers including veneers for aesthetic dental excellence.',
    icon: Star,
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'General checkup',
    description: 'Comprehensive dental exams and hygiene for long-term oral wellness.',
    icon: Stethoscope,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Dental Crowns',
    description: 'Premium restorations to restore full function and natural tooth appearance.',
    icon: Crown,
    image: 'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Pediatric Care',
    description: 'Compassionate and gentle dental care for children in a warm environment.',
    icon: Smile,
    image: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Gum Treatment',
    description: 'Advanced periodontal care to treat disease and maintain healthy support.',
    icon: Shield,
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop',
  }
];

interface ServicesProps {
  onBookClick: () => void;
}

export function Services({ onBookClick }: ServicesProps) {
  return (
    <section id="services" className="py-32 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-12 mb-20">
        <span className="text-orange-500 uppercase text-[11px] tracking-[0.3em] font-black border-l-2 border-orange-500 pl-4 mb-6 inline-block">Our Specializations</span>
        <h2 className="text-4xl lg:text-6xl font-serif text-stone-100 mb-8 italic font-black leading-tight">Advanced Clinical Care</h2>
        <p className="text-stone-400 max-w-2xl leading-relaxed text-lg font-medium">
          A wide range of treatments tailored to your needs. We combine the latest technology 
          with compassionate dental expertise to deliver exceptional results.
        </p>
      </div>

      <div className="container mx-auto px-6 lg:px-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-stone-800 hover:border-orange-500/50 transition-all duration-500 cursor-pointer shadow-2xl"
            onClick={onBookClick}
          >
            {/* Background Image */}
            <img 
              src={service.image} 
              alt={service.title}
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-95 group-hover:scale-110 transition-all duration-1000 ease-out"
              referrerPolicy="no-referrer"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />
            
            {/* Hover Shadow Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shadow-[inset_0_0_100px_rgba(249,115,22,0.15)] transition-opacity duration-700 pointer-events-none" />

            {/* Content Container */}
            <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-start gap-4 transform group-hover:-translate-y-2 transition-transform duration-500">
              {/* Icon above Title */}
              <div className="w-12 h-12 rounded-xl bg-orange-600/20 border border-orange-500/30 backdrop-blur-md flex items-center justify-center text-orange-500 group-hover:bg-orange-600 group-hover:text-black transition-all duration-500">
                <service.icon size={22} />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-serif text-white italic font-black leading-tight tracking-tight">
                  {service.title}
                </h3>
                <p className="text-stone-400 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700 font-medium max-w-[240px]">
                  {service.description}
                </p>
              </div>

              {/* Action Button */}
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-black text-white group-hover:text-orange-500 transition-colors pt-2">
                Learn More
                <div className="w-8 h-px bg-stone-700 group-hover:bg-orange-500 group-hover:w-12 transition-all duration-500" />
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-500" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 lg:px-12 mt-16 text-center">
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          onClick={onBookClick}
          className="px-12 py-5 bg-orange-600 text-black font-black uppercase tracking-[0.3em] text-[10px] hover:bg-orange-500 transition-all active:scale-95 shadow-[0_0_50px_rgba(249,115,22,0.2)] rounded-full"
          aria-label="Book an appointment after viewing services"
        >
          Book Your Appointment
        </motion.button>
      </div>
    </section>
  );
}
