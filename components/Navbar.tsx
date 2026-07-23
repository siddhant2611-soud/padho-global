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
    <header className={`sticky top-0 w-full z-50 h-16 min-h-[64px] bg-white border-b border-slate-200 transition-all duration-300 flex items-center`}>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-2">
            <div className="relative w-32 h-16 flex items-center justify-center">
              <Image 
                src="/images/logo.png" 
                alt="Padho Global Logo" 
                fill 
                className="object-contain invert"
                priority
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-6">
            {links.map((link) => (
              <Link key={link.name} href={link.href} className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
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
          <button suppressHydrationWarning className="xl:hidden p-2 text-slate-600" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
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
            className="xl:hidden bg-white border-t"
          >
            <nav className="flex flex-col px-4 py-4 gap-4">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-slate-600 hover:text-primary block"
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
