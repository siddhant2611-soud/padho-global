import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const features = [
    'Guidance from counselling to admission',
    'Ethical and transparent counselling',
    'Comprehensive documentation support',
    'Expert university selection assistance',
    'End-to-end visa guidance',
    'Education loan assistance',
  ];

  return (
    <section id="about" className="py-8 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[24px] p-8 lg:p-12 shadow-sm border border-slate-100 flex flex-col">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Images Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="relative h-48 sm:h-64 rounded-[16px] overflow-hidden shadow-sm border border-slate-100">
                    <Image
                      src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop"
                      alt="Doctor Consulting"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-32 sm:h-48 rounded-[16px] overflow-hidden shadow-sm border border-slate-100">
                    <Image
                      src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=2069&auto=format&fit=crop"
                      alt="Medical Campus"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="relative h-32 sm:h-48 rounded-[16px] overflow-hidden shadow-sm border border-slate-100">
                    <Image
                      src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2070&auto=format&fit=crop"
                      alt="Medical Library"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-48 sm:h-64 rounded-[16px] overflow-hidden shadow-sm border border-slate-100">
                    <Image
                      src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop"
                      alt="Graduation"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 text-center w-40 sm:w-48">
                <div className="text-3xl sm:text-4xl font-bold text-primary font-poppins mb-1">15+</div>
                <div className="text-xs sm:text-sm font-medium text-slate-600 uppercase tracking-tight">Years Trusted</div>
              </div>
            </div>
            
            {/* Content */}
            <div>
              <span className="font-poppins text-sm font-bold text-slate-400 uppercase tracking-tighter mb-4 block">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading text-slate-900 mb-6">
                Guiding Dreams, Shaping Future Doctors
              </h2>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Based in Noida, Uttar Pradesh, we are India&apos;s leading Medical Education Consultancy. We are dedicated to helping students across India secure admissions in top medical colleges both domestically and internationally.
              </p>
              <p className="text-sm text-slate-600 mb-8 leading-relaxed">
                Our mission is to simplify the complex admission process. We provide warm, trustworthy, and professional support, ensuring every student finds the right institution that matches their academic profile, budget, and career aspirations.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium text-[13px]">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="p-5 bg-slate-50 rounded-[16px] border border-slate-100">
                <p className="text-sm italic text-slate-700 font-medium">
                  &quot;We don&apos;t just secure admissions; we build careers through transparent counselling and unwavering support.&quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
