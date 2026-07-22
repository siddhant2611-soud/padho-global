'use client';

import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const country = formData.get("country");
    const course = formData.get("course");
    const message = formData.get("message");

    const text = `*New Contact Form Submission*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email || 'N/A'}\n*Country:* ${country || 'N/A'}\n*Course:* ${course || 'N/A'}\n*Message:* ${message || 'N/A'}`;
    const whatsappUrl = `https://wa.me/919996644006?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] p-8 lg:p-12 shadow-sm border border-slate-100 flex flex-col">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            <div>
              <span className="font-poppins text-sm font-bold text-slate-400 uppercase tracking-tighter mb-4 block">
                Get in Touch
              </span>
              <h2 className="text-3xl font-bold font-heading text-slate-900 mb-6">
                Let&apos;s Plan Your Medical Career
              </h2>
              <p className="text-sm text-slate-600 mb-10 leading-relaxed">
                Reach out to us for free profile evaluation, university shortlisting, and admission guidance. Our experts are here to help.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-blue-50 text-primary rounded-[12px] flex items-center justify-center shrink-0 border border-slate-100">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 mb-1 font-poppins">Office Address</h4>
                    <p className="text-xs text-slate-600">Sector 62, Noida,<br />Uttar Pradesh 201309, India</p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-blue-50 text-primary rounded-[12px] flex items-center justify-center shrink-0 border border-slate-100">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 mb-1 font-poppins">Phone / WhatsApp</h4>
                    <p className="text-xs text-slate-600">+91 98109 77611</p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-blue-50 text-primary rounded-[12px] flex items-center justify-center shrink-0 border border-slate-100">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 mb-1 font-poppins">Email</h4>
                    <p className="text-xs text-slate-600">admissions@mededuconsult.com<br />info@mededuconsult.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-6 sm:p-8 rounded-[24px] border border-slate-100 shadow-sm h-full flex flex-col justify-center">
              <h3 className="text-xl font-bold font-poppins text-slate-900 mb-6">Book Free Counselling</h3>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Full Name *</label>
                    <input suppressHydrationWarning name="name" type="text" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white text-sm" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Phone Number *</label>
                    <input suppressHydrationWarning name="phone" type="tel" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white text-sm" placeholder="+91 XXXXX XXXXX" required />
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                  <input suppressHydrationWarning name="email" type="email" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white text-sm" placeholder="john@example.com" />
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Interested Country</label>
                    <select suppressHydrationWarning name="country" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white appearance-none text-sm">
                      <option value="">Select Country</option>
                      <option value="india">India</option>
                      <option value="nepal">Nepal</option>
                      <option value="bangladesh">Bangladesh</option>
                      <option value="russia">Russia</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Interested Course</label>
                    <select suppressHydrationWarning name="course" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white appearance-none text-sm">
                      <option value="">Select Course</option>
                      <option value="mbbs">MBBS</option>
                      <option value="md">MD/MS</option>
                      <option value="bds">BDS/MDS</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">Message (Optional)</label>
                  <textarea name="message" rows={3} className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors bg-white resize-none text-sm" placeholder="Any specific queries?"></textarea>
                </div>
                
                <button suppressHydrationWarning type="submit" className="w-full py-3 bg-primary text-white rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors shadow-md mt-2">
                  Submit Request
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
