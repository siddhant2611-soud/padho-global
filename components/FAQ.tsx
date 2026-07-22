'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    question: 'Is NEET compulsory for studying MBBS abroad?',
    answer: 'Yes, qualifying NEET is mandatory for Indian students to study MBBS abroad if they intend to return and practice in India. The NEET scorecard is valid for 3 years for studying abroad.'
  },
  {
    question: 'Which country is best for MBBS?',
    answer: 'The "best" country depends on your budget, preferred climate, and curriculum preference. Currently, Russia, Bangladesh, and Nepal are highly preferred by Indian students due to quality education and recognition.'
  },
  {
    question: 'What are the basic eligibility criteria?',
    answer: 'For MBBS, a student must have completed 10+2 with Physics, Chemistry, and Biology (PCB) with a minimum of 50% aggregate marks (40% for reserved categories) and must be NEET qualified.'
  },
  {
    question: 'Do you provide visa assistance?',
    answer: 'Yes, we provide complete visa assistance, including document preparation, translation, apostille, and interview guidance to ensure a smooth visa approval process.'
  },
  {
    question: 'Can you help with hostel and travel arrangements?',
    answer: 'Absolutely. We ensure confirmed hostel bookings before your departure and arrange group travel with our representatives accompanying students on their first journey to the university.'
  },
  {
    question: 'How long does the admission process take?',
    answer: 'The process typically takes 3 to 6 weeks depending on the university and visa processing times of the respective country. We recommend applying early to secure a seat.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-8 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] p-8 lg:p-12 shadow-sm border border-slate-100">
          <div className="text-center mb-12">
            <span className="font-poppins text-sm font-bold text-slate-400 uppercase tracking-tighter mb-4 block">
              FAQs
            </span>
            <h2 className="text-3xl font-bold font-heading text-slate-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600">
              Clear your doubts with these common questions about medical admissions.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-50 rounded-[16px] border border-slate-100 overflow-hidden">
                <button suppressHydrationWarning
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                >
                  <span className="font-bold text-sm text-slate-900 pr-8">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 shrink-0 ${openIndex === idx ? 'rotate-180 text-primary' : ''}`} />
                </button>
                <AnimatePresence>
                  {openIndex === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100/50 pt-2">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
