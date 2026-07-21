'use client';

import { Sparkles, MapPin, Instagram, Facebook, Twitter, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const boutiques = [
    { city: 'Paris', address: '14 Place Vendôme, 75001' },
    { city: 'New York', address: '742 Madison Avenue, NY 10065' },
    { city: 'Tokyo', address: 'Ginza Six 4F, Chuo-ku' },
    { city: 'Dubai', address: 'DIFC Gate Village 03' },
    { city: 'London', address: '28 Bond Street, Mayfair' },
  ];

  return (
    <footer className="bg-[#050507] text-[#D1D5DB] border-t border-[#D4AF37]/20 pt-20 pb-10 px-6 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
        {/* Brand Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]"></span>
            <span className="text-2xl font-serif-luxury tracking-[0.35em] text-[#FDFBF7] font-bold">
              ESSENCE NOIR
            </span>
          </div>

          <p className="text-xs text-[#9CA3AF] font-light leading-relaxed">
            Haute Parfumerie & Private Reserve Fragrances. Handcrafted in Grasse, France with rare Cambodian Oud, Rose de Mai, and Italian Bergamot.
          </p>

          <div className="flex items-center space-x-4 text-[#D4AF37]">
            <a href="#" className="p-2.5 rounded-full glass-panel hover:border-[#D4AF37] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full glass-panel hover:border-[#D4AF37] transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full glass-panel hover:border-[#D4AF37] transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Global Boutiques */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
            Flagship Boutiques
          </h4>
          <ul className="space-y-3 text-xs">
            {boutiques.map((b) => (
              <li key={b.city} className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white font-medium">{b.city}:</strong>{' '}
                  <span className="text-[#9CA3AF] font-light">{b.address}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
            Collections
          </h4>
          <ul className="space-y-2.5 text-xs text-[#9CA3AF]">
            <li><a href="#collections" className="hover:text-[#D4AF37] transition-colors">Noir Private Reserve</a></li>
            <li><a href="#collections" className="hover:text-[#D4AF37] transition-colors">Floral Elixirs</a></li>
            <li><a href="#collections" className="hover:text-[#D4AF37] transition-colors">Amber & Oud</a></li>
            <li><a href="#collections" className="hover:text-[#D4AF37] transition-colors">Fresh Citrus</a></li>
            <li><a href="#collections" className="hover:text-[#D4AF37] transition-colors">Bespoke Flacons</a></li>
          </ul>
        </div>

        {/* Customer Concierge */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
            Concierge
          </h4>
          <ul className="space-y-2.5 text-xs text-[#9CA3AF]">
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Private Consultations</a></li>
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Care & Refill Guide</a></li>
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">VIP Express Shipping</a></li>
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Returns & Authentication</a></li>
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Contact Atelier</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-[#D4AF37]/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#9CA3AF] space-y-4 sm:space-y-0">
        <div>
          © 2026 ESSENCE NOIR PARFUMS PARIS. ALL RIGHTS RESERVED.
        </div>
        <div className="flex items-center space-x-6">
          <a href="#" className="hover:text-[#D4AF37]">Privacy Policy</a>
          <a href="#" className="hover:text-[#D4AF37]">Terms of Service</a>
          <a href="#" className="hover:text-[#D4AF37]">Authenticity Guarantee</a>
        </div>
      </div>
    </footer>
  );
}
