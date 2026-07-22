'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, GraduationCap, CheckCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative py-8 lg:py-12 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 z-0 opacity-10">
        <Image
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
          alt="Medical Background"
          fill
          className="object-cover"
          priority
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 space-y-8 bg-white rounded-[24px] p-8 sm:p-10 shadow-sm border border-slate-100 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-20 -mt-20 opacity-50 z-0"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-primary font-bold text-xs uppercase tracking-wider mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Admissions Open for 2024-25
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-slate-900 leading-[1.1] mb-6">
                Your Trusted Partner for <span className="text-primary">Medical Admissions</span> in India & Abroad
              </h1>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mb-8">
                Helping aspiring doctors achieve their dream of studying medicine through transparent counselling, personalized guidance, and complete admission support for India and internationally recognized universities.
              </p>
              
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <button suppressHydrationWarning onClick={() => window.dispatchEvent(new Event('open-counselling-popup'))} className="bg-secondary text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-teal-100 hover:bg-secondary/90 transition-all hover:-translate-y-0.5">
                  Book Free Counselling
                </button>
                <Link href="#courses" className="border border-slate-200 text-slate-700 px-6 py-3 rounded-xl text-sm font-bold bg-slate-50 hover:bg-slate-100 transition-all">
                  Explore Courses
                </Link>
              </div>
              
              <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-xs sm:text-sm font-bold text-slate-700">Verified Colleges</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-xs sm:text-sm font-bold text-slate-700">Direct Admissions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-xs sm:text-sm font-bold text-slate-700">NEET Guidance</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative hidden lg:block bg-white rounded-[24px] overflow-hidden shadow-sm border border-slate-100 p-2 h-[500px] lg:h-auto min-h-[400px]">
            <div className="relative h-full w-full rounded-[16px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=2070&auto=format&fit=crop"
                alt="Medical Students"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg border border-white/50 flex items-center gap-4">
                <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">1000+ Students</p>
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">Successfully placed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
