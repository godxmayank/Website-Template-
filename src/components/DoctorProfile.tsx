import { motion } from 'framer-motion';
import { Award, BookOpen, Clock, Star } from 'lucide-react';

export function DoctorProfile() {
  return (
    <section id="about" className="py-24 bg-[#0d0d0c] overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-orange-600 rounded-3xl rotate-6 opacity-20" />
              <div className="absolute inset-0 bg-stone-900 rounded-3xl" />
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800"
                alt="Dr. Mayank Bhaskar"
                className="absolute inset-0 w-full h-full object-cover rounded-3xl border border-stone-800 grayscale-[0.5] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Trust badge */}
              <div className="absolute -bottom-6 -right-6 bg-orange-600 text-black p-6 rounded-2xl shadow-2xl">
                <div className="text-3xl font-black leading-none mb-1">10+</div>
                <div className="text-[10px] uppercase font-black tracking-widest leading-none">Years Exp.</div>
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-orange-500 uppercase text-[10px] tracking-[0.4em] font-black italic flex items-center gap-2">
                Expert Clinician
              </span>
              <h2 className="text-4xl lg:text-7xl font-serif text-white italic font-black leading-tight">
                Dr. Mayank Bhaskar
              </h2>
              <div className="flex items-center gap-4 text-orange-500 font-bold text-[10px] uppercase tracking-[0.2em] bg-orange-600/10 w-fit px-6 py-2.5 rounded-full border border-orange-600/20">
                <span>BDS, MDS Oral Surgery</span>
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                <span>Specialist Dentist</span>
              </div>
            </div>

            <p className="text-stone-400 text-lg leading-[1.7] italic font-medium">
              "My mission is to transform the dental experience through pain-free excellence 
              and clinical precision. We don't just treat teeth; we restore confidence through 
              personalized aesthetic transformations."
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: Award, title: 'BDS, MDS Certified', desc: 'Masters in Aesthetic Dentistry' },
                { icon: Clock, title: '10+ Years Experience', desc: 'Expertise in Complex Surgeries' },
                { icon: BookOpen, title: 'Research Faculty', desc: 'Published Clinical Researcher' },
                { icon: Star, title: 'Top Rated', desc: '500+ Organic Patient Reviews' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-[#141412] border border-stone-800 rounded-2xl hover:border-orange-500/30 transition-all">
                  <div className="mt-1 text-orange-500">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-stone-100 text-xs font-bold uppercase tracking-tight">{item.title}</h4>
                    <p className="text-stone-500 text-[10px] uppercase tracking-widest font-medium mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="px-10 py-4 bg-transparent border border-orange-600 text-orange-500 text-[10px] font-black uppercase tracking-[0.2em] rounded-full hover:bg-orange-600 hover:text-black transition-all">
              Learn More About Doctor
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
