'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'The Space', href: '#space' },
    { name: 'Cocktails', href: '#cocktails' },
    { name: 'Menu Cards', href: '#menu-sheets' },
    { name: 'Visit', href: '#visit' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'backdrop-blur-md bg-[#120E0C]/85 border-b border-white/10 py-3.5 shadow-2xl'
            : 'bg-transparent py-6 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand Wordmark (Official Stylized ignna) */}
          <Link
            href="/"
            className="group flex items-center py-1 focus:outline-none"
            aria-label="ignna Home"
          >
            <BrandLogo variant="white" className="h-7 sm:h-8 w-auto group-hover:brightness-110" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 rounded-full px-6 py-2 border border-white/10 bg-white/[0.03] backdrop-blur-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative px-3.5 py-1 text-xs uppercase tracking-[0.2em] text-[#A89D91] hover:text-[#F4EFE6] transition-colors rounded-full hover:bg-white/[0.04]"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Hamburger */}
          <div className="flex items-center space-x-3">
            <Link
              href="/reserve"
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase font-medium tracking-[0.16em] text-[#F4EFE6] bg-[#C96D4B] hover:bg-[#b55d3d] transition-all duration-300 shadow-[0_4px_20px_rgba(201,109,75,0.35)] hover:shadow-[0_6px_25px_rgba(201,109,75,0.5)] hover:-translate-y-0.5"
            >
              <span>Reserve a Table</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full border border-white/15 text-[#F4EFE6] hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[70px] z-40 md:hidden bg-[#120E0C]/95 backdrop-blur-xl border-b border-white/15 px-6 py-8 shadow-2xl"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-wider text-[#F4EFE6] hover:text-[#C96D4B] transition-colors flex items-center justify-between border-b border-white/10 pb-3"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-3">
                <Link
                  href="/reserve"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3.5 rounded-full text-xs uppercase font-medium tracking-[0.2em] text-[#F4EFE6] bg-[#C96D4B] hover:bg-[#b55d3d] transition-all"
                >
                  Reserve a Table
                </Link>
                <div className="text-center text-xs text-[#A89D91] tracking-widest pt-2">
                  STERLING ROAD · NUNGAMBAKKAM · 12:00 PM – 12:30 AM
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
