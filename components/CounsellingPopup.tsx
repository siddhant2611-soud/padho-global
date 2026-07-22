'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CounsellingPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup after 10 seconds of initial load if not shown in this session
    let timer: NodeJS.Timeout;
    const hasSeenPopup = localStorage.getItem('hasSeenPopup');

    if (!hasSeenPopup) {
      timer = setTimeout(() => {
        setIsOpen(true);
        localStorage.setItem('hasSeenPopup', 'true');
      }, 10000);
    }

    // Listen for custom event to open popup manually
    const handleOpenPopup = () => setIsOpen(true);
    window.addEventListener('open-counselling-popup', handleOpenPopup);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('open-counselling-popup', handleOpenPopup);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const neet = formData.get("neet");

    const message = `*New Counselling Request*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*NEET Status:* ${neet}`;
    const whatsappUrl = `https://wa.me/919996644006?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
          >
            <div className="bg-primary p-6 text-white text-center relative">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-2xl font-bold font-heading mb-2">Book Free Counselling</h3>
              <p className="text-blue-100 text-sm">Talk to our experts and find the best medical university for you.</p>
            </div>
            
            <div className="p-8">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Full Name *</label>
                  <input suppressHydrationWarning name="name" type="text" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white" placeholder="John Doe" required />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">Phone Number *</label>
                  <input suppressHydrationWarning name="phone" type="tel" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white" placeholder="+91 XXXXX XXXXX" required />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">NEET Status</label>
                  <select suppressHydrationWarning name="neet" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white appearance-none">
                    <option value="">Select Status</option>
                    <option value="qualified">Qualified</option>
                    <option value="appearing">Appearing</option>
                    <option value="not_qualified">Not Qualified</option>
                  </select>
                </div>
                
                <button suppressHydrationWarning type="submit" className="w-full py-3.5 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-md mt-4">
                  Request Call Back
                </button>
                <p className="text-xs text-center text-slate-500 mt-4">We respect your privacy. No spam.</p>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
