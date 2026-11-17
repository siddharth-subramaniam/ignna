'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COCKTAILS, COCKTAIL_CATEGORIES, MENU_FOOTER_NOTE } from '@/data/cocktails';
import CocktailCard from './CocktailCard';
import { Info } from 'lucide-react';

export default function CocktailsSection() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filteredCocktails =
    activeTab === 'all'
      ? COCKTAILS
      : COCKTAILS.filter((c) => c.category === activeTab);

  return (
    <section id="cocktails" className="relative w-full py-28 sm:py-36 bg-[#120E0C]">
      {/* Background glow behind cocktail grid */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-[#C96D4B]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-[#C96D4B]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#C96D4B] font-medium">
              Artisanal Mixology
            </span>
            <span className="w-8 h-[1px] bg-[#C96D4B]" />
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F4EFE6] leading-tight mb-5">
            Crafted Pours. Pure Botanicals.{' '}
            <span className="italic text-[#EAE0CE]">Zero Sugar.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#A89D91] font-light max-w-2xl leading-relaxed">
            Every signature cocktail is an original distillation of local botanicals, agave syrups,
            and slow infusions — formulated to pair harmoniously with our Mediterranean kitchen.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-10 p-1.5 rounded-full bg-[#1C1613] border border-white/10 shadow-inner">
            {COCKTAIL_CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`relative px-5 py-2.5 rounded-full text-xs uppercase font-medium tracking-[0.16em] transition-all duration-300 focus:outline-none cursor-pointer ${
                    isActive
                      ? 'text-[#F4EFE6] shadow-[0_4px_15px_rgba(201,109,75,0.4)]'
                      : 'text-[#A89D91] hover:text-[#F4EFE6] hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCocktailTab"
                      className="absolute inset-0 rounded-full bg-[#C96D4B]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 18 Cocktail Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20 pt-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCocktails.map((cocktail, idx) => (
              <CocktailCard key={cocktail.id} cocktail={cocktail} index={idx} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer Editorial Note */}
        <div className="mt-20 pt-10 border-t border-white/10 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1613] border border-white/10 text-xs text-[#A89D91] max-w-4xl mx-auto font-light">
            <Info className="w-3.5 h-3.5 text-[#C96D4B] shrink-0" />
            <span className="tracking-wide">{MENU_FOOTER_NOTE}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
