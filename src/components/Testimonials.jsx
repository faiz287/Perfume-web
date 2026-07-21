'use client';

import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import { TESTIMONIALS } from '@/data/fragrances';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 px-6 relative bg-[#0D0D11] border-t border-[#D4AF37]/15">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold block mb-2">
            Customer Reviews
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury text-[#FDFBF7] tracking-tight mb-4">
            What Our Customers Say
          </h2>
          <p className="text-sm text-[#9CA3AF] font-light">
            Read honest reviews from perfume lovers, fashion editors, and members worldwide.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-panel glass-panel-hover p-8 rounded-3xl flex flex-col justify-between relative"
            >
              <Quote className="w-8 h-8 text-[#D4AF37]/20 absolute top-6 right-6" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-4 text-[#D4AF37]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#D1D5DB] font-light leading-relaxed mb-6 italic font-cormorant text-base">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/15 flex items-center space-x-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#D4AF37]/40 flex-shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xs font-serif-luxury text-white font-bold flex items-center space-x-1.5">
                    <span>{t.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </h3>
                  <span className="text-[10px] text-[#9CA3AF] block">{t.title} • {t.location}</span>
                  <span className="text-[9px] text-[#D4AF37] uppercase tracking-widest block font-medium mt-0.5">
                    Verified Purchase: {t.purchased}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
