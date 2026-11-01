/**
 * Midknight Cipher Brand Configuration
 * Centralized brand constants for easy maintenance
 */

export const brand = {
  // Brand Identity
  name: 'Midknight Cipher',
  shortName: 'MC',
  tagline: 'Modern Fashion After Dark',
  domain: 'midknightcipher.com',

  // Contact
  email: 'hello@midknightcipher.com',

  // Social Media (placeholders)
  social: {
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },

  // Currency
  currency: 'INR',
  currencySymbol: '₹',

  // Navigation
  navigation: [
    { name: 'SHOP', href: '/shop' },
    { name: 'NEW DROP', href: '/collections/new-drop' },
    { name: 'NIGHT ARCHIVE', href: '/collections/night-archive' },
    { name: 'T-SHIRTS', href: '/shop?category=tshirts' },
    { name: 'HOODIES', href: '/shop?category=hoodies' },
    { name: 'JACKETS', href: '/shop?category=jackets' },
    { name: 'JEANS', href: '/shop?category=jeans' },
  ],

  // Collections
  collections: {
    newDrop: {
      slug: 'new-drop',
      name: 'DROP 001',
      description: 'The first collection. Enter the night.',
    },
    nightArchive: {
      slug: 'night-archive',
      name: 'NIGHT ARCHIVE',
      description: 'Pieces built for the hours when the city gets quiet.',
    },
    afterDark: {
      slug: 'after-dark',
      name: 'AFTER DARK',
      description: 'Graphic designs that speak after sunset.',
    },
    signalNoise: {
      slug: 'signal-noise',
      name: 'SIGNAL / NOISE',
      description: 'Separate the signal from the noise.',
    },
    classifiedEssentials: {
      slug: 'classified-essentials',
      name: 'CLASSIFIED ESSENTIALS',
      description: 'The pieces you actually need.',
    },
    midnightCore: {
      slug: 'midnight-core',
      name: 'MIDNIGHT CORE',
      description: 'Core pieces for the modern wardrobe.',
    },
    winterSystem: {
      slug: 'winter-system',
      name: 'WINTER SYSTEM',
      description: 'Layer after dark.',
    },
    limitedEdition: {
      slug: 'limited-edition',
      name: 'LIMITED EDITION',
      description: 'Exclusive pieces, limited quantities.',
    },
    bestSellers: {
      slug: 'best-sellers',
      name: 'BEST SELLERS',
      description: 'The pieces everyone wears.',
    },
  },

  // Categories
  categories: {
    tshirts: { slug: 'tshirts', name: 'T-Shirts' },
    hoodies: { slug: 'hoodies', name: 'Hoodies' },
    jackets: { slug: 'jackets', name: 'Jackets' },
    jeans: { slug: 'jeans', name: 'Jeans' },
    sweatshirts: { slug: 'sweatshirts', name: 'Sweatshirts' },
    sweaters: { slug: 'sweaters', name: 'Sweaters' },
    overshirts: { slug: 'overshirts', name: 'Overshirts' },
  },

  // Announcement Bar
  announcement: {
    message: 'FREE SHIPPING ABOVE ₹999',
    dismissible: true,
  },

  // Brand Language
  copy: {
    hero: {
      title: 'DROP 001',
      subtitle: 'ENTER THE NIGHT',
      cta: 'SHOP THE DROP',
      secondaryCta: 'SHOP T-SHIRTS',
    },
    brandStory: {
      title: 'THE NIGHT IS YOURS',
      description: 'We build fashion for the hours when the city gets quiet. Original designs, premium quality, modern Indian streetwear.',
    },
    completeTheLook: {
      title: 'COMPLETE THE LOOK',
      description: 'Mix and match our pieces to create your signature style. From oversized tees to relaxed hoodies, build a wardrobe that\'s uniquely you.',
    },
    winter: {
      title: 'WINTER SYSTEM',
      subtitle: 'LAYER AFTER DARK',
    },
  },

  // Metadata
  metadata: {
    defaultTitle: 'Midknight Cipher — Modern Fashion After Dark',
    defaultDescription: 'Premium modern fashion brand with original graphic designs. Contemporary streetwear built for the night.',
    ogImage: '/brand/og-image.jpg',
  },

  // Product Identifiers
  productCodePrefix: 'MC',
  dropId: 'DROP 001',
  edition: 'EDITION 01',
  year: '2026',
}

// Helper functions
export const getProductCode = (id: string): string => {
  return `${brand.productCodePrefix}-${id.toUpperCase()}`
}

export const getDropIdentifier = (): string => {
  return brand.dropId
}
