'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { ArrowDown, Calendar, MapPin, Clock, Car } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: 'easeOut' },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden">
      {/* Background Image with Rich Warm Espresso-Terracotta Vignette */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-rooftop.jpg"
          alt="IGNNA Rooftop Bar & Lounge Sterling Road"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105"
        />
        {/* Layered Vignettes for Deep Espresso Obsidian warmth & Moroccan mood */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#120E0C] via-[#120E0C]/60 to-[#120E0C]/40" />
        <div className="absolute inset-0 bg-radial-[at_center_center] from-transparent via-[#120E0C]/40 to-[#120E0C]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#C96D4B]/15 via-transparent to-transparent" />
      </div>

      {/* Empty spacer for navbar */}
      <div className="h-24 sm:h-28" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full py-12 md:py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-5">
            <span className="w-8 h-[1px] bg-[#C96D4B]" />
            <span className="text-xs sm:text-sm font-medium tracking-[0.25em] text-[#C96D4B] uppercase">
              Sterling Road · Nungambakkam
            </span>
            <span className="w-2 h-2 rounded-full bg-[#5C7A72]/70" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-[#F4EFE6] mb-6 text-editorial-shadow"
          >
            Terracotta Walls.{' '}
            <span className="italic font-normal text-[#EAE0CE]/90">Draped Skies.</span>
            <br />
            <span className="text-[#F4EFE6]">Crafted Pours.</span>
          </motion.h1>

          {/* Subcopy */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-[#A89D91] leading-relaxed max-w-xl font-light mb-10"
          >
            A high-fashion Moroccan-Mediterranean rooftop sanctuary. Hand-plastered lime wash,
            verdigris copper lanterns, and 18 bespoke zero-sugar artisanal cocktails perched high
            above Chennai.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <Link
              href="/reserve"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[#F4EFE6] bg-[#C96D4B] hover:bg-[#b55d3d] transition-all duration-300 shadow-[0_8px_30px_rgba(201,109,75,0.4)] hover:shadow-[0_12px_40px_rgba(201,109,75,0.6)] hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Reserve a Table</span>
            </Link>

            <a
              href="#cocktails"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[#F4EFE6] bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Explore Menu</span>
              <ArrowDown className="w-4 h-4 text-[#C96D4B]" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Metadata Strip */}
      <div className="relative z-10 w-full border-t border-white/10 bg-[#120E0C]/80 backdrop-blur-md py-4 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-3 gap-x-6 text-xs text-[#A89D91] font-light">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-3.5 h-3.5 text-[#C96D4B]" />
            <span className="tracking-wide">Sterling Rd, Nungambakkam, Chennai</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock className="w-3.5 h-3.5 text-[#5C7A72]" />
            <span className="tracking-wide">Open Daily: 12:00 PM – 12:30 AM</span>
          </div>

          <div className="flex items-center gap-2.5">
            <Car className="w-3.5 h-3.5 text-[#C96D4B]" />
            <span className="tracking-wide">Valet Available at Door</span>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-[#EAE0CE]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="tracking-wider uppercase text-[10px]">Now Serving · Rooftop Open</span>
          </div>
        </div>
      </div>
    </section>
  );
}
