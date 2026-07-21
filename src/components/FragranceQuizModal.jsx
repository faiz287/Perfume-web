'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { FRAGRANCES } from '@/data/fragrances';

export default function FragranceQuizModal({ isOpen, onClose, onAddToCart }) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({ mood: '', family: '', occasion: '' });
  const [recommendedProduct, setRecommendedProduct] = useState(null);

  if (!isOpen) return null;

  const questions = [
    {
      step: 1,
      title: 'Choose your desired atmospheric presence',
      subtitle: 'How do you wish to linger in the room?',
      options: [
        { id: 'noir', label: 'Sensual Midnight & Dark Enigma', icon: '🌙' },
        { id: 'rose', label: 'Enchanted Dawn & Royal Florals', icon: '🌹' },
        { id: 'oud', label: 'Regal Majesty & Resinous Warmth', icon: '👑' },
        { id: 'citrus', label: 'Sun-Drenched Coastal Luxury', icon: '☀️' },
      ],
    },
    {
      step: 2,
      title: 'Select your preferred key ingredient family',
      subtitle: 'Which raw extract speaks to your senses?',
      options: [
        { id: 'noir', label: 'Smoked Cambodian Oud & Black Truffle', icon: '🪵' },
        { id: 'rose', label: 'May Rose Absolute & Pink Pepper', icon: '✨' },
        { id: 'oud', label: 'Tuscan Leather, Amber & Tonka Resin', icon: '🔥' },
        { id: 'citrus', label: 'Calabrian Bergamot & Sea Salt Spray', icon: '🍋' },
      ],
    },
    {
      step: 3,
      title: 'What is your primary occasion of distinction?',
      subtitle: 'Where will your signature trail be unveiled?',
      options: [
        { id: 'noir', label: 'Galas, Private Soirées & Intimate Evenings', icon: '🥂' },
        { id: 'rose', label: 'High Fashion Gatherings & Spring Salons', icon: '🏛️' },
        { id: 'oud', label: 'Executive Boardrooms & Private Clubs', icon: '💼' },
        { id: 'citrus', label: 'Mediterranean Travel & Daylight Elegance', icon: '⛵' },
      ],
    },
  ];

  const handleSelectOption = (key, val) => {
    const nextAnswers = { ...answers, [key]: val };
    setAnswers(nextAnswers);

    if (step < 3) {
      setStep(step + 1);
    } else {
      // Calculate recommendation
      const counts = { 'noir-absolu': 0, 'rose-imperiale': 0, 'oud-royale': 0, 'solaris-citrus': 0 };
      if (val === 'noir') counts['noir-absolu'] += 3;
      if (val === 'rose') counts['rose-imperiale'] += 3;
      if (val === 'oud') counts['oud-royale'] += 3;
      if (val === 'citrus') counts['solaris-citrus'] += 3;

      const matchedId = Object.keys(counts).reduce((a, b) => (counts[a] > counts[b] ? a : b));
      const match = FRAGRANCES.find((f) => f.id === matchedId) || FRAGRANCES[0];
      setRecommendedProduct(match);
      setStep(4);
    }
  };

  const handleReset = () => {
    setStep(1);
    setAnswers({ mood: '', family: '', occasion: '' });
    setRecommendedProduct(null);
  };

  const currentQ = questions.find((q) => q.step === step);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#070709]/90 backdrop-blur-xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-2xl glass-panel rounded-3xl p-6 sm:p-10 border border-[#D4AF37]/30 shadow-2xl z-10 my-8"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-[#9CA3AF] hover:text-[#D4AF37] p-2 bg-[#070709]/80 rounded-full border border-[#D4AF37]/20"
          >
            <X className="w-5 h-5" />
          </button>

          {step <= 3 && currentQ && (
            <div>
              {/* Header Progress */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold flex items-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Scent Profiler • Step {step} of 3</span>
                </span>
                <span className="text-xs text-[#9CA3AF]">
                  {Math.round((step / 3) * 100)}% Completed
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-[#181820] h-1 rounded-full overflow-hidden mb-8">
                <div
                  className="bg-gold-gradient h-full transition-all duration-500"
                  style={{ width: `${(step / 3) * 100}%` }}
                ></div>
              </div>

              <h3 className="text-2xl font-serif-luxury text-[#FDFBF7] mb-2">
                {currentQ.title}
              </h3>
              <p className="text-xs text-[#9CA3AF] font-light mb-8">
                {currentQ.subtitle}
              </p>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentQ.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() =>
                      handleSelectOption(
                        step === 1 ? 'mood' : step === 2 ? 'family' : 'occasion',
                        opt.id
                      )
                    }
                    className="p-5 rounded-2xl glass-panel glass-panel-hover border border-[#D4AF37]/20 flex items-center space-x-4 text-left group"
                  >
                    <span className="text-2xl p-2 rounded-xl bg-[#070709] border border-[#D4AF37]/20 group-hover:border-[#D4AF37]">
                      {opt.icon}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-[#FDFBF7] font-medium group-hover:text-[#D4AF37] transition-colors">
                      {opt.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results Step */}
          {step === 4 && recommendedProduct && (
            <div className="text-center py-4">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 mb-4">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
                  Personal Scent Match Found
                </span>
              </div>

              <h3 className="text-3xl font-serif-luxury text-[#FDFBF7] mb-2">
                Your Match: {recommendedProduct.name}
              </h3>
              <p className="text-xs text-[#D1D5DB] font-light max-w-md mx-auto mb-6">
                Based on your preference for {answers.mood} ambiance and artisan notes, this elixir is your exact olfactory signature.
              </p>

              {/* Product Match Card */}
              <div className="glass-panel p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8 text-left">
                <div className="relative w-28 h-36 bg-[#070709] rounded-xl overflow-hidden border border-[#D4AF37]/20 flex-shrink-0">
                  <Image
                    src={recommendedProduct.image}
                    alt={recommendedProduct.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
                    {recommendedProduct.intensity}
                  </span>
                  <h4 className="text-xl font-serif-luxury text-white mt-1">
                    {recommendedProduct.name}
                  </h4>
                  <p className="text-xs text-[#9CA3AF] mb-3">{recommendedProduct.tagline}</p>
                  <span className="text-lg font-serif-luxury text-[#D4AF37] font-bold">
                    ${recommendedProduct.price}
                  </span>
                </div>
              </div>

              {/* VIP Code Banner */}
              <div className="bg-[#14141C] p-3 rounded-xl border border-dashed border-[#D4AF37]/40 mb-6 text-xs text-[#FDFBF7] flex items-center justify-between">
                <span>VIP Complimentary Gift Code: <strong className="text-[#D4AF37] font-mono font-bold tracking-widest">ESSENCE-VIP15</strong></span>
                <span className="text-[10px] text-[#9CA3AF] uppercase">15% Off Included</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => {
                    onAddToCart(recommendedProduct, 1);
                    onClose();
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gold-gradient hover:bg-gold-gradient-hover text-[#070709] font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Claim Match & Add to Bag</span>
                </button>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#D4AF37]/30 text-[#D1D5DB] hover:text-[#D4AF37] text-xs uppercase tracking-widest flex items-center justify-center space-x-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
