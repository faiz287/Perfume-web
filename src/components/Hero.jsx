'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Award, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function Hero({ onOpenQuiz }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-noise">
      {/* Ambient Radial Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#D4AF37]/20 via-[#AA771C]/10 to-transparent rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-20 right-10 w-[300px] h-[300px] bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Brand Statement & Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 backdrop-blur-md mb-6">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-medium">
              Private Collection 2026
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-serif-luxury leading-[1.1] text-[#FDFBF7] tracking-tight mb-6">
            A Masterpiece <br />
            <span className="text-gold-gradient italic font-cormorant font-normal">
              Scent
            </span>{' '}
            Made <br />
            for the Extraordinary.
          </h1>

          <p className="text-base sm:text-lg text-[#D1D5DB] font-light leading-relaxed max-w-xl mb-10">
            Handmade in the historic fields of Grasse, France. Mixing 25-year aged Oud wood, rare May Rose, and Italian Bergamot into limited-edition custom perfumes.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-5 w-full sm:w-auto">
            <a
              href="#collections"
              className="inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full bg-gold-gradient hover:bg-gold-gradient-hover text-[#070709] font-bold text-xs uppercase tracking-[0.2em] shadow-xl shadow-[#D4AF37]/20 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenQuiz}
              className="inline-flex items-center justify-center space-x-3 px-8 py-4 rounded-full border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[#FDFBF7] hover:text-[#D4AF37] font-medium text-xs uppercase tracking-[0.2em] backdrop-blur-md transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>Scent Quiz</span>
            </button>
          </div>

          {/* Luxury Highlights Counter */}
          <div className="grid grid-cols-3 gap-6 pt-12 mt-12 border-t border-[#D4AF37]/15 w-full max-w-lg">
            <div>
              <div className="text-2xl sm:text-3xl font-serif-luxury text-[#D4AF37]">100%</div>
              <div className="text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1">Natural Extracts</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif-luxury text-[#D4AF37]">18 hrs</div>
              <div className="text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1">Long Lasting</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif-luxury text-[#D4AF37]">Grasse</div>
              <div className="text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1">Hand-Poured</div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Floating 3D Perfume Bottle Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          {/* Animated Golden Ring Aura */}
          <div className="absolute w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full border border-[#D4AF37]/30 animate-spin-slow"></div>
          <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] rounded-full border border-[#AA771C]/20 border-dashed animate-reverse-spin-slow"></div>

          {/* Floating Bottle Container */}
          <div className="relative z-10 animate-float-bottle drop-shadow-[0_25px_35px_rgba(212,175,55,0.25)]">
            <div className="relative w-[280px] h-[380px] sm:w-[340px] sm:h-[460px] overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#14141A] to-[#070709] p-4 group">
              <Image
                src="/images/hero_perfume.png"
                alt="Essence Noir Hero Perfume Bottle"
                fill
                priority
                className="object-cover object-center rounded-2xl group-hover:scale-105 transition-transform duration-700"
              />

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-[#D4AF37]/30 backdrop-blur-xl text-center">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold block mb-0.5">
                  ABSOLUTE BLACK
                </span>
                <span className="text-xs text-[#FDFBF7] font-serif-luxury italic">
                  Pure Perfume • 100ml
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Ticker Banner */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#0D0D11]/90 border-y border-[#D4AF37]/15 py-3 overflow-hidden">
        <div className="flex space-x-12 whitespace-nowrap animate-marquee text-[11px] uppercase tracking-[0.3em] text-[#D1D5DB]/80 font-medium">
          <span className="flex items-center space-x-3">
            <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Winner - Niche Perfume of the Year 2026</span>
          </span>
          <span className="text-[#D4AF37]">✦</span>
          <span className="flex items-center space-x-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Free VIP Express Worldwide Shipping</span>
          </span>
          <span className="text-[#D4AF37]">✦</span>
          <span>Sustainably Sourced Rare Ingredients</span>
          <span className="text-[#D4AF37]">✦</span>
          <span>Hand-Pressed in Grasse, France</span>
        </div>
      </div>
    </section>
  );
}
