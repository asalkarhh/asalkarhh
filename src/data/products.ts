import type { Product } from '../types/product';

export const products: Product[] = [
  {
    id: 'groundnut-oil',
    slug: 'groundnut-oil',
    name: 'Groundnut Oil',
    marathiName: 'शेंगदाणा तेल',
    shortDescription:
      'Nutty, aromatic cold pressed oil made for daily Maharashtrian cooking.',
    longDescription:
      'Our groundnut oil is pressed slowly from selected peanuts to retain its natural aroma, balanced taste and kitchen-friendly richness. It belongs in the everyday kitchen, from phulka and bhaji to poha, usal and traditional tadka.',
    benefits: [
      'Naturally rich nutty flavor for home food',
      'Excellent for traditional tadka and daily cooking',
      'Pressed without chemical refining',
      'Freshly packed in small batches',
    ],
    usage: ['Daily cooking', 'Maharashtrian food', 'Tadka, bhaji and poha'],
    whyThisOil: [
      'A dependable choice for family kitchens',
      'Adds warmth and depth without overpowering food',
      'Made for households that prefer traditional oil over refined oil',
    ],
    sizes: [
      { label: '500 ml', price: 190 },
      { label: '1 L', price: 360 },
      { label: '5 L', price: 1750 },
    ],
    image: '',
    galleryImages: [],
    detailHeroImage: '',
    badge: 'Best Seller',
    category: 'Daily Cooking',
  },
  {
    id: 'sunflower-oil',
    slug: 'sunflower-oil',
    name: 'Sunflower Oil',
    marathiName: 'सूर्यफूल तेल',
    shortDescription:
      'Light, clean cold pressed oil for everyday family meals.',
    longDescription:
      'A gentle everyday oil pressed from sunflower seeds for homes that prefer a lighter cooking profile. It works beautifully in quick meals, snacks, simple sabzi, dal and modern healthy kitchen routines.',
    benefits: [
      'Light taste for everyday cooking',
      'Naturally pressed from sunflower seeds',
      'No refining or harsh processing',
      'Suitable for modern healthy kitchens',
    ],
    usage: ['Light everyday cooking', 'Snacks', 'Simple sabzi and dal'],
    whyThisOil: [
      'Best when you want food to taste clean and balanced',
      'A lighter choice for repeat daily use',
      'Pairs well with both Indian and modern home cooking',
    ],
    sizes: [
      { label: '500 ml', price: 180 },
      { label: '1 L', price: 340 },
      { label: '5 L', price: 1650 },
    ],
    image: '',
    galleryImages: [],
    detailHeroImage: '',
    badge: 'Daily Use',
    category: 'Daily Cooking',
  },
  {
    id: 'safflower-oil',
    slug: 'safflower-oil',
    name: 'Safflower Oil',
    marathiName: 'करडई तेल',
    shortDescription:
      'A heart-friendly traditional oil for health-conscious cooking.',
    longDescription:
      'Cold pressed safflower oil, also known as kardai oil, is valued in many Maharashtrian homes for a lighter yet traditional cooking experience. It is a thoughtful choice for families watching their daily oil habits.',
    benefits: [
      'Known as a heart-friendly kitchen oil',
      'Light texture for balanced meals',
      'Traditional kardai seed pressing',
      'Chemical-free processing approach',
    ],
    usage: ['Health-conscious cooking', 'Daily meals', 'Light frying'],
    whyThisOil: [
      'A premium pick for mindful family kitchens',
      'Keeps meals light without losing traditional character',
      'Useful when you want a healthier rotation of oils',
    ],
    sizes: [
      { label: '500 ml', price: 220 },
      { label: '1 L', price: 420 },
      { label: '5 L', price: 2050 },
    ],
    image: '',
    galleryImages: [],
    detailHeroImage: '',
    badge: 'Heart Friendly',
    category: 'Wellness',
  },
  {
    id: 'coconut-oil',
    slug: 'coconut-oil',
    name: 'Coconut Oil',
    marathiName: 'नारळ तेल',
    shortDescription:
      'Pure coconut oil for cooking, hair care and skin rituals.',
    longDescription:
      'A versatile cold pressed coconut oil with a clean tropical aroma. Keep it in the kitchen and on the wellness shelf for simple, traditional everyday use across food, hair care and skincare.',
    benefits: [
      'Useful for cooking, hair and skincare',
      'Clean coconut aroma',
      'Multipurpose wellness staple',
      'Pressed with a low-intervention process',
    ],
    usage: ['Cooking', 'Hair care', 'Skincare and massage'],
    whyThisOil: [
      'One bottle serves kitchen and personal care rituals',
      'A simple traditional staple for the whole family',
      'Ideal for homes that prefer natural multipurpose products',
    ],
    sizes: [
      { label: '250 ml', price: 160 },
      { label: '500 ml', price: 295 },
      { label: '1 L', price: 560 },
    ],
    image: '',
    galleryImages: [],
    detailHeroImage: '',
    badge: 'Multipurpose',
    category: 'Wellness',
  },
  {
    id: 'til-oil',
    slug: 'til-oil',
    name: 'Til / Sesame Oil',
    marathiName: 'तीळ तेल',
    shortDescription:
      'Traditional sesame oil for winter food, massage and rituals.',
    longDescription:
      'A deep, warming oil pressed from sesame seeds. Til oil is loved for traditional cooking, seasonal winter use, massage and home wellness routines that feel rooted in Indian household wisdom.',
    benefits: [
      'Warming traditional oil',
      'Useful in winter cooking and massage',
      'Deep sesame aroma',
      'Pressed without chemical refining',
    ],
    usage: ['Traditional cooking', 'Massage', 'Winter use'],
    whyThisOil: [
      'A heritage oil for homes that value seasonal wellness',
      'Excellent for recipes needing a deeper traditional taste',
      'Belongs in every traditional kitchen rotation',
    ],
    sizes: [
      { label: '250 ml', price: 170 },
      { label: '500 ml', price: 310 },
      { label: '1 L', price: 590 },
    ],
    image: '',
    galleryImages: [],
    detailHeroImage: '',
    badge: 'Traditional',
    category: 'Traditional',
  },
];

export const featuredProducts = products;

export const getProductBySlug = (slug: string | undefined) =>
  products.find((product) => product.slug === slug);
