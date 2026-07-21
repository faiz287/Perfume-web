'use client';

import { motion } from 'framer-motion';
import { Award, Trophy, Star, ShieldCheck } from 'lucide-react';
import { PRESS_AWARDS } from '@/data/fragrances';

export default function AwardsRecognition() {
  return (
    <section className="py-20 px-6 bg-[#070709] border-t border-[#D4AF37]/15 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold block mb-2">
            International Acclaim
          </span>
          <h2 className="text-2xl sm:text-4xl font-serif-luxury text-[#FDFBF7]">
            Press & Global Awards
          </h2>
        </div>

        {/* Press Quotes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {PRESS_AWARDS.map((p, idx) => (
            <motion.div
              key={p.publication}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-[#D4AF37]/20 flex flex-col justify-between text-center group hover:border-[#D4AF37]"
            >
              <div>
                <span className="text-xl font-serif-luxury tracking-[0.25em] text-[#D4AF37] font-bold block mb-3">
                  {p.publication}
                </span>
                <p className="text-xs text-[#D1D5DB] italic font-cormorant text-base leading-relaxed mb-4">
                  "{p.quote}"
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-[#9CA3AF] font-mono">
                {p.year} Honors Selection
              </span>
            </motion.div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="glass-panel p-8 rounded-3xl border border-[#D4AF37]/30 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-[#D4AF37]/15">
          <div className="pt-4 lg:pt-0">
            <Trophy className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
            <span className="text-3xl font-serif-luxury text-[#FDFBF7] font-bold block">4.95 / 5</span>
            <span className="text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1 block">Expert Score</span>
          </div>

          <div className="pt-4 lg:pt-0">
            <Award className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
            <span className="text-3xl font-serif-luxury text-[#FDFBF7] font-bold block">12,000+</span>
            <span className="text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1 block">VIP Club Members</span>
          </div>

          <div className="pt-4 lg:pt-0">
            <Star className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
            <span className="text-3xl font-serif-luxury text-[#FDFBF7] font-bold block">100%</span>
            <span className="text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1 block">Pure Natural Oils</span>
          </div>

          <div className="pt-4 lg:pt-0">
            <ShieldCheck className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
            <span className="text-3xl font-serif-luxury text-[#FDFBF7] font-bold block">Grasse</span>
            <span className="text-[10px] uppercase tracking-widest text-[#9CA3AF] mt-1 block">Quality Certification</span>
          </div>
        </div>
      </div>
    </section>
  );
}
