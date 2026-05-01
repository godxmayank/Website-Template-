import { BookingWizard } from '../BookingWizard';

interface BookingSectionProps {
  onManageClick?: () => void;
}

export function BookingSection({ onManageClick }: BookingSectionProps) {
  return (
    <section className="py-32 bg-[#0a0a0a] text-stone-200 overflow-hidden relative border-t border-stone-900">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 text-center lg:text-left">
            <span className="text-orange-500 uppercase text-[11px] tracking-[0.3em] font-black mb-6 block">Reservation Portal</span>
            <h2 id="section-title" className="text-4xl lg:text-6xl font-serif text-stone-100 mb-8 leading-tight italic font-black">Ready for <br /> your <span className="text-orange-500 not-italic">Transformation?</span></h2>
            <p className="text-stone-400 text-lg mb-10 leading-relaxed max-w-lg font-medium">
              Join 5000+ happy patients. Our clinical booking wizard ensures you get the right specialist at your preferred time.
            </p>
            
            <div className="grid grid-cols-2 gap-10 text-left pt-10 border-t border-stone-800">
              <div>
                <h4 className="text-orange-500 font-bold text-[10px] uppercase tracking-widest mb-3 italic">Clinical Precision</h4>
                <p className="text-stone-500 text-xs leading-relaxed">Every procedure is handled by board-certified oral surgeons.</p>
              </div>
              <div>
                <h4 className="text-orange-500 font-bold text-[10px] uppercase tracking-widest mb-3 italic">Instant Confirmation</h4>
                <p className="text-stone-500 text-xs leading-relaxed">Direct WhatsApp integration for immediate clinical coordination.</p>
              </div>
            </div>
          </div>
          
          <div className="w-full max-w-xl bg-[#141412] p-10 lg:p-12 rounded-[3rem] shadow-2xl border border-stone-800 relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl" />
            <BookingWizard onSuccess={() => {}} />
          </div>
        </div>
      </div>
    </section>
  );
}
