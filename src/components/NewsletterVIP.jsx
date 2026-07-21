'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mail, CheckCircle2, Gift, Key, Globe } from 'lucide-react';

export default function NewsletterVIP() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section id="vip" className="py-24 px-6 relative bg-noise overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto glass-panel p-8 sm:p-14 rounded-3xl border border-[#D4AF37]/40 relative z-10 shadow-2xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
              VIP Circle
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif-luxury text-[#FDFBF7] tracking-tight mb-4">
            Join the VIP Club
          </h2>
          <p className="text-sm text-[#D1D5DB] font-light leading-relaxed">
            Get early access to limited edition batches, invitations to special scent releases, and free custom gifts.
          </p>
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="glass-panel p-4 rounded-xl text-center border border-[#D4AF37]/15">
            <Key className="w-5 h-5 text-[#D4AF37] mx-auto mb-2" />
            <h4 className="text-xs font-semibold text-white mb-1">Early Access</h4>
            <p className="text-[10px] text-[#9CA3AF]">Buy new perfume batches 48 hours before everyone else.</p>
          </div>

          <div className="glass-panel p-4 rounded-xl text-center border border-[#D4AF37]/15">
            <Gift className="w-5 h-5 text-[#D4AF37] mx-auto mb-2" />
            <h4 className="text-xs font-semibold text-white mb-1">Free Samples</h4>
            <p className="text-[10px] text-[#9CA3AF]">Get a special 5ml perfume sample with every order.</p>
          </div>

          <div className="glass-panel p-4 rounded-xl text-center border border-[#D4AF37]/15">
            <Globe className="w-5 h-5 text-[#D4AF37] mx-auto mb-2" />
            <h4 className="text-xs font-semibold text-white mb-1">Private Classes</h4>
            <p className="text-[10px] text-[#9CA3AF]">Invitations to online and in-store scent blending workshops.</p>
          </div>
        </div>

        {/* Form */}
        {subscribed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37] text-center max-w-md mx-auto"
          >
            <CheckCircle2 className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
            <h3 className="text-lg font-serif-luxury text-white font-bold mb-1">
              Welcome to the VIP Club
            </h3>
            <p className="text-xs text-[#D1D5DB]">
              Your invitation code and welcome gift discount code have been sent to your email.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Mail className="w-4 h-4 text-[#9CA3AF] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="Enter your personal email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#070709] text-xs text-white placeholder-[#9CA3AF] pl-11 pr-4 py-4 rounded-full border border-[#D4AF37]/30 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-gold-gradient hover:bg-gold-gradient-hover text-[#070709] font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-[#D4AF37]/20 whitespace-nowrap transition-all"
            >
              Join Now
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
