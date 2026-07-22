'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const testimonials = [
  {
    name: 'Rahul Sharma',
    location: 'Delhi, India',
    course: 'MBBS in Russia',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1287&auto=format&fit=crop',
    review: 'The counselling process was extremely smooth. They helped me select the right university in Russia within my budget and managed the entire visa and documentation process perfectly. Truly the best medical consultant!'
  },
  {
    name: 'Sneha Patel',
    location: 'Gujarat, India',
    course: 'MBBS in India (Deemed)',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1470&auto=format&fit=crop',
    review: 'I was very confused about my NEET score and college options. The team provided me with a transparent list of colleges where I had a sure chance and guided me till the final admission day.'
  },
  {
    name: 'Aarav Singh',
    location: 'Punjab, India',
    course: 'MBBS in Bangladesh',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1287&auto=format&fit=crop',
    review: 'Choosing Bangladesh was a big decision, but MedEduConsult made it seem effortless. Their pre-departure briefing and post-arrival assistance were incredibly helpful for me and my parents.'
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-8 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] p-8 lg:p-12 shadow-sm border border-slate-100 flex flex-col">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            <div>
              <span className="font-poppins text-sm font-bold text-slate-400 uppercase tracking-tighter mb-4 block">
                Student Stories
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 mb-6">
                Hear from Our Successful Students
              </h2>
              <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                We take pride in our transparent and student-centric approach. Here is what some of our successfully placed students have to say about their experience with us.
              </p>
              
              <div className="flex gap-3">
                <button suppressHydrationWarning onClick={prev} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button suppressHydrationWarning onClick={next} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white hover:border-primary transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="relative h-[320px] sm:h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <div className="bg-slate-50 border border-slate-100 p-8 rounded-[24px] h-full flex flex-col relative shadow-sm">
                    <Quote className="w-10 h-10 text-primary/10 absolute top-6 right-6" />
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-700 italic flex-grow leading-relaxed">
                      &quot;{testimonials[current].review}&quot;
                    </p>
                    
                    <div className="flex items-center gap-4 mt-6">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm">
                        <Image
                          src={testimonials[current].image}
                          alt={testimonials[current].name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm font-poppins text-slate-900">{testimonials[current].name}</h4>
                        <p className="text-[11px] text-slate-500">{testimonials[current].course} • {testimonials[current].location}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
