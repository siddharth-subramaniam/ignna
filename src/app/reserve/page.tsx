'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Phone,
  ShieldCheck,
  Share2,
  Car,
  RefreshCw,
} from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import {
  VENUE_INFO,
  RESERVATION_ZONES,
  RESERVATION_SESSIONS,
  PARTY_SIZES,
} from '@/data/venue';

export default function ReservePage() {
  const [selectedZone, setSelectedZone] = useState<string>('rooftop');
  const [selectedParty, setSelectedParty] = useState<string>('2');
  const [selectedSession, setSelectedSession] = useState<string>('sunset');
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [guestName, setGuestName] = useState<string>('');
  const [guestPhone, setGuestPhone] = useState<string>('');
  const [guestOccasion, setGuestOccasion] = useState<string>('Date Night & Cocktails');
  const [specialRequests, setSpecialRequests] = useState<string>('');

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>('');

  const occasions = [
    'Date Night & Cocktails',
    'Birthday Celebration',
    'Anniversary',
    'Casual Gathering',
    'Business Evening',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestPhone) return;

    // Generate reference code
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setBookingRef(`#IGN-${randomCode}`);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentZone = RESERVATION_ZONES.find((z) => z.id === selectedZone);
  const currentSession = RESERVATION_SESSIONS.find((s) => s.id === selectedSession);

  const getWhatsAppShareUrl = () => {
    const text = encodeURIComponent(
      `Hello IGNNA Concierge, I would like to reserve a table:\nRef: ${bookingRef}\nGuest: ${guestName}\nZone: ${currentZone?.name}\nDate: ${selectedDate}\nSession: ${currentSession?.label} (${currentSession?.time})\nParty: ${selectedParty} Guests\nOccasion: ${guestOccasion}`
    );
    return `https://wa.me/919840000000?text=${text}`;
  };

  return (
    <div className="min-h-screen bg-[#120E0C] text-[#F4EFE6] selection:bg-[#C96D4B]/30 pb-24">
      
      {/* Top Header Navigation */}
      <header className="border-b border-white/10 bg-[#120E0C]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A89D91] hover:text-[#F4EFE6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C96D4B]" />
            <span>Return to IGNNA</span>
          </Link>

          <div className="flex items-center">
            <BrandLogo variant="white" className="h-6 sm:h-7 w-auto" />
          </div>

          <div className="w-28 hidden sm:block" />
        </div>
      </header>

      {/* Hero Intro */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-10">
        <div className="flex flex-col max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[1px] bg-[#C96D4B]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#C96D4B] font-medium">
              Table Reservation
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F4EFE6] leading-tight mb-4">
            Reserve Your Evening{' '}
            <span className="italic text-[#EAE0CE]">Above Sterling Road.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#A89D91] font-light leading-relaxed">
            Select your preferred rooftop zone, dining party size, and session time. Each table is
            prepared with personalized service, botanical sips, and our Mediterranean kitchen spread.
          </p>
        </div>
      </div>

      {/* Main Two-Column Split Layout */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* ================= LEFT COLUMN: INTERACTIVE BOOKING UI ================= */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                /* Booking Form */
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-10"
                >
                  {/* Step 1: Zone Selector Cards */}
                  <div>
                    <label className="block text-xs uppercase tracking-[0.2em] text-[#EAE0CE] font-medium mb-4">
                      1. Choose Your Preferred Zone
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {RESERVATION_ZONES.map((zone) => {
                        const isSelected = selectedZone === zone.id;
                        return (
                          <div
                            key={zone.id}
                            onClick={() => setSelectedZone(zone.id)}
                            className={`cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                              isSelected
                                ? 'border-[#C96D4B] bg-[#1C1613] shadow-[0_0_25px_rgba(201,109,75,0.25)] ring-1 ring-[#C96D4B]'
                                : 'border-white/10 bg-[#181310] hover:border-white/20'
                            }`}
                          >
                            <div className="relative aspect-[16/10] w-full bg-[#201A16]">
                              <Image
                                src={zone.image}
                                alt={zone.name}
                                fill
                                sizes="220px"
                                className="object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1613] via-transparent to-black/20" />
                              <div className="absolute top-2.5 right-2.5">
                                <div
                                  className={`w-5 h-5 rounded-full flex items-center justify-center border transition-colors ${
                                    isSelected
                                      ? 'bg-[#C96D4B] border-[#C96D4B] text-white'
                                      : 'border-white/30 bg-black/40'
                                  }`}
                                >
                                  {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                                </div>
                              </div>
                            </div>

                            <div className="p-3.5">
                              <h3 className="font-serif text-base font-normal text-[#F4EFE6] mb-1">
                                {zone.name}
                              </h3>
                              <p className="text-[11px] text-[#A89D91] font-light leading-snug line-clamp-2">
                                {zone.description}
                              </p>
                              <span className="inline-block mt-2 text-[10px] uppercase tracking-wider text-[#C96D4B]">
                                {zone.capacity}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Party Size & Date Picker */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Party Size Pills */}
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-[#EAE0CE] font-medium mb-3">
                        2. Party Size
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {PARTY_SIZES.map((size) => {
                          const isSelected = selectedParty === size.id;
                          return (
                            <button
                              type="button"
                              key={size.id}
                              onClick={() => setSelectedParty(size.id)}
                              className={`py-3 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-[#C96D4B] text-white border-[#C96D4B] shadow-[0_4px_15px_rgba(201,109,75,0.35)]'
                                  : 'bg-[#1C1613] text-[#A89D91] border-white/10 hover:text-white hover:border-white/25'
                              }`}
                            >
                              <div className="text-xs uppercase tracking-wider font-medium">
                                {size.label}
                              </div>
                              <div className="text-[10px] opacity-70 font-light">
                                {size.subtitle}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Date Picker */}
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-[#EAE0CE] font-medium mb-3">
                        3. Reservation Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full bg-[#1C1613] border border-white/15 rounded-xl py-3 px-4 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#C96D4B] transition-colors"
                          required
                        />
                      </div>
                      <span className="block text-[11px] text-[#A89D91] mt-2 font-light">
                        Bookings open up to 14 days in advance.
                      </span>
                    </div>
                  </div>

                  {/* Step 3: Session Time Slots */}
                  <div>
                    <label className="block text-xs uppercase tracking-[0.2em] text-[#EAE0CE] font-medium mb-3">
                      4. Select Dining Session
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {RESERVATION_SESSIONS.map((session) => {
                        const isSelected = selectedSession === session.id;
                        return (
                          <button
                            type="button"
                            key={session.id}
                            onClick={() => setSelectedSession(session.id)}
                            className={`p-3.5 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? 'bg-[#1C1613] border-[#C96D4B] ring-1 ring-[#C96D4B] shadow-[0_4px_15px_rgba(201,109,75,0.2)]'
                                : 'bg-[#181310] border-white/10 hover:border-white/20'
                            }`}
                          >
                            <div>
                              <div className="text-xs uppercase tracking-wider font-medium text-[#F4EFE6]">
                                {session.label}
                              </div>
                              <div className="text-[11px] text-[#A89D91] font-light">
                                {session.desc}
                              </div>
                            </div>
                            <div className="font-serif text-sm font-semibold text-[#C96D4B] shrink-0 pl-3">
                              {session.time}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 4: Guest Details & Occasion */}
                  <div className="p-6 rounded-2xl bg-[#1C1613] border border-white/10 space-y-4">
                    <span className="block text-xs uppercase tracking-[0.2em] text-[#EAE0CE] font-medium">
                      5. Guest Information
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#A89D91] mb-1.5 font-light">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="e.g. Siddharth Subramaniam"
                          required
                          className="w-full bg-[#120E0C] border border-white/15 rounded-xl py-2.5 px-3.5 text-sm text-[#F4EFE6] placeholder:text-[#A89D91]/40 focus:outline-none focus:border-[#C96D4B] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#A89D91] mb-1.5 font-light">
                          Phone Number (WhatsApp) *
                        </label>
                        <input
                          type="tel"
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="+91 98400 00000"
                          required
                          className="w-full bg-[#120E0C] border border-white/15 rounded-xl py-2.5 px-3.5 text-sm text-[#F4EFE6] placeholder:text-[#A89D91]/40 focus:outline-none focus:border-[#C96D4B] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#A89D91] mb-1.5 font-light">
                          Occasion
                        </label>
                        <select
                          value={guestOccasion}
                          onChange={(e) => setGuestOccasion(e.target.value)}
                          className="w-full bg-[#120E0C] border border-white/15 rounded-xl py-2.5 px-3.5 text-sm text-[#F4EFE6] focus:outline-none focus:border-[#C96D4B] transition-colors"
                        >
                          {occasions.map((occ) => (
                            <option key={occ} value={occ} className="bg-[#120E0C] text-[#F4EFE6]">
                              {occ}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] uppercase tracking-wider text-[#A89D91] mb-1.5 font-light">
                          Special Dietary / Seating Notes
                        </label>
                        <input
                          type="text"
                          value={specialRequests}
                          onChange={(e) => setSpecialRequests(e.target.value)}
                          placeholder="e.g. High table, vegetarian pairing"
                          className="w-full bg-[#120E0C] border border-white/15 rounded-xl py-2.5 px-3.5 text-sm text-[#F4EFE6] placeholder:text-[#A89D91]/40 focus:outline-none focus:border-[#C96D4B] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full text-xs uppercase tracking-[0.2em] font-medium text-white bg-[#C96D4B] hover:bg-[#b55d3d] transition-all duration-300 shadow-[0_8px_30px_rgba(201,109,75,0.4)] hover:shadow-[0_12px_35px_rgba(201,109,75,0.6)] hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Confirm Table Reservation</span>
                    </button>
                    <span className="block text-center text-[11px] text-[#A89D91] mt-3 font-light">
                      Instant reservation hold · No upfront payment required
                    </span>
                  </div>
                </motion.form>
              ) : (
                /* ================= DIGITAL BOARDING PASS / CONFIRMATION CARD ================= */
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-3xl bg-[#1C1613] border border-[#C96D4B]/40 shadow-2xl overflow-hidden"
                >
                  {/* Top Confirmation Header */}
                  <div className="p-8 bg-gradient-to-br from-[#241D19] to-[#1C1613] border-b border-white/10 text-center relative">
                    <div className="w-14 h-14 rounded-full bg-[#C96D4B]/20 border border-[#C96D4B] flex items-center justify-center mx-auto mb-4 text-[#C96D4B]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.25em] text-[#C96D4B] font-semibold block mb-1">
                      Table Reserved Successfully
                    </span>
                    <h3 className="font-serif text-3xl font-normal text-[#F4EFE6] mb-2">
                      See You at IGNNA
                    </h3>
                    <p className="text-xs text-[#A89D91] font-light max-w-sm mx-auto">
                      Your evening above Sterling Road is confirmed. We look forward to welcoming you.
                    </p>

                    <div className="mt-4 inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-xs tracking-widest text-[#EAE0CE]">
                      REF: {bookingRef}
                    </div>
                  </div>

                  {/* Pass Body Details */}
                  <div className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-[#A89D91] uppercase tracking-wider text-[10px] block mb-1 font-light">
                          Guest Name
                        </span>
                        <span className="text-sm font-medium text-[#F4EFE6]">{guestName}</span>
                      </div>
                      <div>
                        <span className="text-[#A89D91] uppercase tracking-wider text-[10px] block mb-1 font-light">
                          Phone Contact
                        </span>
                        <span className="text-sm font-medium text-[#F4EFE6]">{guestPhone}</span>
                      </div>
                      <div>
                        <span className="text-[#A89D91] uppercase tracking-wider text-[10px] block mb-1 font-light">
                          Date & Session
                        </span>
                        <span className="text-sm font-medium text-[#EAE0CE]">
                          {selectedDate} · {currentSession?.time}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#A89D91] uppercase tracking-wider text-[10px] block mb-1 font-light">
                          Party Size & Zone
                        </span>
                        <span className="text-sm font-medium text-[#F4EFE6]">
                          {selectedParty} Guests · {currentZone?.name}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#A89D91]">
                      <span>Occasion: <strong className="text-[#F4EFE6] font-normal">{guestOccasion}</strong></span>
                      <span className="text-[#5C7A72]">Complimentary Valet</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <a
                        href={getWhatsAppShareUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 px-5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs uppercase tracking-wider font-medium text-center flex items-center justify-center gap-2 transition-colors shadow-lg"
                      >
                        <Share2 className="w-4 h-4" />
                        <span>Share Details via WhatsApp</span>
                      </a>

                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="py-3 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs uppercase tracking-wider text-[#A89D91] hover:text-[#F4EFE6] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Modify Reservation</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ================= RIGHT COLUMN: POLICIES & CONCIERGE ================= */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Direct Call Concierge Card */}
            <div className="p-7 rounded-3xl bg-gradient-to-br from-[#1C1613] to-[#241D19] border border-white/10 shadow-xl">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#C96D4B] font-semibold block mb-2">
                Direct Host & Concierge
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#F4EFE6] mb-2">
                Prefer to Call Directly?
              </h3>
              <p className="text-xs text-[#A89D91] font-light leading-relaxed mb-5">
                Our reservations host is available daily from 11:30 AM to assist with special dietary
                pairings, private terrace takeovers, and group table arrangements.
              </p>

              <a
                href={`tel:${VENUE_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 rounded-full bg-[#C96D4B]/15 hover:bg-[#C96D4B] border border-[#C96D4B]/40 hover:border-[#C96D4B] text-xs uppercase tracking-[0.16em] text-[#F4EFE6] transition-all duration-300 font-medium"
              >
                <Phone className="w-4 h-4 text-[#C96D4B] group-hover:text-white" />
                <span>Call {VENUE_INFO.phone}</span>
              </a>
            </div>

            {/* House Policies Card */}
            <div className="p-7 rounded-3xl bg-[#1C1613] border border-white/10 space-y-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#5C7A72]" />
                <span className="text-xs uppercase tracking-[0.2em] text-[#5C7A72] font-semibold">
                  House Etiquette & Policies
                </span>
              </div>

              <div className="space-y-4">
                {VENUE_INFO.policies.map((p, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="text-xs text-[#F4EFE6] font-medium mb-1">
                      {p.title}
                    </span>
                    <span className="text-[11px] text-[#A89D91] font-light leading-relaxed">
                      {p.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Valet & Arrival Card */}
            <div className="p-6 rounded-2xl bg-[#1C1613] border border-white/10 flex items-start gap-4">
              <div className="p-3 rounded-full bg-white/5 text-[#C96D4B] shrink-0">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-[#F4EFE6] font-medium mb-1">
                  Valet Arrival on Sterling Road
                </h4>
                <p className="text-[11px] text-[#A89D91] font-light leading-relaxed">
                  Drive up directly to the arched wrought-iron entrance on Sterling Road. Our valet
                  team will park your vehicle while you ascend the terracotta staircase to the rooftop.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
