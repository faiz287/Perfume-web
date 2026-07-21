'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingBag, ShieldCheck, Sparkles, Flame, Clock } from 'lucide-react';
import Image from 'next/image';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState('100ml');
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  if (!product) return null;

  // Price modifier based on size
  const getCalculatedPrice = () => {
    if (selectedSize === '50ml') return Math.round(product.price * 0.75);
    if (selectedSize === '200ml Flacon') return Math.round(product.price * 1.6);
    return product.price;
  };

  const handleAdd = () => {
    onAddToCart({
      ...product,
      selectedSize,
      price: getCalculatedPrice(),
    }, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#070709]/90 backdrop-blur-xl"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl glass-panel rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl z-10 my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 text-[#9CA3AF] hover:text-[#D4AF37] p-2 bg-[#070709]/80 rounded-full border border-[#D4AF37]/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image Column */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#14141A] to-[#070709] p-8 flex flex-col items-center justify-center relative min-h-[350px]">
              <div className="relative w-full h-[320px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex items-center space-x-3 text-[11px] text-[#D1D5DB] bg-[#070709]/60 px-4 py-2 rounded-full border border-[#D4AF37]/20">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{product.longevity}</span>
                <span className="text-[#D4AF37]">|</span>
                <Flame className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{product.sillage}</span>
              </div>
            </div>

            {/* Right Information & Olfactory Pyramid */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                    {product.intensity}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-[#D4AF37]">
                    <Star className="w-4 h-4 fill-[#D4AF37]" />
                    <span className="font-bold text-white">{product.rating}</span>
                    <span className="text-[10px] text-[#9CA3AF]">({product.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h2 className="text-3xl font-serif-luxury text-[#FDFBF7] mb-2">
                  {product.name}
                </h2>
                <p className="text-xs text-[#9CA3AF] italic mb-4 font-cormorant text-base">
                  "{product.tagline}"
                </p>
                <p className="text-xs text-[#D1D5DB] font-light leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Olfactory Pyramid Accordion */}
                <div className="glass-panel p-4 rounded-xl border border-[#D4AF37]/20 mb-6 space-y-3">
                  <h4 className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold flex items-center space-x-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>The Olfactory Pyramid Breakdown</span>
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-start justify-between border-b border-[#D4AF37]/10 pb-2">
                      <span className="text-[#D4AF37] font-medium w-24">Top Notes:</span>
                      <span className="text-[#FDFBF7] flex-1 text-right">{product.notes.top.join(' • ')}</span>
                    </div>

                    <div className="flex items-start justify-between border-b border-[#D4AF37]/10 pb-2">
                      <span className="text-[#D4AF37] font-medium w-24">Heart Notes:</span>
                      <span className="text-[#FDFBF7] flex-1 text-right">{product.notes.heart.join(' • ')}</span>
                    </div>

                    <div className="flex items-start justify-between">
                      <span className="text-[#D4AF37] font-medium w-24">Base Notes:</span>
                      <span className="text-[#FDFBF7] flex-1 text-right">{product.notes.base.join(' • ')}</span>
                    </div>
                  </div>
                </div>

                {/* Size Selector */}
                <div className="mb-6">
                  <span className="text-[10px] uppercase tracking-widest text-[#9CA3AF] block mb-2">
                    Select Bottle Volume
                  </span>
                  <div className="grid grid-cols-3 gap-3">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 rounded-xl text-xs font-semibold transition-all border ${
                          selectedSize === size
                            ? 'bg-[#D4AF37] text-[#070709] border-[#D4AF37] shadow-md shadow-[#D4AF37]/20'
                            : 'bg-[#070709]/50 text-[#D1D5DB] border-[#D4AF37]/20 hover:border-[#D4AF37]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Add to Cart Footer */}
              <div className="pt-4 border-t border-[#D4AF37]/15">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#9CA3AF] block">Total Value</span>
                    <span className="text-2xl font-serif-luxury text-[#D4AF37] font-bold">
                      ${getCalculatedPrice() * quantity}
                    </span>
                  </div>

                  {/* Quantity selector */}
                  <div className="flex items-center space-x-3 bg-[#070709] border border-[#D4AF37]/30 px-3 py-1.5 rounded-full">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="text-[#D4AF37] font-bold text-sm px-2"
                    >
                      -
                    </button>
                    <span className="text-xs text-white font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="text-[#D4AF37] font-bold text-sm px-2"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAdd}
                  className="w-full py-4 rounded-full bg-gold-gradient hover:bg-gold-gradient-hover text-[#070709] font-bold text-xs uppercase tracking-[0.2em] shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-0.5"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{addedToast ? 'Added to Bag!' : `Add to Bag • $${getCalculatedPrice() * quantity}`}</span>
                </button>

                <div className="flex items-center justify-center space-x-2 text-[10px] text-[#9CA3AF] mt-3">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Complimentary Grasse Sample & Bespoke Gift Packaging Included</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
