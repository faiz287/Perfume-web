export const FRAGRANCES = [
  {
    id: 'noir-absolu',
    name: 'Absolute Black',
    tagline: 'The Ultimate Expression of Night & Mystery',
    category: 'Noir Private Collection',
    price: 340,
    rating: 4.9,
    reviewsCount: 128,
    image: '/images/noir_absolu.png',
    badge: 'Signature Best Seller',
    description: 'An amazing blend of midnight black truffle, rare dark Cambodian oud wood, and sweet Madagascan vanilla. Absolute Black captures the mysterious feel of luxury at night.',
    intensity: 'Pure Perfume (Strongest - 28% Strength)',
    longevity: '14+ Hours',
    sillage: 'Strong & Magical Scent Trail',
    notes: {
      top: ['Italian Bergamot', 'Midnight Truffle', 'Wild Cardamom'],
      heart: ['Damask Black Rose', 'French Iris', 'Smoked Incense'],
      base: ['25-Year Aged Oud Wood', 'Bourbon Vanilla', 'Venetian Amber']
    },
    sizes: ['50ml', '100ml', '200ml Bottle']
  },
  {
    id: 'rose-imperiale',
    name: 'Imperial Rose',
    tagline: 'High-End Floral Perfume Hand-Picked at Dawn',
    category: 'Floral Perfumes',
    price: 295,
    rating: 4.95,
    reviewsCount: 94,
    image: '/images/rose_imperiale.png',
    badge: 'Limited Harvest',
    description: 'Picked only at dawn in the fields of Grasse, France. Imperial Rose blends May Rose with sweet pink pepper, saffron, and warm sandalwood.',
    intensity: 'Strong Perfume',
    longevity: '12 Hours',
    sillage: 'Bright Floral Scent Trail',
    notes: {
      top: ['Pink Pepper', 'Italian Tangerine', 'White Peach'],
      heart: ['May Rose from Grasse', 'Bulgarian Rose', 'Golden Saffron'],
      base: ['Sandalwood', 'White Amber', 'Silk Musk']
    },
    sizes: ['50ml', '100ml', '200ml Bottle']
  },
  {
    id: 'oud-royale',
    name: 'Royal Oud',
    tagline: 'Royal Scent of Ancient Wood & Spices',
    category: 'Amber & Oud Wood',
    price: 420,
    rating: 5.0,
    reviewsCount: 156,
    image: '/images/oud_royale.png',
    badge: 'Private Edition',
    description: 'Made for true perfume lovers. Created using rare wild Assam oud wood oil, mixed with roasted tonka bean, warm amber, and premium leather scents.',
    intensity: 'Premium Pure Perfume',
    longevity: '18+ Hours',
    sillage: 'Royal Scent Trail',
    notes: {
      top: ['Nutmeg', 'Golden Amber', 'Coriander Seed'],
      heart: ['Wild Assam Oud Wood', 'Cedarwood', 'Labdanum'],
      base: ['Premium Leather', 'Tonka Bean', 'Smoked Birch Bark']
    },
    sizes: ['50ml', '100ml', '200ml Bottle']
  },
  {
    id: 'solaris-citrus',
    name: 'Sunlight Citrus',
    tagline: 'Sun-Drenched Italian Citrus & Fresh Breeze',
    category: 'Fresh Citrus',
    price: 280,
    rating: 4.88,
    reviewsCount: 82,
    image: '/images/hero_perfume.png',
    badge: 'Summer Essence',
    description: 'A bright burst of sun-ripened Sicilian lemon blossoms, fresh bergamot, sea salt crystals, and warm cedar wood. Bright and refreshing.',
    intensity: 'Standard Perfume',
    longevity: '10 Hours',
    sillage: 'Fresh & Clean Scent Trail',
    notes: {
      top: ['Amalfi Lemon', 'Orange Blossom', 'Sea Salt Spray'],
      heart: ['Neroli Sun-Glow', 'Jasmine', 'Green Mint Leaves'],
      base: ['Sun-Baked Driftwood', 'Amber', 'Clean White Musk']
    },
    sizes: ['50ml', '100ml', '200ml Bottle']
  }
];

export const INGREDIENTS = [
  {
    id: 'rose-mai',
    title: 'May Rose from Grasse',
    origin: 'Grasse, France',
    harvestTime: 'May at 5:00 AM',
    image: '/images/ingredient_rose.png',
    quote: 'Only picked during three weeks in May before the sun warms the petals.',
    description: 'Unmatched in depth and sweet honey scent. It takes 5 tons of fresh petals to make 1 kilogram of pure rose oil.'
  },
  {
    id: 'cambodian-oud',
    title: 'Rare Oud Wood',
    origin: 'Koh Kong, Cambodia',
    harvestTime: 'Aged 25 Years',
    image: '/images/ingredient_oud.png',
    quote: 'Highly valued wood oil, taken from protected wild trees.',
    description: 'Gives a rich, dark, warm wood and leather scent that lasts on the skin for over 18 hours.'
  },
  {
    id: 'calabrian-bergamot',
    title: 'Calabrian Bergamot',
    origin: 'Calabria, Italy',
    harvestTime: 'Cold Press Harvest',
    image: '/images/hero_perfume.png',
    quote: 'The fresh citrus scent that gives high-end perfumes a bright opening.',
    description: 'Fresh citrus peels pressed by hand in small batches to keep the natural scent oils fresh.'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Helena von Stauffen',
    title: 'Perfume Collector',
    location: 'Geneva, Switzerland',
    purchased: 'Absolute Black (100ml)',
    comment: 'Essence Noir has redefined my collection. Absolute Black has a dark, mysterious complexity that lasts easily through formal events and quiet evenings.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 2,
    name: 'Marcus Sterling',
    title: 'Vogue Perfume Editor',
    location: 'London, UK',
    purchased: 'Royal Oud (200ml)',
    comment: 'The quality is as good as the most famous luxury perfumes in the world. The scent trail and rich woody notes of Royal Oud are truly amazing.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 3,
    name: 'Aurelia Laurent',
    title: 'Fashion Director',
    location: 'Paris, France',
    purchased: 'Imperial Rose (100ml)',
    comment: 'I get compliments wherever I travel—from Paris Fashion Week to Monaco. The high-quality rose scent is amazing.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200'
  }
];

export const PRESS_AWARDS = [
  { publication: 'VOGUE', quote: 'The most amazing luxury perfume brand of the decade.', year: '2026' },
  { publication: 'HARPER’S BAZAAR', quote: 'A perfect mix of French history and modern luxury.', year: '2025' },
  { publication: 'ELLE', quote: 'Essence Noir sets a new high standard for custom handmade perfumes.', year: '2026' },
  { publication: 'GQ INTERNATIONAL', quote: 'Amazing, royal, and unforgettable.', year: '2025' }
];
