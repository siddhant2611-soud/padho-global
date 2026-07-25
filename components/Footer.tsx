import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <Link href="#home" className="flex items-center gap-2 mb-6">
              <div className="relative w-32 h-16 flex items-center justify-center">
                <Image 
                  src="/images/logo.png?v=2" 
                  alt="Padho Global Logo" 
                  fill 
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Your Trusted Partner for Medical Admissions in India & Abroad. We provide transparent, ethical, and complete admission guidance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Admission Process', 'Why Choose Us'].map((link) => (
                <li key={link}>
                  <Link href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm hover:text-white transition-colors flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 text-primary group-hover:translate-x-1 transition-transform" /> {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold mb-6">Top Courses</h4>
            <ul className="space-y-3">
              {['MBBS in India', 'MBBS Abroad', 'MD / MS Admission', 'BDS / MDS', 'Nursing Courses'].map((course) => (
                <li key={course}>
                  <Link href="#courses" className="text-sm hover:text-white transition-colors flex items-center gap-2 group">
                    <ArrowRight className="w-3 h-3 text-primary group-hover:translate-x-1 transition-transform" /> {course}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-heading font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Subscribe to our newsletter for latest updates on medical admissions, exams, and university alerts.</p>
            <form className="flex flex-col gap-3">
              <input suppressHydrationWarning type="email" placeholder="Email Address" className="px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-primary text-sm w-full" />
              <button suppressHydrationWarning className="px-4 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors w-full">
                Subscribe
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} PadhoGlobal. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
