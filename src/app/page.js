'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FragranceCollections from '@/components/FragranceCollections';
import ProductModal from '@/components/ProductModal';
import FragranceQuizModal from '@/components/FragranceQuizModal';
import BrandStory from '@/components/BrandStory';
import Craftsmanship from '@/components/Craftsmanship';
import Testimonials from '@/components/Testimonials';
import AwardsRecognition from '@/components/AwardsRecognition';
import NewsletterVIP from '@/components/NewsletterVIP';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 'noir-absolu',
      name: 'Noir Absolu',
      tagline: 'The Ultimate Expression of Night & Mystique',
      price: 340,
      image: '/images/noir_absolu.png',
      selectedSize: '100ml',
      quantity: 1,
    },
  ]);

  const handleAddToCart = (product, qty = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.id === product.id && item.selectedSize === (product.selectedSize || '100ml')
      );
      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += qty;
        return updated;
      } else {
        return [
          ...prevItems,
          {
            ...product,
            selectedSize: product.selectedSize || '100ml',
            quantity: qty,
          },
        ];
      }
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (id, size, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id, size);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.selectedSize === size ? { ...item, quantity: newQty } : item
      )
    );
  };

  const handleRemoveItem = (id, size) => {
    setCartItems((prev) => prev.filter((item) => !(item.id === id && item.selectedSize === size)));
  };

  return (
    <main className="min-h-screen bg-[#070709] text-[#F4EFE6] relative">
      {/* Sticky Luxury Navbar */}
      <Navbar
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setCartOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
      />

      {/* Cinematic Hero */}
      <Hero onOpenQuiz={() => setQuizOpen(true)} />

      {/* Fragrance Collections */}
      <FragranceCollections
        onSelectProduct={(product) => setSelectedProduct(product)}
        onAddToCart={(product) => handleAddToCart(product, 1)}
      />

      {/* Brand Story & Heritage */}
      <BrandStory />

      {/* Craftsmanship & Raw Ingredients */}
      <Craftsmanship />

      {/* Connoisseur Testimonials */}
      <Testimonials />

      {/* Featured Awards & Press */}
      <AwardsRecognition />

      {/* Newsletter VIP Circle */}
      <NewsletterVIP />

      {/* Footer */}
      <Footer />

      {/* Olfactory Quick View Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Scent Finder Quiz Modal */}
      <FragranceQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Sliding Luxury Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </main>
  );
}
