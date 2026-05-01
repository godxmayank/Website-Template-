import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { BookingWizard } from './BookingWizard';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onManageClick: () => void;
}

export function BookingModal({ isOpen, onClose, onManageClick }: BookingModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Focus management: Trap focus inside modal when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key !== 'Tab') return;

        const focusableElements = modalRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (!focusableElements || focusableElements.length === 0) return;

        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      };

      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements && focusableElements.length > 0) {
        (focusableElements[0] as HTMLElement).focus();
      }

      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />
          <motion.div
            ref={modalRef}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative w-full max-w-2xl bg-[#141412] rounded-[2rem] shadow-2xl overflow-hidden border border-stone-800"
          >
            <div className="flex items-center justify-between p-8 border-b border-stone-800 bg-[#0a0a0a]">
              <div className="space-y-1">
                <h2 id="modal-title" className="text-2xl font-serif text-stone-100 italic font-black">Book Appointment</h2>
                <p className="text-[10px] uppercase tracking-widest text-orange-500 font-bold">Priority Patient Reservation</p>
              </div>
              <button
                onClick={onClose}
                className="p-3 text-stone-500 hover:text-orange-500 hover:bg-stone-900 rounded-full transition-all"
                aria-label="Close booking modal"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-10">
              <BookingWizard onSuccess={onClose} />
            </div>
            <div className="p-6 bg-stone-900/50 border-t border-stone-800 text-center">
              <p className="text-stone-500 text-[10px] uppercase tracking-[0.2em] font-bold">
                🔒 HIPAA Compliant & Secure Scheduling
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

