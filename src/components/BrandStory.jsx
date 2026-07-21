'use client';

import { motion } from 'framer-motion';
import { Sparkles, Compass, ShieldCheck, Feather } from 'lucide-react';
import Image from 'next/image';

export default function BrandStory() {
  const milestones = [
    { year: '1894', title: 'The Founding in Grasse', desc: 'Established in Grasse, France, making custom floral perfumes for European royal families.' },
    { year: '1952', title: 'Royal Award of Excellence', desc: 'Awarded high royal honors for making premium amber perfumes for royal courts.' },
    { year: '2026', title: 'The Essence Noir Collection', desc: 'Releasing limited edition private bottles with 25-year aged rare Oud wood.' },
  ];

  return (
    <section id="heritage" className="py-24 px-6 relative bg-[#0B0B0F] border-y border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Story & Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5">
              <Compass className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                Luxury Perfume History
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif-luxury text-[#FDFBF7] tracking-tight leading-tight">
              The Art of Time, <br />
              <span className="text-gold-gradient italic font-cormorant font-normal">
                Passion & Rare Ingredients
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#D1D5DB] font-light leading-relaxed">
              At Essence Noir, we believe true luxury takes time. Every perfume is aged for 6 months in oak barrels, letting the flower oils and aged woods blend into a beautiful scent.
            </p>

            {/* Quote Block */}
            <div className="p-6 rounded-2xl glass-panel border-l-2 border-l-[#D4AF37] border-y-0 border-r-0 italic font-cormorant text-lg text-[#FDFBF7]">
              "A perfume is not just a smell; it is an invisible part of who you are, a memory kept in a bottle, staying long after you have walked away."
              <span className="block mt-3 text-xs not-italic font-montserrat uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                — Jean-Luc Laurent, Master Perfumer
              </span>
            </div>

            {/* Heritage Timeline */}
            <div className="pt-4 space-y-6">
              <h3 className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                History of Craftsmanship
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {milestones.map((m) => (
                  <div key={m.year} className="glass-panel p-4 rounded-xl border border-[#D4AF37]/15">
                    <span className="text-2xl font-serif-luxury text-[#D4AF37] font-bold block mb-1">
                      {m.year}
                    </span>
                    <h4 className="text-xs font-semibold text-white mb-1">{m.title}</h4>
                    <p className="text-[11px] text-[#9CA3AF] leading-normal">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Visual Art & Craft Badges */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full h-[480px] rounded-3xl overflow-hidden border border-[#D4AF37]/30 glass-panel">
              <Image
                src="/images/hero_perfume.png"
                alt="Heritage Craftsmanship"
                fill
                className="object-cover object-center filter brightness-90 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent"></div>

              {/* Overlay Stat Cards */}
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-3">
                <div className="glass-panel p-3.5 rounded-xl border border-[#D4AF37]/30 text-center">
                  <Feather className="w-4 h-4 text-[#D4AF37] mx-auto mb-1" />
                  <span className="text-xs text-white font-bold block">100% Hand-Poured</span>
                  <span className="text-[9px] text-[#9CA3AF] uppercase tracking-wider">In Grasse, France</span>
                </div>

                <div className="glass-panel p-3.5 rounded-xl border border-[#D4AF37]/30 text-center">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37] mx-auto mb-1" />
                  <span className="text-xs text-white font-bold block">No Synthetic Ingredients</span>
                  <span className="text-[9px] text-[#9CA3AF] uppercase tracking-wider">Pure Organic Oils</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
