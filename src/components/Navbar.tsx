'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#overview', label: 'Overview' },
  { href: '#cr7-legend', label: 'CR7 Legend' },
  { href: '#squad', label: 'Squad' },
  { href: '#formation', label: 'Tactics' },
  { href: '#fixtures', label: 'Fixtures' },
  { href: '#legacy', label: 'Legacy' },
  { href: '#fanzone', label: 'Fan Zone' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active section highlights
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.substring(1));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-navy-dark/95 border-b border-white/5 shadow-2xl backdrop-blur-md py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Brand Logo */}
            <a href="#home" className="flex items-center space-x-3 group">
              <div className="relative">
                <Shield className="w-9 h-9 text-portugal-gold fill-portugal-gold/10 group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 flex items-center justify-center text-xs font-black text-white group-hover:text-portugal-red-light transition-colors">
                  7
                </div>
              </div>
              <div>
                <span className="text-lg font-black tracking-widest text-white block">
                  PORTUGAL
                </span>
                <span className="text-[10px] font-bold text-portugal-gold tracking-[0.2em] block uppercase -mt-1">
                  Road to 2026
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex space-x-1 lg:space-x-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 rounded-md ${
                      isActive ? 'text-portugal-gold' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-4 right-4 h-0.5 bg-portugal-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Actions CTA (Desktop) */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="#squad"
                className="relative inline-flex items-center justify-center p-0.5 mb-2 mr-2 overflow-hidden text-xs font-bold uppercase text-white rounded-lg group bg-gradient-to-br from-portugal-red to-portugal-green group-hover:from-portugal-red group-hover:to-portugal-green hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-green-800"
              >
                <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-gray-900 rounded-md group-hover:bg-opacity-0">
                  Armada Lusa
                </span>
              </a>
            </div>

            {/* Mobile Menu Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="text-slate-300 hover:text-white p-2 focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileOpen ? (
                  <X className="w-6 h-6 text-portugal-gold" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-40 md:hidden bg-navy-dark/95 backdrop-blur-lg border-b border-white/5 py-6 px-4 flex flex-col space-y-3"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`px-4 py-3 rounded-lg text-base font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-portugal-red/20 text-portugal-gold border-l-4 border-portugal-gold'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-4 border-t border-white/5 flex flex-col">
              <a
                href="#squad"
                onClick={() => setIsMobileOpen(false)}
                className="w-full text-center bg-gradient-to-r from-portugal-red to-portugal-green hover:from-portugal-red-light hover:to-portugal-green-light py-3 rounded-lg font-bold text-white text-sm uppercase tracking-widest shadow-lg"
              >
                Explore Squad
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
