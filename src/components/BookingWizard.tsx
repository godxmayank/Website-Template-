import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Calendar, User, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const CATEGORIES = [
  { id: 'alignment', label: 'Teeth Alignment', icon: '📏' },
  { id: 'pain', label: 'Pain Relief', icon: '🦷' },
  { id: 'smile', label: 'Smile Makeover', icon: '✨' },
  { id: 'checkup', label: 'General Checkup', icon: '🩺' }
];

interface BookingWizardProps {
  onSuccess: () => void;
}

export function BookingWizard({ onSuccess }: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    treatment: '',
    date: '',
    time: '',
    name: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const nextStep = () => {
    setError(null);
    setStep(s => s + 1);
  };
  const prevStep = () => {
    setError(null);
    setStep(s => s - 1);
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.phone.length < 10) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }

    setError(null);
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        console.warn("Server warning:", data.error);
        // Failsafe: Continue even if server-side processing fails
      }

      setStep(4);
      triggerConfetti();

      setTimeout(() => {
        const message = `Hi Dr. Mayank Dental Care, I want to book a ${formData.treatment} appointment on ${formData.date} at ${formData.time}. My name is ${formData.name}.`;
        window.open(`https://wa.me/919608138330?text=${encodeURIComponent(message)}`, '_blank');
        onSuccess();
        setIsSubmitting(false);
      }, 2000);
    } catch (err) {
      console.error("Booking error:", err);
      // Failsafe: Still trigger success UI and WhatsApp redirect
      setStep(4);
      triggerConfetti();
      setTimeout(() => {
        const message = `Hi Dr. Mayank Dental Care, I want to book a ${formData.treatment} appointment on ${formData.date} at ${formData.time}. My name is ${formData.name}.`;
        window.open(`https://wa.me/919608138330?text=${encodeURIComponent(message)}`, '_blank');
        onSuccess();
        setIsSubmitting(false);
      }, 2000);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Progress Bar */}
      <div className="flex gap-2 mb-12">
        {[1, 2, 3].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-orange-500' : 'bg-stone-800'}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-serif text-white italic font-black mb-2">What are you looking for?</h3>
              <p className="text-stone-500 text-sm">Choose what describes your need best.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setFormData({ ...formData, treatment: cat.label });
                    nextStep();
                  }}
                  className={`p-6 rounded-3xl border text-left transition-all group ${
                    formData.treatment === cat.label 
                      ? 'bg-orange-500 border-orange-500 text-black' 
                      : 'bg-stone-900 border-stone-800 text-stone-400 hover:border-orange-500/50'
                  }`}
                >
                  <span className="text-2xl mb-4 block">{cat.icon}</span>
                  <span className="text-xs font-black uppercase tracking-widest">{cat.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-serif text-white italic font-black mb-2">Select preferred time</h3>
              <p className="text-stone-500 text-sm">Select when you'd like to visit us.</p>
            </div>
            <div className="space-y-6">
              <div className="relative group">
                <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-500 group-hover:text-orange-500" size={18} />
                <input 
                  type="date"
                  required
                  className="w-full bg-stone-900 border border-stone-800 rounded-2xl py-5 pl-16 pr-6 text-white focus:border-orange-500 transition-all outline-none"
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {['10:30 AM', '12:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'].map(time => (
                  <button
                    key={time}
                    onClick={() => setFormData({ ...formData, time })}
                    className={`p-3 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all ${
                      formData.time === time 
                        ? 'bg-orange-500 border-orange-500 text-black' 
                        : 'bg-stone-800 border-stone-800 text-stone-500 hover:border-orange-500/50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <button onClick={prevStep} className="flex-1 py-5 rounded-2xl border border-stone-800 text-stone-500 font-black text-[10px] uppercase tracking-widest hover:text-white">Back</button>
              <button 
                onClick={nextStep} 
                disabled={!formData.date || !formData.time}
                className="flex-[2] py-5 rounded-2xl bg-orange-500 text-black font-black text-[10px] uppercase tracking-widest disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-serif text-white italic font-black mb-2">Enter your details</h3>
              <p className="text-stone-500 text-sm">Where can we reach you?</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center gap-3 text-orange-500 text-xs font-bold animate-pulse">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}
              <div className="relative group">
                <User className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-500 group-hover:text-orange-500" size={18} />
                <input 
                  type="text"
                  placeholder="Your Full Name"
                  required
                  disabled={isSubmitting}
                  className="w-full bg-stone-900 border border-stone-800 rounded-2xl py-5 pl-16 pr-6 text-white focus:border-orange-500 transition-all outline-none disabled:opacity-50"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="relative group">
                <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-stone-500 group-hover:text-orange-500" size={18} />
                <input 
                  type="tel"
                  placeholder="Phone Number"
                  required
                  disabled={isSubmitting}
                  className="w-full bg-stone-900 border border-stone-800 rounded-2xl py-5 pl-16 pr-6 text-white focus:border-orange-500 transition-all outline-none disabled:opacity-50"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="flex gap-4 pt-8">
                <button type="button" onClick={prevStep} disabled={isSubmitting} className="flex-1 py-5 rounded-2xl border border-stone-800 text-stone-500 font-black text-[10px] uppercase tracking-widest hover:text-white disabled:opacity-50">Back</button>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-[2] py-5 rounded-2xl bg-orange-500 text-black font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:scale-105 transition-all shadow-xl shadow-orange-500/20 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  ) : (
                    <>
                      <CheckCircle2 size={18} />
                      Confirm Appointment
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div 
            key="step4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6 py-12"
          >
            <div className="w-24 h-24 bg-orange-500/10 border border-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={48} className="text-orange-500" />
            </div>
            <h3 className="text-3xl font-serif text-white italic font-black leading-tight">Booking <br /> Confirmed!</h3>
            <div className="space-y-4">
              <p className="text-stone-400 max-w-[280px] mx-auto text-sm leading-relaxed">
                Redirecting you to <span className="text-orange-500 font-bold italic">WhatsApp</span> for final clinical coordination...
              </p>
              <div className="flex justify-center pt-8">
                <div className="relative">
                  <div className="w-10 h-10 border-2 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
