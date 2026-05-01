import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

export function LocationSection() {
  return (
    <section id="location" className="py-32 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            <div>
              <span className="text-orange-500 uppercase text-[11px] tracking-[0.3em] font-black mb-4 block">Location & Local Trust</span>
              <h2 className="text-4xl lg:text-6xl font-serif text-white italic font-black mb-8 leading-tight">Your Trusted Clinical <br /> Center in Patna</h2>
              <p className="text-stone-400 text-lg leading-relaxed max-w-md">
                Serving the Patna community with excellence. Visit our state-of-the-art facility for premium dental care in Bihar.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-orange-500 group-hover:border-orange-500 transition-colors">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="text-white font-black text-xs uppercase tracking-widest mb-1">Our Address</h4>
                  <p className="text-stone-500 text-sm">Boring Road, Crossing, Patna, <br /> Bihar 800001, India</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-orange-500 group-hover:border-orange-500 transition-colors">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="text-white font-black text-xs uppercase tracking-widest mb-1">Working Hours</h4>
                  <p className="text-stone-500 text-sm">Mon - Sat: 10:00 AM - 8:30 PM <br /> Sun: Closed</p>
                </div>
              </div>

              <a href="tel:+919876543210" className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-orange-500 group-hover:border-orange-500 transition-colors">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="text-white font-black text-xs uppercase tracking-widest mb-1">Call Us</h4>
                  <p className="text-stone-500 text-sm font-bold group-hover:text-orange-500 transition-colors">+91 98765 43210</p>
                </div>
              </a>
            </div>

            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=Dr.+Mayank+Bhaskar+Dental+Care+Patna+Boring+Road"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-orange-500 hover:scale-105 transition-all shadow-xl shadow-white/5"
            >
              <Navigation size={16} />
              Get Directions
            </a>
          </div>

          <div className="relative aspect-square lg:aspect-video rounded-[3rem] overflow-hidden border border-stone-800 shadow-2xl">
            {/* Dark Styled Map Overlay Placeholder */}
            <div className="absolute inset-0 bg-[#141412] flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.05)_0%,transparent_70%)]" />
              <div className="text-center relative z-10">
                <div className="w-16 h-16 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto mb-4 animate-pulse">
                  <MapPin size={32} className="text-orange-500" />
                </div>
                <span className="text-stone-500 text-[10px] uppercase tracking-[0.3em] font-black">Location Map Locked</span>
              </div>
            </div>
            {/* Real Map Embed would go here - styled to dark theme */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115132.8808168!2d85.0734063!3d25.608175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5842f039b465%3A0x6690dd2e0389069d!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="absolute inset-0 w-full h-full border-0 grayscale invert brightness-90 opacity-40 hover:opacity-100 transition-opacity duration-1000"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
