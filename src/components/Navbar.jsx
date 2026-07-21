'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Sparkles, Menu, X } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart, onOpenQuiz }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#collections' },
    { name: 'Our Story', href: '#heritage' },
    { name: 'Craftsmanship', href: '#craftsmanship' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'VIP Club', href: '#vip' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav py-4 shadow-2xl shadow-black/80' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Left: Navigation links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-[0.25em] text-[#D1D5DB] hover:text-[#D4AF37] transition-colors duration-300 font-medium"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Center: Brand Logo */}
          <a href="#" className="flex flex-col items-center group">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              <span className="text-xl md:text-2xl font-serif-luxury tracking-[0.35em] text-[#FDFBF7] group-hover:text-[#D4AF37] transition-colors duration-300 font-bold">
                ESSENCE NOIR
              </span>
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
            </div>
            <span className="text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]/80 font-light mt-0.5">
              LUXURY PERFUMES • PARIS
            </span>
          </a>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center space-x-6">
            <button
              onClick={onOpenQuiz}
              className="flex items-center space-x-2 text-xs uppercase tracking-wider text-[#D4AF37] px-4 py-2 rounded-full border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-300"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Scent Finder</span>
            </button>

            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-[#D1D5DB] hover:text-[#D4AF37] transition-colors p-2"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenCart}
              className="relative text-[#D1D5DB] hover:text-[#D4AF37] transition-colors p-2 flex items-center"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#070709] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile menu & Cart buttons */}
          <div className="flex lg:hidden items-center space-x-4">
            <button
              onClick={onOpenCart}
              className="relative text-[#D1D5DB] p-2"
              aria-label="Shopping Bag Mobile"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#070709] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#FDFBF7] p-2 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Search Drawer / Bar */}
        {searchOpen && (
          <div className="max-w-3xl mx-auto px-6 py-4 mt-2 glass-panel rounded-2xl mx-4 transition-all">
            <div className="flex items-center space-x-3">
              <Search className="w-4 h-4 text-[#D4AF37]" />
              <input
                type="text"
                placeholder="Search notes, collections (e.g. Oud Wood, Bergamot)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-[#FDFBF7] placeholder-[#9CA3AF] focus:outline-none"
                autoFocus
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs text-[#9CA3AF] hover:text-[#FDFBF7] uppercase tracking-wider"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#070709]/95 backdrop-blur-xl flex flex-col justify-center items-center px-6 transition-all duration-300">
          <nav className="flex flex-col items-center space-y-8 text-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg uppercase tracking-[0.3em] text-[#FDFBF7] hover:text-[#D4AF37] transition-colors"
              >
                {link.name}
              </a>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuiz();
              }}
              className="flex items-center space-x-2 text-sm uppercase tracking-widest text-[#070709] bg-[#D4AF37] px-6 py-3 rounded-full font-semibold mt-4 shadow-lg shadow-[#D4AF37]/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Find Your Signature Scent</span>
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
