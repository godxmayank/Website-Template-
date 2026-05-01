import { Calendar, Facebook, Twitter, Instagram, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onBookClick: () => void;
}

export function Footer({ onBookClick }: FooterProps) {
  return (
    <footer className="bg-[#0a0a0a] border-t border-stone-800/50">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center font-serif text-lg font-bold text-white">V</div>
              <span className="text-xl font-serif tracking-widest uppercase font-medium text-stone-100">CareSync</span>
            </div>
            <p className="text-stone-500 text-xs leading-relaxed uppercase tracking-widest">
              Premier healthcare booking. Clinical excellence meets bespoke service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 border border-stone-800 rounded text-stone-500 hover:text-amber-500 hover:border-amber-600 transition-all font-serif italic text-xs tracking-widest" aria-label="Social">
                Facebook
              </a>
              <a href="#" className="p-2 border border-stone-800 rounded text-stone-500 hover:text-amber-500 hover:border-amber-600 transition-all font-serif italic text-xs tracking-widest" aria-label="Social">
                Instagram
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-stone-400 mb-8 uppercase text-[10px] tracking-[0.3em]">Curated Pages</h4>
            <ul className="space-y-4">
              {['About Group', 'Clinics', 'Specialists', 'Patient Portal', 'FAQs', 'Journal'].map((link) => (
                <li key={link}>
                  <a href={link === 'FAQs' ? '#faq' : '#'} className="text-stone-600 hover:text-stone-300 transition-colors text-xs uppercase tracking-widest">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-stone-400 mb-8 uppercase text-[10px] tracking-[0.3em]" id="footer-contact-heading">Studio Details</h4>
            <ul className="space-y-6" aria-labelledby="footer-contact-heading">
              <li className="flex items-start gap-3 text-stone-600 text-xs uppercase tracking-widest leading-relaxed">
                <MapPin size={14} className="text-amber-600 shrink-0" aria-hidden="true" />
                <address className="not-italic">
                  123 Health Ave, Medical District,<br />New York, NY 10001
                </address>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-amber-600 shrink-0" aria-hidden="true" />
                <a 
                  href="tel:+1234567890" 
                  className="text-stone-500 text-xs font-mono tracking-tighter hover:text-amber-500 transition-colors"
                  aria-label="Call us at +1 (234) 567 890"
                >
                  +1 (234) 567 890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-amber-600 shrink-0" aria-hidden="true" />
                <a 
                  href="mailto:concierge@caresync.com" 
                  className="text-stone-600 text-[10px] uppercase tracking-[0.2em] hover:text-amber-500 transition-colors"
                  aria-label="Email us at concierge@caresync.com"
                >
                  concierge@caresync.com
                </a>
              </li>
            </ul>
          </div>

          {/* CTA Footer */}
          <div className="bg-[#141412] border border-stone-800 p-8 rounded flex flex-col justify-between">
            <div>
              <h4 className="font-serif text-stone-100 mb-2 italic">Book Within Seconds</h4>
              <p className="text-stone-500 text-[10px] uppercase tracking-widest mb-6">Experience clinical priority.</p>
            </div>
            <button
               onClick={onBookClick}
               className="w-full py-4 bg-amber-600 text-stone-950 font-bold uppercase tracking-widest text-[10px] transition-all hover:bg-amber-500 active:scale-[0.98]"
               aria-label="Book your appointment from footer"
            >
              Secure Session
            </button>
          </div>
        </div>

        <div className="pt-12 border-t border-stone-900 flex flex-col md:row items-center justify-between gap-6 text-[10px] uppercase tracking-[0.3em] text-stone-600 font-bold">
          <p>© 2026 CareSync Booking System. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
