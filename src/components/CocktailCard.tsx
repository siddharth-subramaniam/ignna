'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Utensils, GlassWater } from 'lucide-react';
import { Cocktail } from '@/data/cocktails';
import CocktailGlassSvg from './CocktailGlassSvg';

interface CocktailCardProps {
  cocktail: Cocktail;
  index: number;
}

export default function CocktailCard({ cocktail, index }: CocktailCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group relative flex flex-col justify-between pt-16 pb-7 px-6 rounded-3xl bg-[#1C1613] border border-white/10 hover:border-[#C96D4B]/40 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
    >
      {/* Top Levitating Glass Cutout */}
      <div className="absolute -top-12 left-0 right-0 flex justify-center pointer-events-none z-10">
        <motion.div
          whileHover={{ y: -6, scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="relative w-36 h-40 flex items-center justify-center filter drop-shadow-[0_18px_24px_rgba(0,0,0,0.65)] group-hover:drop-shadow-[0_24px_30px_rgba(201,109,75,0.25)] transition-all duration-500"
        >
          {!imageError ? (
            <Image
              src={cocktail.image}
              alt={cocktail.name}
              fill
              sizes="144px"
              onError={() => setImageError(true)}
              className="object-contain"
            />
          ) : (
            <div className="w-24 h-28 flex items-center justify-center">
              <CocktailGlassSvg type={cocktail.glassware} color="#C96D4B" />
            </div>
          )}
        </motion.div>
      </div>

      {/* Card Content Top */}
      <div className="mt-8 flex flex-col">
        {/* Category & Glassware Tag */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#C96D4B] bg-[#C96D4B]/10 px-2.5 py-1 rounded-full border border-[#C96D4B]/20">
            {cocktail.categoryLabel}
          </span>
          <span className="text-[11px] text-[#A89D91]/80 tracking-wider flex items-center gap-1 font-light">
            <GlassWater className="w-3 h-3 text-[#5C7A72]" />
            {cocktail.glassware}
          </span>
        </div>

        {/* Drink Name & Price */}
        <div className="flex items-baseline justify-between gap-3 mb-3">
          <h3 className="font-serif text-2xl sm:text-[26px] font-normal tracking-wide text-[#F4EFE6] group-hover:text-[#EAE0CE] transition-colors">
            {cocktail.name}
          </h3>
          <span className="font-serif text-xl sm:text-2xl font-medium text-[#C96D4B] shrink-0">
            {cocktail.formattedPrice}
          </span>
        </div>

        {/* Tracked Uppercase Ingredients */}
        <div className="mb-4">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#A89D91] leading-relaxed font-normal">
            {cocktail.ingredients.join(' · ')}
          </p>
        </div>

        {/* Tasting Profile Line */}
        <div className="pt-3 border-t border-white/10 mb-4">
          <div className="flex items-center gap-1.5 text-xs text-[#EAE0CE] font-light italic">
            <Sparkles className="w-3.5 h-3.5 text-[#C96D4B] shrink-0" />
            <span>&ldquo;{cocktail.tastingNotes}&rdquo;</span>
          </div>
        </div>
      </div>

      {/* Card Content Bottom: Food Pairing Badge (if signature) */}
      <div className="mt-auto pt-2">
        {cocktail.pairing ? (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/10 group-hover:border-[#C96D4B]/20 transition-colors">
            <div className="flex items-center gap-2">
              <Utensils className="w-3.5 h-3.5 text-[#5C7A72]" />
              <span className="text-[10px] uppercase tracking-[0.15em] text-[#A89D91] font-medium">
                Paired With:
              </span>
            </div>
            <span className="text-xs text-[#F4EFE6] font-medium">
              {cocktail.pairing}
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/5">
            <span className="text-[10px] uppercase tracking-[0.15em] text-[#A89D91]/70">
              Zero Artificial Syrups
            </span>
            <span className="text-[11px] text-[#5C7A72] font-medium tracking-wider">
              100% Botanical
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
