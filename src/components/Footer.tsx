'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, Phone, ArrowUpRight } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import BrandLogo from './BrandLogo';
import { VENUE_INFO } from '@/data/venue';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#0C0A09] text-[#F4EFE6] pt-20 pb-12 border-t border-white/10 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#C96D4B]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Main Footer Spread */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="mb-5">
                <BrandLogo variant="white" className="h-8 sm:h-9 w-auto" />
              </div>

              <p className="text-sm text-[#A89D91] font-light max-w-sm leading-relaxed mb-6">
                Cocktail Bar & Rooftop Restaurant. Terracotta walls, draped skies, and 18 bespoke
                zero-sugar creations above Sterling Road, Nungambakkam.
              </p>

              <div className="inline-flex items-center gap-3 text-xs tracking-wider uppercase text-[#EAE0CE]/70 bg-white/[0.03] px-4 py-2 rounded-full border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Open Daily 12:00 PM – 12:30 AM</span>
              </div>
            </div>

            <div className="mt-8 text-xs text-[#A89D91]/60 font-light">
              Sterling Road · Nungambakkam · Chennai 600034
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C96D4B] font-medium mb-3">
              Explore
            </span>
            <a href="#space" className="text-sm text-[#A89D91] hover:text-[#F4EFE6] transition-colors">
              The Architectural Space
            </a>
            <a href="#cocktails" className="text-sm text-[#A89D91] hover:text-[#F4EFE6] transition-colors">
              Crafted Cocktails (18 Sips)
            </a>
            <a href="#menu-sheets" className="text-sm text-[#A89D91] hover:text-[#F4EFE6] transition-colors">
              Original Menu Sheets
            </a>
            <a href="#visit" className="text-sm text-[#A89D91] hover:text-[#F4EFE6] transition-colors">
              Location & Hours
            </a>
            <Link href="/reserve" className="text-sm text-[#C96D4B] hover:text-[#EAE0CE] transition-colors flex items-center gap-1 pt-2">
              <span>Online Table Reservation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Contact & Reservation */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C96D4B] font-medium mb-2">
              Concierge
            </span>
            <div className="flex items-start gap-3 text-xs sm:text-sm text-[#A89D91] font-light">
              <Phone className="w-4 h-4 text-[#5C7A72] shrink-0 mt-0.5" />
              <div>
                <a href={`tel:${VENUE_INFO.phoneRaw}`} className="text-[#F4EFE6] hover:underline">
                  {VENUE_INFO.phone}
                </a>
                <span className="block text-xs text-[#A89D91]/70">Table bookings & events</span>
              </div>
            </div>

            <div className="flex items-start gap-3 text-xs sm:text-sm text-[#A89D91] font-light">
              <InstagramIcon className="w-4 h-4 text-[#C96D4B] shrink-0 mt-0.5" />
              <div>
                <a
                  href={VENUE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F4EFE6] hover:underline"
                >
                  {VENUE_INFO.instagram}
                </a>
                <span className="block text-xs text-[#A89D91]/70">Rooftop vibes & new pours</span>
              </div>
            </div>

            <div className="pt-3">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#A89D91] hover:text-[#F4EFE6] transition-colors p-2 rounded-full border border-white/10 hover:border-white/25 cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Rights & Pitch Concept Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A89D91]/70 font-light">
          <div>
            © {new Date().getFullYear()} IGNNA Cocktail Bar & Rooftop Restaurant. All rights reserved.
          </div>
          <div className="text-[11px] tracking-wider uppercase text-[#EAE0CE]/50">
            Sterling Road · Nungambakkam · Chennai
          </div>
        </div>

      </div>
    </footer>
  );
}
