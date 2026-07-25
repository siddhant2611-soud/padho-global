'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Study in India', href: '#destinations' },
    { name: 'Study Abroad', href: '#destinations' },
    { name: 'Admission Process', href: '#process' },
    { name: 'Why Choose Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`sticky top-0 w-full z-50 h-16 min-h-[64px] bg-slate-900 border-b border-slate-800 transition-all duration-300 flex items-center`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-3">
            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <Image 
                src="/images/logo.png?v=2" 
                alt="Padho Global Logo" 
                fill 
                className="object-contain"
                priority
              />
            </div>
            <span className="font-heading font-bold text-lg sm:text-xl tracking-tight text-white">PADHO GLOBAL</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {links.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                {link.name}
              </Link>
            ))}
            <button suppressHydrationWarning 
              onClick={() => window.dispatchEvent(new Event('open-counselling-popup'))}
              className="hidden lg:flex items-center gap-2 bg-primary text-white px-4 py-2 text-sm rounded-full font-medium hover:bg-primary/90 transition-colors shadow-sm"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Counselling</span>
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button suppressHydrationWarning className="xl:hidden p-2 text-slate-300" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden absolute top-[64px] left-0 w-full bg-slate-900 border-t border-slate-800 shadow-xl"
          >
            <nav className="flex flex-col px-4 py-4 gap-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-slate-300 hover:text-white block"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  window.dispatchEvent(new Event('open-counselling-popup'));
                }}
                className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 text-sm rounded-lg font-medium w-full"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Book Counselling</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
