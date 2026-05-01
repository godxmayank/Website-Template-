import { motion } from 'motion/react';
import { Shield, Sparkles, Clock, Star, Users } from 'lucide-react';

const REASONS = [
  {
    icon: Shield,
    title: "Pain-Free Procedures",
    desc: "Advanced anesthesia and gentle techniques for absolute comfort."
  },
  {
    icon: Sparkles,
    title: "Advanced Technology",
    desc: "Precision diagnostics and treatment with Swiss & German tech."
  },
  {
    icon: Clock,
    title: "Same-Day Care",
    desc: "Emergency slots and rapid transformation sessions available."
  },
  {
    icon: Users,
    title: "Personalized Care",
    desc: "Bespoke treatment plans tailored to your facial structure."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-32 bg-[#0d0d0c] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-[#0a0a0a] to-transparent" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-24">
          <span className="text-orange-500 uppercase text-[11px] tracking-[0.3em] font-black mb-6 block">The Difference</span>
          <h2 className="text-4xl lg:text-6xl font-serif text-white italic font-black leading-tight">Why Patients <br /> Choose Us</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REASONS.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-stone-900/50 border border-stone-800 p-8 rounded-[2rem] hover:border-orange-500/30 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-orange-500 mb-8 group-hover:bg-orange-500 group-hover:text-black transition-all duration-500">
                <item.icon size={24} />
              </div>
              <h3 className="text-xl font-serif text-white italic font-black mb-4">{item.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-300 transition-colors">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
