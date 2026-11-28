// ============================================================================
// WAYA BEAN — CENTRAL CONTENT & CONFIGURATION
// Edit all copy, pricing, links, and contact details from this single file.
// ============================================================================

/**
 * Single WhatsApp number used across the entire site (country code + number, no '+' or spaces).
 * Replace with your live Waya Bean WhatsApp Business number.
 */
export const WHATSAPP_NUMBER = '919876543210';

/**
 * Helper to generate a clean WhatsApp click-to-chat URL with a prefilled message.
 * @param {string} message
 * @returns {string}
 */
export function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_INFO = {
  name: 'Waya Bean',
  tagline: 'Taste of Wayanad.',
  location: 'Wayanad, Kerala, India',
  email: 'hello@wayabean.in',
  instagramUrl: 'https://www.instagram.com/wayabeanspices',
  instagramHandle: '@wayabeanspices',
  defaultWhatsAppMessage:
    'Hi Waya Bean, I would like to enquire about ordering your Wayanadan spices, coffee and tea.',
  copyright: `© ${new Date().getFullYear()} Waya Bean. All rights reserved.`,
};

export const NAV_LINKS = [
  { label: 'Products', href: '#products' },
  { label: 'Story', href: '#story' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  label: 'WAYANAD, KERALA',
  headline: 'Straight from the hills of Wayanad.',
  subline: 'Pure spices, coffee and tea. Grown slow. Packed fresh.',
  primaryCta: 'Explore Products',
  secondaryCta: 'Order on WhatsApp',
  media: {
    // Desktop & Tablet (>= 768px): tries wayabean_desktop_video.mp4 first, falling back to available videos
    desktopVideos: [
      '/src/assets/video/wayabean_desktop_video.mp4',
      '/src/assets/video/wayabean_desktop_video_compressed.mp4',
      '/src/assets/video/wayabean_mobile_video.mp4',
      '/src/assets/video/wayabean_mobile_video_compressed.mp4',
    ],
    // Mobile (< 768px): tries wayabean_mobile_video.mp4 first, falling back to compressed / desktop video
    mobileVideos: [
      '/src/assets/video/wayabean_mobile_video.mp4',
      '/src/assets/video/wayabean_mobile_video_compressed.mp4',
      '/src/assets/video/wayabean_desktop_video.mp4',
    ],
    poster: '/src/assets/images/hero_wayanad_hills_1795762936027.jpg',
    alt: 'Misty green spice and tea plantations across the hills of Wayanad in Kerala at dawn',
  },
};

export const STORY_CONTENT = {
  label: 'OUR STORY',
  heading: 'The real taste of Wayanad, from farm to your kitchen.',
  body: 'Waya Bean brings the authentic flavours of Wayanad to your home. We source our spices, coffee and tea directly from the farms of the hills, with no shortcuts and no artificial additives. Every pack carries the aroma of the soil it grew in.',
  originNotes: ['Western Ghats', '700–1,200m Elevation', 'Small-Batch Harvest'],
  image: {
    src: '/src/assets/images/story_wayanad_harvest_1795762936644.jpg',
    alt: 'Freshly harvested Wayanad black peppercorns on vines and green cardamom pods in a woven bamboo basket overlooking misty plantations',
  },
};

export const PRODUCTS_HEADER = {
  label: 'OUR PRODUCTS',
  heading: 'From the hills, to your table',
};

export const PRODUCT_CATEGORIES = [
  {
    id: 'spices',
    name: 'Spices',
    summary: 'Pepper, Cardamom, Cloves, Cinnamon, Nutmeg',
    description:
      'Sun-dried, single-origin whole spices harvested from smallholder hill farms across Wayanad.',
    image: '/src/assets/images/category_spices_1795762935222.jpg',
    alt: 'Whole Wayanad black peppercorns, green cardamom pods, cloves, cinnamon quills, and nutmeg on warm linen and travertine stone',
    items: [
      {
        id: 'black-pepper',
        name: 'Wayanad Black Pepper (Bold)',
        note: 'Sun-dried Malabar variety with sharp warmth and bright citrus aroma.',
        weights: [
          { label: '100g', price: 180 },
          { label: '250g', price: 420 },
          { label: '500g', price: 790 },
        ],
      },
      {
        id: 'green-cardamom',
        name: 'Green Cardamom (8mm Bold)',
        note: 'Plump, hand-sorted emerald pods bursting with sweet essential oils.',
        weights: [
          { label: '50g', price: 240 },
          { label: '100g', price: 450 },
          { label: '250g', price: 1080 },
        ],
      },
      {
        id: 'cloves',
        name: 'Handpicked Whole Cloves',
        note: 'Oil-rich unopened flower buds, slowly dried for deep, sweet spice.',
        weights: [
          { label: '50g', price: 140 },
          { label: '100g', price: 260 },
          { label: '250g', price: 610 },
        ],
      },
      {
        id: 'cinnamon',
        name: 'True Ceylon Cinnamon Quills',
        note: 'Delicate, paper-thin inner bark rolls with gentle floral sweetness.',
        weights: [
          { label: '50g', price: 160 },
          { label: '100g', price: 295 },
          { label: '250g', price: 690 },
        ],
      },
      {
        id: 'nutmeg',
        name: 'Whole Wayanad Nutmeg',
        note: 'Shade-grown whole kernels, aromatic and freshly cured in the hills.',
        weights: [
          { label: '100g', price: 210 },
          { label: '250g', price: 490 },
        ],
      },
    ],
  },
  {
    id: 'coffee',
    name: 'Coffee',
    summary: 'Wayanad Robusta and Arabica',
    description:
      'Shade-grown highland coffee roasted in small batches for rich body, cocoa depth, and a clean finish.',
    image: '/src/assets/images/category_coffee_1795762938680.jpg',
    alt: 'Freshly roasted Wayanad coffee beans beside a dark matte stoneware cup of brewed coffee on travertine stone',
    items: [
      {
        id: 'wayanad-robusta',
        name: 'Wayanad Estate Robusta',
        note: 'Bold, velvety cup with dark chocolate and toasted hazelnut notes. Available as whole beans or powder.',
        weights: [
          { label: '250g', price: 320 },
          { label: '500g', price: 610 },
          { label: '1kg', price: 1150 },
        ],
      },
      {
        id: 'highland-arabica',
        name: 'Highland Shade Arabica',
        note: 'Balanced medium roast with mild caramel sweetness and gentle brightness.',
        weights: [
          { label: '250g', price: 390 },
          { label: '500g', price: 740 },
          { label: '1kg', price: 1420 },
        ],
      },
      {
        id: 'filter-blend',
        name: 'Traditional South Indian Filter Blend',
        note: '80% Wayanad estate coffee blended with 20% roasted chicory for classic decoction.',
        weights: [
          { label: '250g', price: 290 },
          { label: '500g', price: 550 },
        ],
      },
    ],
  },
  {
    id: 'tea',
    name: 'Tea',
    summary: 'Fresh hill tea leaves',
    description:
      'Mist-nourished leaves plucked from high-elevation gardens in Wayanad and packed immediately after crafting.',
    image: '/src/assets/images/category_tea_1795762939531.jpg',
    alt: 'Dark Wayanad orthodox hill tea leaves in a small clay bowl beside a ceramic cup of amber tea and fresh green leaves',
    items: [
      {
        id: 'orthodox-leaf-tea',
        name: 'Wayanad Orthodox Whole Leaf',
        note: 'Mellow amber liquor with warm woody notes and a clean, brisk finish.',
        weights: [
          { label: '100g', price: 210 },
          { label: '250g', price: 480 },
          { label: '500g', price: 910 },
        ],
      },
      {
        id: 'hill-ctc-tea',
        name: 'Misty Hills Strong Chai Blend (CTC)',
        note: 'Full-bodied, malty granules crafted for everyday morning milk chai.',
        weights: [
          { label: '250g', price: 260 },
          { label: '500g', price: 490 },
          { label: '1kg', price: 940 },
        ],
      },
      {
        id: 'highland-green-tea',
        name: 'Highland Whole Leaf Green Tea',
        note: 'Light, crisp infusion with delicate vegetal sweetness and zero bitterness.',
        weights: [
          { label: '100g', price: 240 },
          { label: '250g', price: 540 },
        ],
      },
    ],
  },
  {
    id: 'honey-and-more',
    name: 'Honey and More',
    summary: 'Pure Wayanadan honey and local products',
    description:
      'Unprocessed wild forest honey and seasonal pantry staples gathered directly from Wayanad.',
    image: '/src/assets/images/category_honey_1795762940943.jpg',
    alt: 'Minimalist glass jar of raw golden Wayanadan forest honey with wooden dipper and natural honeycomb on pale stone',
    items: [
      {
        id: 'wild-forest-honey',
        name: 'Raw Wild Forest Honey',
        note: 'Unheated, unfiltered multi-floral honey ethically harvested from forest edges.',
        weights: [
          { label: '250g', price: 340 },
          { label: '500g', price: 650 },
          { label: '1kg', price: 1240 },
        ],
      },
      {
        id: 'wayanad-turmeric',
        name: 'Heirloom Wayanad Turmeric Powder',
        note: 'High-curcumin heirloom variety, sun-dried and stone-milled in small batches.',
        weights: [
          { label: '200g', price: 190 },
          { label: '500g', price: 440 },
        ],
      },
      {
        id: 'dry-ginger',
        name: 'Sun-Dried Wayanad Ginger (Chukku)',
        note: 'Aromatic whole dried ginger roots ideal for spiced kattan kaapi and infusions.',
        weights: [
          { label: '100g', price: 165 },
          { label: '250g', price: 380 },
        ],
      },
    ],
  },
];

export const WHY_SECTION = {
  label: 'WHY WAYA BEAN',
  heading: 'Rooted in honesty, from soil to seal.',
  pillars: [
    {
      number: '01',
      title: 'Farm Sourced',
      description: 'Directly from the farmers of Wayanad.',
    },
    {
      number: '02',
      title: 'Fresh and Aromatic',
      description: 'Small batches, packed fresh and sealed tight.',
    },
    {
      number: '03',
      title: 'Pure, Nothing Added',
      description: 'No colours, no additives, no compromise.',
    },
    {
      number: '04',
      title: 'Fair and Honest',
      description: 'Direct from source, so fair pricing for you.',
    },
  ],
};

export const WAYANAD_STRIP_CONTENT = {
  quote: 'Grown in mist and monsoon, high in the Western Ghats.',
  image: {
    src: '/src/assets/images/strip_western_ghats_1795762942261.jpg',
    alt: 'Monsoon mist drifting slowly over dense green forest canopy in the Western Ghats of Wayanad',
  },
};

export const HOW_TO_ORDER_CONTENT = {
  label: 'HOW TO ORDER',
  heading: 'Simple, direct ordering.',
  steps: [
    {
      number: '01',
      title: 'Choose your products',
      description: 'Browse our spices, coffee, tea and honey and pick the weights you need.',
    },
    {
      number: '02',
      title: 'Message us on WhatsApp',
      description: 'Tap order on any item—we confirm freshness, stock and total right away.',
    },
    {
      number: '03',
      title: 'We pack and deliver to your door',
      description: 'Sealed fresh in Wayanad and dispatched straight to your home.',
    },
  ],
  deliveryNote: 'Delivering across India.',
};

export const TESTIMONIALS_CONTENT = {
  label: 'KIND WORDS',
  heading: 'From kitchens across India.',
  items: [
    {
      id: 'review-1',
      quote:
        'The moment I opened the cardamom and black pepper packs, the entire kitchen smelled like my grandmother’s home in Kerala. Nothing from a supermarket comes close.',
      name: 'Meera Nair',
      city: 'Kochi',
    },
    {
      id: 'review-2',
      quote:
        'We switched to Waya Bean’s estate Robusta three months ago and haven’t looked back. Freshly roasted, deep flavour, and ordering on WhatsApp took less than two minutes.',
      name: 'Arjun Menon',
      city: 'Bengaluru',
    },
    {
      id: 'review-3',
      quote:
        'Pure forest honey with real depth and the cinnamon quills are remarkably fragrant. Everything arrived neatly packed and still smelling of fresh harvest.',
      name: 'Priya Deshmukh',
      city: 'Mumbai',
    },
  ],
};

export const CONTACT_CONTENT = {
  label: 'GET IN TOUCH',
  heading: "Let's bring Wayanad to your home.",
  subline:
    'Have a question about a harvest, bulk gifting, or your order? Write to us directly—we reply personally from Wayanad.',
  whatsappCta: 'Order on WhatsApp',
};
