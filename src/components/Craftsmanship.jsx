'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MapPin, Calendar, Flame } from 'lucide-react';
import Image from 'next/image';
import { INGREDIENTS } from '@/data/fragrances';

export default function Craftsmanship() {
  const [selectedIngredient, setSelectedIngredient] = useState(INGREDIENTS[0]);

  return (
    <section id="craftsmanship" className="py-24 px-6 relative bg-[#070709] bg-noise">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 mb-4">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
              Premium Raw Materials
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury text-[#FDFBF7] tracking-tight mb-4">
            Rare and Special Ingredients
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] font-light">
            We travel to Grasse, Koh Kong, and Calabria to get natural extracts made using old traditional methods.
          </p>
        </div>

        {/* Interactive Ingredients Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Cards List */}
          <div className="lg:col-span-5 space-y-4">
            {INGREDIENTS.map((ing) => (
              <div
                key={ing.id}
                onClick={() => setSelectedIngredient(ing)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  selectedIngredient.id === ing.id
                    ? 'bg-[#14141C] border-[#D4AF37] shadow-xl shadow-[#D4AF37]/10 scale-[1.02]'
                    : 'glass-panel border-[#D4AF37]/15 hover:border-[#D4AF37]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{ing.origin}</span>
                  </span>
                  <span className="text-[10px] text-[#9CA3AF] flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-[#D4AF37]" />
                    <span>{ing.harvestTime}</span>
                  </span>
                </div>
                <h3 className="text-xl font-serif-luxury text-[#FDFBF7] mb-1">
                  {ing.title}
                </h3>
                <p className="text-xs text-[#9CA3AF] font-light line-clamp-2">
                  {ing.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right Showcase Box */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 flex flex-col justify-between relative overflow-hidden">
            <div className="relative w-full h-[320px] rounded-2xl overflow-hidden mb-6 border border-[#D4AF37]/20">
              <Image
                src={selectedIngredient.image}
                alt={selectedIngredient.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-[#070709]/80 backdrop-blur-md p-4 rounded-xl border border-[#D4AF37]/30">
                <p className="text-xs italic font-cormorant text-[#FDFBF7] text-base">
                  "{selectedIngredient.quote}"
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#D4AF37] font-semibold mb-2">
                <Flame className="w-4 h-4 text-[#D4AF37]" />
                <span>Traditional Extraction Method</span>
              </div>
              <h4 className="text-2xl font-serif-luxury text-[#FDFBF7] mb-2">
                {selectedIngredient.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#D1D5DB] font-light leading-relaxed">
                {selectedIngredient.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
