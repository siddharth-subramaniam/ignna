'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import { MENU_SHEETS } from '@/data/venue';

export default function MenuSheetsSection() {
  const [selectedSheetIndex, setSelectedSheetIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panPosition, setPanPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const activeSheet = selectedSheetIndex !== null ? MENU_SHEETS[selectedSheetIndex] : null;

  const closeLightbox = useCallback(() => {
    setSelectedSheetIndex(null);
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  }, []);

  const goToNext = useCallback(() => {
    setSelectedSheetIndex((prev) => (prev !== null ? (prev + 1) % MENU_SHEETS.length : null));
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  }, []);

  const goToPrev = useCallback(() => {
    setSelectedSheetIndex((prev) =>
      prev !== null ? (prev - 1 + MENU_SHEETS.length) % MENU_SHEETS.length : null
    );
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  }, []);

  // Handle keyboard navigation & escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedSheetIndex === null) return;

      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSheetIndex, closeLightbox, goToNext, goToPrev]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (selectedSheetIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedSheetIndex]);

  const openLightbox = (index: number) => {
    setSelectedSheetIndex(index);
    setZoomLevel(1);
    setPanPosition({ x: 0, y: 0 });
  };

  const handleZoom = (level: number) => {
    setZoomLevel(level);
    if (level === 1) {
      setPanPosition({ x: 0, y: 0 });
    }
  };

  // Mouse drag handlers for panning when zoomed
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoomLevel <= 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - panPosition.x, y: e.clientY - panPosition.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || zoomLevel <= 1) return;
    setPanPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section id="menu-sheets" className="relative w-full py-28 sm:py-36 bg-[#161210]">
      {/* Background Decorative Accent */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[500px] bg-[#5C7A72]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-[1px] bg-[#C96D4B]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#C96D4B] font-medium">
                The Original Spread
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#F4EFE6] leading-tight">
              Original Print Menus &{' '}
              <span className="italic text-[#EAE0CE]">Sharing Boards.</span>
            </h2>
            <p className="text-base text-[#A89D91] mt-4 font-light leading-relaxed">
              Experience IGNNA&apos;s physical menu sheets exactly as served at the rooftop. Click any sheet
              to inspect high-resolution mixology specs, cellar pours, and kitchen tapas in our interactive lightbox.
            </p>
          </div>
        </div>

        {/* 4 Menu Cards Spread Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {MENU_SHEETS.map((sheet, index) => (
            <motion.div
              key={sheet.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => openLightbox(index)}
              className="group cursor-pointer flex flex-col rounded-3xl overflow-hidden bg-[#1C1613] border border-white/10 hover:border-[#C96D4B]/50 transition-all duration-500 hover:shadow-[0_20px_45px_rgba(0,0,0,0.7)]"
            >
              {/* Menu Card Image Container */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#241D19]">
                <Image
                  src={sheet.thumbnail}
                  alt={sheet.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1613] via-transparent to-black/20 opacity-80 group-hover:opacity-40 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-medium text-[#F4EFE6] bg-[#120E0C]/80 backdrop-blur-md border border-white/15">
                    {sheet.badge}
                  </span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 flex flex-col justify-between flex-1 border-t border-white/10">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-serif text-2xl font-normal text-[#F4EFE6] group-hover:text-[#EAE0CE] transition-colors">
                      {sheet.title}
                    </h3>
                    <BookOpen className="w-4 h-4 text-[#C96D4B] opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#A89D91] font-light leading-relaxed">
                    {sheet.subtitle}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-end text-xs text-[#EAE0CE]/70">
                  <span className="text-[#C96D4B] group-hover:translate-x-1 transition-transform flex items-center gap-1 font-medium">
                    Open Reader →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Full-Screen Interactive Zoomable Lightbox Modal */}
      <AnimatePresence>
        {selectedSheetIndex !== null && activeSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0C0A09]/95 backdrop-blur-2xl text-[#F4EFE6]"
          >
            {/* Lightbox Top Control Bar */}
            <div className="w-full flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#120E0C]/80 z-20">
              <div className="flex items-center gap-4">
                <span className="font-serif text-lg sm:text-xl font-normal tracking-wide text-[#F4EFE6]">
                  {activeSheet.title}
                </span>
                <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider text-[#A89D91] bg-white/5 border border-white/10">
                  Sheet {selectedSheetIndex + 1} of {MENU_SHEETS.length}
                </span>
              </div>

              {/* Center Zoom Controls */}
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/5 p-1 rounded-full border border-white/10">
                <button
                  onClick={() => handleZoom(1)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    zoomLevel === 1 ? 'bg-[#C96D4B] text-white' : 'text-[#A89D91] hover:text-white'
                  }`}
                >
                  1x
                </button>
                <button
                  onClick={() => handleZoom(1.5)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    zoomLevel === 1.5 ? 'bg-[#C96D4B] text-white' : 'text-[#A89D91] hover:text-white'
                  }`}
                >
                  1.5x
                </button>
                <button
                  onClick={() => handleZoom(2)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    zoomLevel === 2 ? 'bg-[#C96D4B] text-white' : 'text-[#A89D91] hover:text-white'
                  }`}
                >
                  2x
                </button>
                {zoomLevel > 1 && (
                  <button
                    onClick={() => {
                      setZoomLevel(1);
                      setPanPosition({ x: 0, y: 0 });
                    }}
                    title="Reset Position"
                    className="p-1.5 rounded-full text-[#A89D91] hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Close Button */}
              <div className="flex items-center gap-2">
                <button
                  onClick={closeLightbox}
                  className="p-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close menu lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Interactive Image Display Area with Panning */}
            <div
              className={`relative flex-1 w-full h-full flex items-center justify-center overflow-hidden p-4 select-none ${
                zoomLevel > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'
              }`}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              <div
                style={{
                  transform: `scale(${zoomLevel}) translate(${panPosition.x / zoomLevel}px, ${
                    panPosition.y / zoomLevel
                  }px)`,
                  transition: isDragging ? 'none' : 'transform 0.25s ease-out',
                }}
                className="relative max-w-[90vw] max-h-[80vh] w-auto h-auto flex items-center justify-center shadow-2xl rounded-xl overflow-hidden border border-white/15"
              >
                <Image
                  src={activeSheet.image}
                  alt={activeSheet.title}
                  width={1683}
                  height={1190}
                  priority
                  unoptimized
                  className="max-w-[85vw] max-h-[78vh] w-auto h-auto object-contain rounded-lg"
                  draggable={false}
                />
              </div>

              {/* Left Arrow Navigation */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToPrev();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-[#120E0C]/80 hover:bg-[#C96D4B] text-white border border-white/20 transition-all duration-300 shadow-2xl backdrop-blur-md cursor-pointer"
                aria-label="Previous menu sheet"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Right Arrow Navigation */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  goToNext();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-[#120E0C]/80 hover:bg-[#C96D4B] text-white border border-white/20 transition-all duration-300 shadow-2xl backdrop-blur-md cursor-pointer"
                aria-label="Next menu sheet"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Footer Bar */}
            <div className="w-full border-t border-white/10 px-6 py-3 bg-[#120E0C]/90 text-xs text-[#A89D91] flex items-center justify-between z-20">
              <span className="font-light">
                {activeSheet.subtitle}
              </span>
              <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider">
                <span className="hidden md:inline">Use arrows / drag to pan</span>
                <span className="text-[#EAE0CE]">Press Esc to close</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
