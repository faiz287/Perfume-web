'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Gift, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) {
  const [checkoutStep, setCheckoutStep] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const sampleThreshold = 300;
  const sampleProgress = Math.min(100, (subtotal / sampleThreshold) * 100);

  const handleCheckout = () => {
    setCheckoutStep(true);
    setTimeout(() => {
      setCheckoutStep(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#070709]/80 backdrop-blur-md transition-opacity"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-[#0D0D11] border-l border-[#D4AF37]/30 shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-[#D4AF37]/15 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="text-lg font-serif-luxury text-[#FDFBF7] font-bold">
                  Your Bespoke Vault Bag ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-[#9CA3AF] hover:text-[#D4AF37] p-2 rounded-full border border-[#D4AF37]/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Gift Progress Bar */}
            <div className="bg-[#14141C] p-4 border-b border-[#D4AF37]/15 text-xs">
              <div className="flex items-center justify-between text-[11px] text-[#D1D5DB] mb-1.5">
                <span className="flex items-center space-x-1.5 font-medium">
                  <Gift className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>
                    {subtotal >= sampleThreshold
                      ? 'Unlocked: Complimentary 5ml Discovery Sample'
                      : `Add $${sampleThreshold - subtotal} more for Free 5ml Sample`}
                  </span>
                </span>
                <span className="text-[#D4AF37] font-bold">{Math.round(sampleProgress)}%</span>
              </div>
              <div className="w-full bg-[#070709] h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gold-gradient h-full transition-all duration-500"
                  style={{ width: `${sampleProgress}%` }}
                ></div>
              </div>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {checkoutStep ? (
                <div className="text-center py-16">
                  <CheckCircle2 className="w-12 h-12 text-[#D4AF37] mx-auto mb-4 animate-bounce" />
                  <h4 className="text-2xl font-serif-luxury text-[#FDFBF7] mb-2">
                    Securing Your Order...
                  </h4>
                  <p className="text-xs text-[#9CA3AF]">
                    Redirecting to Private VIP Concierge Checkout. Express shipping and gift boxing confirmed.
                  </p>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="text-center py-20 text-[#9CA3AF]">
                  <ShoppingBag className="w-12 h-12 text-[#D4AF37]/30 mx-auto mb-4" />
                  <p className="text-sm font-serif-luxury text-[#FDFBF7] mb-2">
                    Your shopping bag is currently empty.
                  </p>
                  <p className="text-xs">Explore our Signature Collection to discover your elixir.</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize || 'default'}`}
                    className="glass-panel p-4 rounded-2xl border border-[#D4AF37]/20 flex items-center space-x-4"
                  >
                    <div className="relative w-16 h-20 bg-[#070709] rounded-xl overflow-hidden flex-shrink-0 border border-[#D4AF37]/20">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <h4 className="text-sm font-serif-luxury text-[#FDFBF7] font-bold">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.id, item.selectedSize)}
                          className="text-[#9CA3AF] hover:text-red-400 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-[10px] text-[#D4AF37] uppercase tracking-wider block mb-2">
                        {item.selectedSize || '100ml'}
                      </span>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 bg-[#070709] border border-[#D4AF37]/20 px-2 py-0.5 rounded-full text-xs">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                            className="text-[#D4AF37] px-1 font-bold"
                          >
                            -
                          </button>
                          <span className="text-white font-medium">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                            className="text-[#D4AF37] px-1 font-bold"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-xs font-serif-luxury text-[#D4AF37] font-bold">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && !checkoutStep && (
              <div className="p-6 border-t border-[#D4AF37]/20 bg-[#070709] space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-[#9CA3AF]">
                    <span>Subtotal</span>
                    <span>${subtotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#9CA3AF]">
                    <span>Express VIP Worldwide Delivery</span>
                    <span className="text-[#D4AF37]">Complimentary</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-serif-luxury text-[#FDFBF7] font-bold pt-2 border-t border-[#D4AF37]/15">
                    <span>Total</span>
                    <span className="text-[#D4AF37]">${subtotal}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-4 rounded-full bg-gold-gradient hover:bg-gold-gradient-hover text-[#070709] font-bold text-xs uppercase tracking-[0.2em] shadow-xl shadow-[#D4AF37]/20 flex items-center justify-center space-x-2"
                >
                  <span>Proceed to Concierge Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center space-x-2 text-[10px] text-[#9CA3AF]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>256-Bit Encrypted Secure Checkout</span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
