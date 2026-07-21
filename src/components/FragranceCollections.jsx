'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Eye, ShoppingBag, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { FRAGRANCES } from '@/data/fragrances';

export default function FragranceCollections({ onSelectProduct, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Noir Private Collection', 'Floral Perfumes', 'Amber & Oud Wood', 'Fresh Citrus'];

  const filteredFragrances = activeCategory === 'All'
    ? FRAGRANCES
    : FRAGRANCES.filter(f => f.category === activeCategory);

  return (
    <section id="collections" className="py-24 px-6 relative bg-[#070709] bg-noise">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/5 mb-4">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-medium">
              Masterpiece Scents
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury text-[#FDFBF7] tracking-tight mb-4">
            Signature Fragrances Collection
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] font-light leading-relaxed">
            Each perfume is made with rare ingredients, aged tree resins, and handmade flower oils. Explore our private collections.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gold-gradient text-[#070709] font-bold shadow-lg shadow-[#D4AF37]/20 scale-105'
                    : 'glass-panel text-[#D1D5DB] hover:text-[#D4AF37] hover:border-[#D4AF37]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence mode="wait">
            {filteredFragrances.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col justify-between group relative"
              >
                {/* Badge */}
                {item.badge && (
                  <div className="absolute top-4 left-4 z-20 bg-[#070709]/80 backdrop-blur-md border border-[#D4AF37]/40 px-3 py-1 rounded-full text-[9px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                    {item.badge}
                  </div>
                )}

                {/* Perfume Image Box */}
                <div className="relative w-full h-80 bg-gradient-to-b from-[#14141A] to-[#070709] p-6 overflow-hidden flex items-center justify-center">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Hover Quick Actions Overlay */}
                  <div className="absolute inset-0 bg-[#070709]/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center space-y-3 p-4 z-20">
                    <button
                      onClick={() => onSelectProduct(item)}
                      className="w-full max-w-[180px] py-2.5 rounded-full bg-[#FDFBF7] text-[#070709] text-xs uppercase tracking-widest font-bold flex items-center justify-center space-x-2 hover:bg-[#D4AF37] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>

                    <button
                      onClick={() => onAddToCart(item)}
                      className="w-full max-w-[180px] py-2.5 rounded-full bg-[#070709] border border-[#D4AF37] text-[#D4AF37] text-xs uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 hover:bg-[#D4AF37] hover:text-[#070709] transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>

                {/* Product Content Details */}
                <div className="p-6 flex flex-col flex-grow justify-between border-t border-[#D4AF37]/10">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37]">
                        {item.category}
                      </span>
                      <div className="flex items-center space-x-1 text-xs text-[#D4AF37]">
                        <Star className="w-3.5 h-3.5 fill-[#D4AF37]" />
                        <span className="font-semibold text-white">{item.rating}</span>
                        <span className="text-[10px] text-[#9CA3AF]">({item.reviewsCount})</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-serif-luxury text-[#FDFBF7] mb-1 group-hover:text-[#D4AF37] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#9CA3AF] line-clamp-2 mb-4 font-light">
                      {item.tagline}
                    </p>

                    {/* Key Notes Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {item.notes.top.slice(0, 2).concat(item.notes.base.slice(0, 1)).map((note) => (
                        <span
                          key={note}
                          className="bg-[#181820] text-[#D1D5DB] border border-[#D4AF37]/20 text-[9px] px-2 py-0.5 rounded-md"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#D4AF37]/10">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-widest text-[#9CA3AF]">Price</span>
                      <span className="text-lg font-serif-luxury text-[#D4AF37] font-bold">
                        ${item.price}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectProduct(item)}
                      className="text-xs uppercase tracking-widest text-[#FDFBF7] hover:text-[#D4AF37] underline underline-offset-4 font-medium"
                    >
                      Scent Details →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
