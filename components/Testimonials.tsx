'use client';

import { useState, useEffect } from 'react';
import { Star, Quote, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Review {
  name: string;
  rating: number;
  course: string;
  review: string;
}

const initialTestimonials: Review[] = [
  {
    name: 'Rahul Sharma',
    rating: 5,
    course: 'MBBS in Russia',
    review: 'The counselling process was extremely smooth. They helped me select the right university in Russia within my budget and managed the entire visa and documentation process perfectly. Truly the best medical consultant!'
  },
  {
    name: 'Sneha Patel',
    rating: 5,
    course: 'MBBS in India (Deemed)',
    review: 'I was very confused about my NEET score and college options. The team provided me with a transparent list of colleges where I had a sure chance and guided me till the final admission day.'
  },
  {
    name: 'Aarav Singh',
    rating: 5,
    course: 'MBBS in Bangladesh',
    review: 'Choosing Bangladesh was a big decision, but PadhoGlobal made it seem effortless. Their pre-departure briefing and post-arrival assistance were incredibly helpful for me and my parents.'
  }
];

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(initialTestimonials);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', rating: 5, review: '' });

  useEffect(() => {
    const saved = localStorage.getItem('site_reviews');
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setReviews([...initialTestimonials, ...JSON.parse(saved)]);
      } catch (e) {}
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.review) return;
    
    const newReview = { name: formData.name, review: formData.review, rating: formData.rating, course: 'Verified Student' };
    
    const saved = localStorage.getItem('site_reviews');
    const existingSaved = saved ? JSON.parse(saved) : [];
    const updatedSaved = [newReview, ...existingSaved];
    
    localStorage.setItem('site_reviews', JSON.stringify(updatedSaved));
    setReviews([...initialTestimonials, ...updatedSaved]);
    setFormData({ name: '', rating: 5, review: '' });
    setShowForm(false);
  };

  return (
    <section id="testimonials" className="py-12 bg-slate-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-poppins text-sm font-bold text-primary uppercase tracking-tighter mb-4 block">
              Student Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900">
              Hear from Our Students
            </h2>
          </div>
          <button 
            suppressHydrationWarning
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-secondary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-secondary/90 transition-colors shadow-sm w-fit"
          >
            <Plus className="w-4 h-4" />
            <span>Leave a Review</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[24px] p-8 shadow-sm border border-slate-100 flex flex-col relative"
            >
              <Quote className="w-10 h-10 text-primary/10 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < testimonial.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                ))}
              </div>
              <p className="text-sm text-slate-700 italic flex-grow leading-relaxed mb-6">
                &quot;{testimonial.review}&quot;
              </p>
              <div>
                <h4 className="font-bold text-sm font-poppins text-slate-900">{testimonial.name}</h4>
                <p className="text-[11px] text-slate-500">{testimonial.course}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative"
            >
              <div className="flex justify-between items-center p-6 border-b border-slate-100">
                <h3 className="font-heading font-bold text-lg text-slate-900">Leave a Review</h3>
                <button onClick={() => setShowForm(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors text-sm"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        type="button"
                        key={star}
                        onClick={() => setFormData({...formData, rating: star})}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star className={`w-6 h-6 ${formData.rating >= star ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Review *</label>
                  <textarea 
                    required
                    value={formData.review}
                    onChange={(e) => setFormData({...formData, review: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors text-sm min-h-[100px] resize-none"
                    placeholder="Tell us about your experience..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-primary text-white py-3 rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors mt-2"
                >
                  Submit Review
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
