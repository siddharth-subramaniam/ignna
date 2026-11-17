'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  Navigation,
  Map,
} from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { VENUE_INFO } from '@/data/venue';

export default function VisitSection() {
  const [showLiveMap, setShowLiveMap] = useState(false);

  return (
    <section id="visit" className="relative w-full py-28 sm:py-36 bg-[#120E0C]">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/3 left-[-5%] w-[450px] h-[450px] bg-[#C96D4B]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-5%] w-[500px] h-[500px] bg-[#5C7A72]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* ================= TIER 1: TOP SPLIT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-20 border-b border-white/10">
          
          {/* Left: Eyebrow + wave + Headline + Subtext + CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Eyebrow + thin wave SVG */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C96D4B] font-medium">
                VISIT US
              </span>
              <svg width="40" height="8" viewBox="0 0 40 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M1 4C4 1 7 1 10 4C13 7 16 7 19 4C22 1 25 1 28 4C31 7 34 7 37 4"
                  stroke="#C96D4B"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Serif Headline */}
            <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-[1.1] text-[#F4EFE6] mb-6">
              Come for a pour.{' '}
              <span className="italic text-[#EAE0CE]">Stay past midnight.</span>
            </h2>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-[#A89D91] font-light leading-relaxed mb-8">
              Sterling Road, Nungambakkam · Open daily 12:00 PM – 12:30 AM. Whether it is an
              unrushed afternoon spritz or late-night cocktails under the Moroccan draped canopy, your
              table is prepared.
            </p>

            {/* Two Pill CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={VENUE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-xs uppercase font-medium tracking-[0.18em] text-[#F4EFE6] bg-[#C96D4B] hover:bg-[#b55d3d] transition-all duration-300 shadow-[0_6px_25px_rgba(201,109,75,0.35)] hover:-translate-y-0.5"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>

              <a
                href={`tel:${VENUE_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs uppercase font-medium tracking-[0.18em] text-[#F4EFE6] bg-transparent hover:bg-white/[0.06] border border-white/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#5C7A72]" />
                <span>Call {VENUE_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Right: visit-interior.jpg framed with offset accent card */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md sm:max-w-lg aspect-[4/5]">
              {/* Offset Decorative Accent Card (Verdigris / Terracotta) */}
              <div className="absolute -top-4 -right-4 w-full h-full rounded-3xl bg-gradient-to-br from-[#5C7A72]/30 via-[#C96D4B]/20 to-transparent border border-[#5C7A72]/30 -z-10 pointer-events-none transform rotate-1" />

              {/* Main Interior Image */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-[#1C1613]">
                <Image
                  src="/images/visit-interior.jpg"
                  alt="IGNNA Interior with Terracotta Wall and Rattan Seating"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120E0C]/80 via-transparent to-transparent" />
                
                {/* Floating Architectural Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#120E0C]/80 backdrop-blur-md border border-white/10">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C96D4B] font-medium block mb-1">
                    Indoor Lounge Alcove
                  </span>
                  <p className="text-xs text-[#EAE0CE] font-light">
                    Hand-finished terracotta plasterwork & artisanal rattan banquettes.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* ================= TIER 2: BOTTOM SPLIT ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 items-start">
          
          {/* Left: 3 Stacked Blocks (Address, Hours, Reach Us) */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            
            {/* Block 1: Address */}
            <div className="p-7 rounded-3xl bg-[#1C1613] border border-white/10 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-[#C96D4B]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[#C96D4B] font-semibold">
                  Address
                </span>
              </div>
              <h4 className="font-serif text-xl font-normal text-[#F4EFE6] mb-1">
                IGNNA Cocktail Bar & Rooftop
              </h4>
              <p className="text-xs sm:text-sm text-[#A89D91] font-light leading-relaxed">
                Sterling Road, Nungambakkam, Chennai, Tamil Nadu 600034
              </p>
              <span className="text-[11px] text-[#5C7A72] tracking-wider uppercase mt-3">
                Valet at the door
              </span>
            </div>

            {/* Block 2: Hours (Editorial Dot-Leader Row) */}
            <div className="p-7 rounded-3xl bg-[#1C1613] border border-white/10 flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-[#5C7A72]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[#5C7A72] font-semibold">
                  Hours
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
                <span className="text-[#F4EFE6] font-medium shrink-0">Monday – Sunday</span>
                <span className="flex-1 border-b border-dotted border-white/20 mx-2 mb-1" />
                <span className="text-[#EAE0CE] font-serif text-base shrink-0">
                  12:00 PM – 12:30 AM
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-[#A89D91] mt-4 pt-3 border-t border-white/5 font-light">
                <span>Kitchen Last Order: 11:30 PM</span>
                <span>Bar Last Call: 12:15 AM</span>
              </div>
            </div>

            {/* Block 3: Reach Us */}
            <div className="p-7 rounded-3xl bg-[#1C1613] border border-white/10 flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Phone className="w-4 h-4 text-[#C96D4B]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[#C96D4B] font-semibold">
                  Reach Us
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <a
                  href={`tel:${VENUE_INFO.phoneRaw}`}
                  className="px-4 py-2 rounded-full border border-white/15 text-xs text-[#F4EFE6] hover:bg-white/10 transition-colors"
                >
                  Call +91 98400 00000
                </a>
                <Link
                  href="/reserve"
                  className="px-4 py-2 rounded-full bg-[#C96D4B] text-xs text-white font-medium hover:bg-[#b55d3d] transition-colors"
                >
                  Reserve a Table
                </Link>
              </div>

              <a
                href={VENUE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#A89D91] hover:text-[#C96D4B] transition-colors pt-2"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Follow on Instagram: {VENUE_INFO.instagram}</span>
              </a>
            </div>

          </div>

          {/* Right: Stylized Dark-Terracotta Street Map Card */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#1C1613] shadow-2xl flex flex-col">
              
              {/* Map Top Bar with Live Map Toggle */}
              <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#120E0C]/90">
                <div className="flex items-center gap-2">
                  <Map className="w-4 h-4 text-[#C96D4B]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#F4EFE6] font-medium">
                    Location & Directions
                  </span>
                </div>

                <button
                  onClick={() => setShowLiveMap(!showLiveMap)}
                  className="px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-wider text-[#F4EFE6] bg-white/10 hover:bg-[#C96D4B] transition-colors border border-white/15 cursor-pointer"
                >
                  {showLiveMap ? 'Stylized View' : 'Show Live Map'}
                </button>
              </div>

              {/* Map Canvas / Viewer */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#181310] flex items-center justify-center">
                {showLiveMap ? (
                  <iframe
                    title="IGNNA Sterling Road Google Map"
                    src="https://maps.google.com/maps?q=Sterling+Road+Nungambakkam+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0 filter invert-[0.9] hue-rotate-[180deg] contrast-[1.1]"
                    loading="lazy"
                  />
                ) : (
                  /* Bespoke Dark Terracotta Styled Street Schematic */
                  <div className="relative w-full h-full bg-[#181310] p-6 flex flex-col items-center justify-center overflow-hidden">
                    {/* SVG Street Grid Lines */}
                    <svg
                      className="absolute inset-0 w-full h-full opacity-40"
                      viewBox="0 0 600 400"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Major Roads */}
                      <path d="M-20 180 L620 180" stroke="#3A2D25" strokeWidth="18" />
                      <path d="M-20 180 L620 180" stroke="#C96D4B" strokeWidth="2" strokeDasharray="6 6" />
                      <text x="50" y="170" fill="#A89D91" fontSize="11" letterSpacing="0.2em">
                        STERLING ROAD
                      </text>

                      {/* Cross Roads */}
                      <path d="M300 -20 L300 420" stroke="#3A2D25" strokeWidth="14" />
                      <text x="312" y="80" fill="#A89D91" fontSize="10" letterSpacing="0.2em">
                        NUNGAMBAKKAM HIGH RD
                      </text>

                      <path d="M120 -20 L120 420" stroke="#2A201A" strokeWidth="10" />
                      <path d="M460 -20 L460 420" stroke="#2A201A" strokeWidth="10" />
                      <path d="M-20 310 L620 310" stroke="#2A201A" strokeWidth="12" />

                      {/* City Building Blocks */}
                      <rect x="40" y="50" width="60" height="90" rx="4" fill="#221A15" stroke="#2E231D" />
                      <rect x="140" y="50" width="130" height="90" rx="4" fill="#221A15" stroke="#2E231D" />
                      <rect x="330" y="50" width="105" height="90" rx="4" fill="#221A15" stroke="#2E231D" />
                      <rect x="480" y="50" width="80" height="90" rx="4" fill="#221A15" stroke="#2E231D" />

                      <rect x="140" y="210" width="130" height="70" rx="4" fill="#221A15" stroke="#2E231D" />
                      <rect x="330" y="210" width="105" height="70" rx="4" fill="#221A15" stroke="#2E231D" />

                      {/* Glowing Destination Zone */}
                      <circle cx="300" cy="180" r="50" fill="#C96D4B" fillOpacity="0.12" />
                      <circle cx="300" cy="180" r="28" fill="#C96D4B" fillOpacity="0.25" />
                    </svg>

                    {/* Glowing Terracotta Pin */}
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full bg-[#C96D4B] flex items-center justify-center text-white shadow-[0_0_35px_rgba(201,109,75,0.8)] animate-bounce">
                          <MapPin className="w-6 h-6 fill-white" />
                        </div>
                        <div className="absolute -inset-2 rounded-full border-2 border-[#C96D4B]/50 animate-ping pointer-events-none" />
                      </div>

                      <div className="mt-4 px-4 py-2 rounded-2xl bg-[#120E0C]/90 border border-[#C96D4B]/40 text-center shadow-xl backdrop-blur-md">
                        <span className="font-serif text-base text-[#F4EFE6] block font-medium">
                          IGNNA Rooftop
                        </span>
                        <span className="text-[10px] uppercase tracking-widest text-[#C96D4B] block">
                          Sterling Road · Nungambakkam
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Footer Row */}
              <a
                href={VENUE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group px-6 py-4 bg-[#120E0C] hover:bg-[#1A1411] transition-colors border-t border-white/10 flex items-center justify-between text-xs text-[#A89D91]"
              >
                <div className="flex items-center gap-2">
                  <span className="font-serif text-sm text-[#F4EFE6] font-medium">
                    IGNNA, Nungambakkam
                  </span>
                  <span>·</span>
                  <span className="font-light">Valet at the door · tap for turn-by-turn directions</span>
                </div>
                <div className="p-2 rounded-full bg-white/5 group-hover:bg-[#C96D4B] group-hover:text-white transition-all text-[#F4EFE6]">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
