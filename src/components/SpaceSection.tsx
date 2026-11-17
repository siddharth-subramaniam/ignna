'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Wind } from 'lucide-react';

export default function SpaceSection() {
  return (
    <section id="space" className="relative w-full py-28 sm:py-36 bg-[#120E0C] overflow-hidden">
      {/* Background Subtle Gradient Accents */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] rounded-full bg-[#C96D4B]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-10%] w-[500px] h-[500px] rounded-full bg-[#5C7A72]/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#C96D4B]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#C96D4B] font-medium">
                The Architecture
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.15] text-[#F4EFE6] mb-8">
              Where Moroccan Warmth <br />
              <span className="italic text-[#EAE0CE]">Meets Chennai Skies.</span>
            </h2>

            <div className="space-y-6 text-[#A89D91] text-base leading-relaxed font-light">
              <p>
                Perched high on Sterling Road in Nungambakkam, IGNNA unfolds as a slow-crafted
                architectural dialogue between North African warmth and coastal Indian air.
                Lime-washed terracotta surfaces hold the midday sun, while woven rattan, draped linen
                canopies, and verdigris copper lanterns evoke the timeless ease of Mediterranean riads.
              </p>
              <p>
                From breezy sunlit afternoon lunches featuring botanical spritzes to the transition into
                twilight, the atmosphere deepens. As the sun sinks below the city skyline, amber lanterns
                glow against raw textured plaster, ice strikes crystal glasses, and live house sounds carry
                into the midnight breeze.
              </p>
            </div>

            {/* Architecture Highlights Pill Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/10">
              <div className="flex flex-col">
                <span className="font-serif text-2xl text-[#C96D4B] font-medium">100%</span>
                <span className="text-xs uppercase tracking-wider text-[#A89D91] mt-1">Open-Air Canopy</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl text-[#5C7A72] font-medium">Raw</span>
                <span className="text-xs uppercase tracking-wider text-[#A89D91] mt-1">Lime Terracotta</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl text-[#EAE0CE] font-medium">Verdigris</span>
                <span className="text-xs uppercase tracking-wider text-[#A89D91] mt-1">Copper Lanterns</span>
              </div>
            </div>

            {/* Quote / Editorial Note */}
            <div className="mt-8 p-5 rounded-2xl bg-[#1C1613] border border-white/10 flex items-start gap-4">
              <div className="p-2.5 rounded-full bg-[#C96D4B]/15 text-[#C96D4B] shrink-0 mt-0.5">
                <Wind className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-[#F4EFE6] italic font-serif leading-relaxed">
                  &ldquo;A terrace designed for lingering — where time slows, glasses clink, and the canopy breathes with the breeze.&rdquo;
                </p>
                <span className="block text-[11px] uppercase tracking-widest text-[#A89D91] mt-2">
                  IGNNA Design Philosophy · Nungambakkam
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Staggered 3-Photo Editorial Collage (Pure Images, No Labels) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative grid grid-cols-12 gap-4 sm:gap-6 items-center">
              
              {/* Photo 1: Entrance Arch (Tall rounded arch frame) */}
              <div className="col-span-7 relative group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[140px] rounded-b-2xl border border-white/15 shadow-2xl bg-[#1C1613]">
                  <Image
                    src="/images/entrance.jpg"
                    alt="IGNNA Terracotta Arched Entrance"
                    fill
                    sizes="(max-width: 768px) 60vw, 30vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                {/* Decorative border arch accent */}
                <div className="absolute -inset-2 rounded-t-[150px] rounded-b-3xl border border-[#C96D4B]/30 -z-10 pointer-events-none" />
              </div>

              {/* Stacked Photos on the Right */}
              <div className="col-span-5 flex flex-col gap-4 sm:gap-6">
                
                {/* Photo 2: Lamps (Verdigris copper lanterns) */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 shadow-xl bg-[#1C1613] group">
                  <Image
                    src="/images/lamps.jpg"
                    alt="Verdigris Copper Pendant Lanterns"
                    fill
                    sizes="(max-width: 768px) 40vw, 20vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Photo 3: Stairs (Patterned stair tiles with rope handrail) */}
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 shadow-xl bg-[#1C1613] group">
                  <Image
                    src="/images/stairs.jpg"
                    alt="Patterned Stair Tiles and Handrail"
                    fill
                    sizes="(max-width: 768px) 40vw, 20vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
