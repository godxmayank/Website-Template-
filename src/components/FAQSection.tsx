import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Is root canal treatment painful?",
    answer: "Not at all. With our advanced clinical engine and modern local anesthesia, root canal procedures are virtually painless. We prioritize patient comfort above all else."
  },
  {
    question: "How long do dental implants last?",
    answer: "Dental implants are designed to be a permanent, lifetime solution for missing teeth. With proper oral hygiene and regular professional checkups, they can last for decades."
  },
  {
    question: "Are dental aligners better than traditional braces?",
    answer: "Both have their advantages. Aligners like Invisalign are discreet and removable, perfect for mild to moderate cases. Traditional braces are often better for complex structural corrections."
  },
  {
    question: "Do you offer emergency dental services?",
    answer: "Yes. For severe toothaches, trauma, or broken teeth, we provide emergency consultation slots. Please use the WhatsApp concierge for immediate assistance."
  },
  {
    question: "How often should I visit for a checkup?",
    answer: "We recommend a comprehensive clinical checkup and professional scaling every 6 months to maintain optimal oral health and prevent future complications."
  },
  {
    question: "What is your cancellation policy?",
    answer: "We operate on a 24-hour transparency policy. If you cancel at least 24 hours prior to your session, your slot will be released back to the clinical queue without any penalty."
  }
];

interface FAQSectionProps {
  onBookClick?: () => void;
}

export function FAQSection({ onBookClick }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-stone-800/30" id="faq">
      <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
        <div className="mb-16 text-center">
          <span className="text-orange-500 uppercase text-[10px] tracking-widest font-black mb-4 block italic">Dental FAQ</span>
          <h2 className="text-4xl lg:text-5xl font-serif text-stone-100 italic">Common Questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="border border-stone-800 rounded-2xl overflow-hidden bg-stone-900/10 transition-colors hover:border-orange-500/30"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-7 text-left focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                  aria-expanded={isOpen}
                >
                  <span className="text-stone-100 font-serif text-lg italic">{faq.question}</span>
                  <div className="flex-shrink-0 ml-4">
                    {isOpen ? (
                      <Minus size={18} className="text-orange-500" />
                    ) : (
                      <Plus size={18} className="text-stone-500" />
                    )}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="p-7 pt-0 border-t border-stone-800/50">
                        <p className="text-stone-400 text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {onBookClick && (
          <div className="mt-16 text-center">
            <button 
              onClick={onBookClick}
              className="inline-flex items-center gap-3 px-10 py-5 bg-transparent border border-orange-600 text-orange-500 text-[10px] uppercase tracking-[0.3em] font-black rounded-full hover:bg-orange-600 hover:text-black transition-all active:scale-95 shadow-2xl"
            >
              Still Have Questions? Book a Consutation
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
