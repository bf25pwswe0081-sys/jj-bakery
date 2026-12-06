export const CURRENCY = 'PKR';

export function formatPrice(amount: number): string {
  return `${CURRENCY} ${amount.toLocaleString('en-PK')}`;
}

export const formatPKR = formatPrice;

export type CakeCategory = 'All' | 'Chocolate' | 'Fruit' | 'Cream' | 'Nut';
export type ProductFilterTab = 'All' | 'Cakes' | 'Donuts' | 'Cookies' | 'Coffee';
export type CakeSize = 'Mini' | 'Regular' | 'Large';

export interface CakeLayer {
  name: string;
  material: string;
  note: string;
  color: string;
}

export interface CakeItem {
  id: string;
  slug: string;
  name: string;
  eyebrow: string;
  category: Exclude<CakeCategory, 'All'>;
  productType: Exclude<ProductFilterTab, 'All'>;
  flavorNotes: [string, string];
  description: string;
  price: number;
  sizes: { label: CakeSize; diameter: string; multiplier: number }[];
  bgColor: string;
  accentColor: string;
  modelPath: string;
  imageUrl?: string;
  geometryStyle:
    | 'dome'
    | 'ring-glaze'
    | 'tart'
    | 'layered'
    | 'drip'
    | 'mille'
    | 'cheesecake'
    | 'cloud'
    | 'tower';
  palette: {
    sponge: string;
    filling: string;
    glaze: string;
    topping: string;
    pearl: string;
  };
  layers: CakeLayer[];
}

export interface HeroSlide {
  id: string;
  name: string;
  alt: string;
  imageUrl: string;
  fallbackItem: CakeItem;
}

export interface CategoryCardItem {
  id: string;
  name: string;
  line: string;
  imageUrl: string;
  filterTab: ProductFilterTab;
}

export interface TestimonialItem {
  id: string;
  firstName: string;
  quote: string;
}

const STANDARD_SIZES: CakeItem['sizes'] = [
  { label: 'Mini', diameter: '9 cm · 1–2', multiplier: 1 },
  { label: 'Regular', diameter: '15 cm · 4–6', multiplier: 1.85 },
  { label: 'Large', diameter: '20 cm · 8–10', multiplier: 2.65 },
];

export const SITE_COPY = {
  brandName: 'JJ',
  hero: {
    line1: 'Handcrafted Cakes,',
    line2: 'Baked to Perfection',
    description:
      'We craft artisan cakes, cookies and freshly brewed coffee from premium ingredients, made to order and finished by hand for every occasion.',
    cta: 'Explore Our Collection',
  },
  newPage: {
    line1: 'Try Our',
    line2: 'New Creations',
    description:
      'Explore the latest additions to our patisserie: handcrafted cakes, cookies and coffee, baked fresh every day with premium ingredients.',
    cta: 'Order Your Cake Now',
    bgWord: 'DELICIOUS',
  },
  about: {
    heading: 'Crafted by Hand, Every Morning',
    paragraphs: [
      'JJ began with a simple belief: celebratory baking should taste as honest as it looks. Every morning, our pastry kitchen tempers single-origin chocolate, whips cultured cream, and pulls small-lot espresso.',
      'From layered vanilla bean drip cakes and brioche donuts to warm chocolate chunk cookies, every piece is baked to order and finished by hand without shortcuts.',
    ],
    imageUrl: '/images/layer-chocolate-berry.jpg',
    imageAlt: 'JJ artisanal layered chocolate and berry cake sliced on a ceramic stand',
  },
  contact: {
    address: '24 Gulberg Boulevard, Lahore',
    hours: 'Tuesday – Sunday · 09:00 AM – 10:00 PM',
    phone: '+92 300 555 0194',
    email: 'hello@jj-bakery.com',
    whatsappNumber: '923005550194',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
};

export const FEATURED_PRODUCTS: CakeItem[] = [
  {
    id: 'vanilla-bean-meringue',
    slug: 'vanilla-bean-meringue',
    name: 'Vanilla Bean Meringue Drip Cake',
    eyebrow: 'Signature Cake',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Madagascar Vanilla', 'Torched Meringue'],
    description:
      'Ivory white chocolate drip, piped meringue kisses, vanilla pods, and white chocolate curls.',
    price: 5200,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF4EF',
    accentColor: '#4A1F27',
    modelPath: '/models/lemon-meringue.glb',
    imageUrl: '/images/birthday-floral.jpg',
    geometryStyle: 'tart',
    palette: { sponge: '#DFC79F', filling: '#FFF4EF', glaze: '#FFFFFF', topping: '#D8C3AA', pearl: '#FFFFFF' },
    layers: [
      { name: 'White Chocolate Drip', material: 'Ivory Couverture', note: 'Smooth drip finish.', color: '#FFFFFF' },
      { name: 'Vanilla Bean Sponge', material: 'Madagascar Vanilla', note: 'Moist, fragrant crumb.', color: '#DFC79F' },
    ],
  },
  {
    id: 'dark-chocolate-ganache',
    slug: 'dark-chocolate-ganache',
    name: 'Dark Chocolate Ganache Cake',
    eyebrow: 'Signature Cake',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['70% Dark Ganache', 'Fresh Raspberries'],
    description:
      'Glossy single-origin dark chocolate ganache finished with fresh raspberries and fine cocoa dusting.',
    price: 5400,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF4EF',
    accentColor: '#2A1618',
    modelPath: '/models/molten-chocolate-dome.glb',
    imageUrl: '/images/birthday-chocolate.jpg',
    geometryStyle: 'dome',
    palette: { sponge: '#4A1F27', filling: '#2A1618', glaze: '#2A1618', topping: '#9E1F32', pearl: '#D8C3AA' },
    layers: [
      { name: 'Mirror Ganache', material: '70% Dark Chocolate', note: 'Rich satin sheen.', color: '#2A1618' },
      { name: 'Cocoa Sponge', material: 'Dutched Cocoa', note: 'Deep chocolate crumb.', color: '#4A1F27' },
    ],
  },
  {
    id: 'red-velvet-layer-cake',
    slug: 'red-velvet-layer-cake',
    name: 'Red Velvet Layer Cake',
    eyebrow: 'Signature Cake',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Crimson Cocoa', 'Cream Cheese Frosting'],
    description:
      'Deep red buttermilk sponge layers paired with smooth, lightly tangy cream cheese frosting.',
    price: 5500,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF4EF',
    accentColor: '#7D1E28',
    modelPath: '/models/red-velvet-layer.glb',
    imageUrl: '/images/birthday-red-velvet.jpg',
    geometryStyle: 'layered',
    palette: { sponge: '#821E28', filling: '#FFF4EF', glaze: '#FFFFFF', topping: '#992833', pearl: '#FFFFFF' },
    layers: [
      { name: 'Cream Cheese Frosting', material: 'Cultured Cream Cheese', note: 'Balanced tang.', color: '#FFFFFF' },
      { name: 'Crimson Sponge', material: 'Buttermilk & Raw Cacao', note: 'Velvet crumb.', color: '#821E28' },
    ],
  },
  {
    id: 'double-chocolate-fudge',
    slug: 'double-chocolate-fudge',
    name: 'Double Chocolate Fudge Cake',
    eyebrow: 'Chocolate Cake',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Three Fudge Layers', 'Chocolate Drip'],
    description:
      'Three rich fudge sponge layers finished with chocolate shavings and a dark ganache drip.',
    price: 5800,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF4EF',
    accentColor: '#2A1618',
    modelPath: '/models/molten-chocolate-dome.glb',
    imageUrl: '/images/layer-chocolate-berry.jpg',
    geometryStyle: 'drip',
    palette: { sponge: '#3B1D16', filling: '#2A1618', glaze: '#2A1618', topping: '#4A1F27', pearl: '#D8C3AA' },
    layers: [
      { name: 'Fudge Drip', material: 'Dark Couverture', note: 'Thick glossy ribbons.', color: '#2A1618' },
      { name: 'Fudge Sponge', material: 'Triple Cocoa', note: 'Dense, moist crumb.', color: '#3B1D16' },
    ],
  },
  {
    id: 'chocolate-chip-cookies',
    slug: 'chocolate-chip-cookies',
    name: 'Chocolate Chip Cookie Stack',
    eyebrow: 'Cookies · Box of 6',
    category: 'Chocolate',
    productType: 'Cookies',
    flavorNotes: ['Melted Dark Chunks', 'Brown Butter'],
    description:
      'Large golden brown-butter cookies stacked high with pools of melted Belgian dark chocolate.',
    price: 1850,
    sizes: [
      { label: 'Regular', diameter: 'Box of 6', multiplier: 1 },
      { label: 'Large', diameter: 'Box of 12', multiplier: 1.9 },
    ],
    bgColor: '#FFF4EF',
    accentColor: '#4A1F27',
    modelPath: '/models/salted-caramel-drip.glb',
    imageUrl: '/images/cookies-studio.jpg',
    geometryStyle: 'drip',
    palette: { sponge: '#B97E42', filling: '#2A1618', glaze: '#C98A3B', topping: '#4A1F27', pearl: '#D8C3AA' },
    layers: [
      { name: 'Dark Chunks', material: '70% Belgian Chocolate', note: 'Melted throughout.', color: '#2A1618' },
      { name: 'Golden Dough', material: 'Cultured Brown Butter', note: 'Crisp edge, soft center.', color: '#B97E42' },
    ],
  },
  {
    id: 'biscoff-stuffed-cookies',
    slug: 'biscoff-stuffed-cookies',
    name: 'Lotus Biscoff Stuffed Cookies',
    eyebrow: 'Cookies · Box of 6',
    category: 'Nut',
    productType: 'Cookies',
    flavorNotes: ['Spiced Speculoos', 'Caramelized Crumb'],
    description:
      'Warm spiced cookies stuffed with molten speculoos spread and toasted biscuit crumble.',
    price: 2050,
    sizes: [
      { label: 'Regular', diameter: 'Box of 6', multiplier: 1 },
      { label: 'Large', diameter: 'Box of 12', multiplier: 1.9 },
    ],
    bgColor: '#FFF4EF',
    accentColor: '#7D4E23',
    modelPath: '/models/salted-caramel-drip.glb',
    imageUrl: '/images/cookies-studio.jpg',
    geometryStyle: 'drip',
    palette: { sponge: '#B97E42', filling: '#A65F24', glaze: '#C98A3B', topping: '#7D4E23', pearl: '#E4C7A1' },
    layers: [
      { name: 'Speculoos Core', material: 'Warm Biscoff Spread', note: 'Molten spiced center.', color: '#A65F24' },
      { name: 'Cookie Dough', material: 'Brown Sugar & Cinnamon', note: 'Chewy baked finish.', color: '#B97E42' },
    ],
  },
  {
    id: 'belgian-chocolate-donuts',
    slug: 'belgian-chocolate-donuts',
    name: 'Belgian Chocolate Glazed Donuts',
    eyebrow: 'Donuts · Box of 6',
    category: 'Chocolate',
    productType: 'Donuts',
    flavorNotes: ['Brioche Dough', '70% Dark Glaze'],
    description:
      'Pillowy 24-hour fermented brioche donuts dipped in glossy dark chocolate ganache and cocoa nibs.',
    price: 1950,
    sizes: [
      { label: 'Regular', diameter: 'Box of 6', multiplier: 1 },
      { label: 'Large', diameter: 'Box of 12', multiplier: 1.9 },
    ],
    bgColor: '#FFF4EF',
    accentColor: '#4A1F27',
    modelPath: '/models/pistachio-cream-ring.glb',
    imageUrl: '/images/cupcakes-luxury.jpg',
    geometryStyle: 'ring-glaze',
    palette: { sponge: '#D9A76A', filling: '#2A1618', glaze: '#2A1618', topping: '#4A1F27', pearl: '#D8C3AA' },
    layers: [
      { name: 'Dark Glaze', material: '70% Belgian Ganache', note: 'Glossy coat.', color: '#2A1618' },
      { name: 'Brioche Ring', material: 'Cultured Butter Dough', note: 'Light, airy crumb.', color: '#D9A76A' },
    ],
  },
  {
    id: 'strawberry-rose-donuts',
    slug: 'strawberry-rose-donuts',
    name: 'Strawberry Cream Filled Donuts',
    eyebrow: 'Donuts · Box of 6',
    category: 'Fruit',
    productType: 'Donuts',
    flavorNotes: ['Wild Strawberry', 'Vanilla Custard'],
    description:
      'Sugar-dusted brioche bomboloni piped full with fresh strawberry compote and vanilla diplomat.',
    price: 2100,
    sizes: [
      { label: 'Regular', diameter: 'Box of 6', multiplier: 1 },
      { label: 'Large', diameter: 'Box of 12', multiplier: 1.9 },
    ],
    bgColor: '#FFF4EF',
    accentColor: '#9E3145',
    modelPath: '/models/strawberry-vanilla-cloud.glb',
    imageUrl: '/images/birthday-strawberry.jpg',
    geometryStyle: 'cloud',
    palette: { sponge: '#DFB682', filling: '#E0607E', glaze: '#F2C6CF', topping: '#B52B40', pearl: '#FFF4EF' },
    layers: [
      { name: 'Berry Diplomat', material: 'Strawberry & Vanilla Cream', note: 'Silky generous filling.', color: '#E0607E' },
      { name: 'Brioche Shell', material: 'Golden Sugar-Dusted Dough', note: 'Featherlight bite.', color: '#DFB682' },
    ],
  },
  {
    id: 'coffee-mocha-cake',
    slug: 'coffee-mocha-cake',
    name: 'Coffee Mocha Cake',
    eyebrow: 'Coffee & Chocolate',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Espresso Sponge', 'Mocha Cream'],
    description:
      'Coffee-soaked chocolate sponge layered with whipped mocha cream and roasted espresso beans.',
    price: 5300,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF4EF',
    accentColor: '#4A1F27',
    modelPath: '/models/tiramisu-tower.glb',
    imageUrl: '/images/cupcakes-luxury.jpg',
    geometryStyle: 'tower',
    palette: { sponge: '#4A2B1D', filling: '#D8C3AA', glaze: '#2A1618', topping: '#3B2014', pearl: '#FFF4EF' },
    layers: [
      { name: 'Mocha Cream', material: 'Espresso Whipped Ganache', note: 'Silky roasted finish.', color: '#D8C3AA' },
      { name: 'Coffee Sponge', material: 'Cold-Brew Soaked Cocoa', note: 'Aromatic depth.', color: '#4A2B1D' },
    ],
  },
  {
    id: 'signature-cappuccino',
    slug: 'signature-cappuccino',
    name: 'Cappuccino with Cookies',
    eyebrow: 'Specialty Coffee',
    category: 'Cream',
    productType: 'Coffee',
    flavorNotes: ['Single-Origin Espresso', 'Velvet Microfoam'],
    description:
      'A white ceramic cup and saucer with latte art, served with two freshly baked cookies beside it.',
    price: 1150,
    sizes: [
      { label: 'Regular', diameter: '240 ml + 2 Cookies', multiplier: 1 },
      { label: 'Large', diameter: '350 ml + 4 Cookies', multiplier: 1.45 },
    ],
    bgColor: '#FFF4EF',
    accentColor: '#4A1F27',
    modelPath: '/models/tiramisu-tower.glb',
    imageUrl: '/images/cookies-studio.jpg',
    geometryStyle: 'tower',
    palette: { sponge: '#7A5438', filling: '#FFF4EF', glaze: '#C98A3B', topping: '#4A1F27', pearl: '#FFF4EF' },
    layers: [
      { name: 'Microfoam', material: 'Steamed Whole Milk', note: 'Silky latte art.', color: '#FFF4EF' },
      { name: 'Double Espresso', material: 'Ethiopian Arabica', note: 'Nutty cocoa notes.', color: '#7A5438' },
    ],
  },
  {
    id: 'salted-caramel-cake',
    slug: 'salted-caramel-cake',
    name: 'Salted Caramel Cake',
    eyebrow: 'Signature Cake',
    category: 'Nut',
    productType: 'Cakes',
    flavorNotes: ['Burnt Sugar Drip', 'Toasted Praline'],
    description:
      'Tender caramel sponge topped with amber salted caramel drip, toasted nuts, and sea salt flakes.',
    price: 5400,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF4EF',
    accentColor: '#7D4E23',
    modelPath: '/models/salted-caramel-drip.glb',
    imageUrl: '/images/birthday-strawberry.jpg',
    geometryStyle: 'drip',
    palette: { sponge: '#C98A3B', filling: '#E4C7A1', glaze: '#B46622', topping: '#D89A4B', pearl: '#FFF4EF' },
    layers: [
      { name: 'Salted Caramel', material: 'Fleur de Sel Butterscotch', note: 'Glossy amber drip.', color: '#B46622' },
      { name: 'Praline Sponge', material: 'Toasted Hazelnut & Butter', note: 'Warm nut depth.', color: '#C98A3B' },
    ],
  },
  {
    id: 'pistachio-cream-cake',
    slug: 'pistachio-cream-cake',
    name: 'Pistachio Cream Cake',
    eyebrow: 'New Creation',
    category: 'Nut',
    productType: 'Cakes',
    flavorNotes: ['Bronte Pistachio', 'Mascarpone Whip'],
    description:
      'Roasted green pistachio glaze over tender almond sponge with whipped mascarpone and crushed nuts.',
    price: 5600,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF4EF',
    accentColor: '#4B6342',
    modelPath: '/models/pistachio-cream-ring.glb',
    imageUrl: '/images/birthday-floral.jpg',
    geometryStyle: 'ring-glaze',
    palette: { sponge: '#C7D1B2', filling: '#FFF4EF', glaze: '#88A674', topping: '#5F794D', pearl: '#E3D5BA' },
    layers: [
      { name: 'Pistachio Glaze', material: 'Stone-Ground Pistachio', note: 'Nutty green mirror.', color: '#88A674' },
      { name: 'Almond Sponge', material: 'Cultured Butter & Nut', note: 'Moist, tender crumb.', color: '#C7D1B2' },
    ],
  },
];

// Page 1 (Home) 8-Product Slider
export const HERO_SLIDES: HeroSlide[] = [
  FEATURED_PRODUCTS[0], // 1. Vanilla Bean Meringue Drip Cake
  FEATURED_PRODUCTS[1], // 2. Dark Chocolate Ganache Cake with raspberries
  FEATURED_PRODUCTS[2], // 3. Red Velvet Layer Cake
  FEATURED_PRODUCTS[3], // 4. Double Chocolate Fudge Cake
  FEATURED_PRODUCTS[4], // 5. Chocolate Chip Cookie Stack
  FEATURED_PRODUCTS[8], // 6. Coffee Mocha Cake
  FEATURED_PRODUCTS[9], // 7. Cappuccino with cookies
  FEATURED_PRODUCTS[10], // 8. Salted Caramel Cake
].map((item) => ({
  id: item.id,
  name: item.name,
  alt: `JJ ${item.name} — ${item.description}`,
  imageUrl: item.imageUrl ?? '/images/birthday-chocolate.jpg',
  fallbackItem: item,
}));

// Page 2 (New) 7-Product Circular Carousel
export const NEW_CREATIONS_SLIDES: HeroSlide[] = [
  {
    id: 'new-raspberry-cake',
    name: 'Premium Raspberry Cake',
    alt: 'JJ Premium Raspberry Cake with chocolate drip, fresh raspberries, and pink mousse layers',
    imageUrl: '/images/layer-chocolate-berry.jpg',
    fallbackItem: FEATURED_PRODUCTS[3],
  },
  {
    id: 'new-blueberry-mascarpone',
    name: 'Blueberry Mascarpone Cake',
    alt: 'JJ Blueberry Mascarpone Cake with wild berry compote and whipped cream',
    imageUrl: '/images/birthday-strawberry.jpg',
    fallbackItem: FEATURED_PRODUCTS[7],
  },
  {
    id: 'new-hazelnut-crunch',
    name: 'Hazelnut Chocolate Crunch Cake',
    alt: 'JJ Hazelnut Chocolate Crunch Cake with dark ganache and roasted hazelnuts',
    imageUrl: '/images/birthday-chocolate.jpg',
    fallbackItem: FEATURED_PRODUCTS[1],
  },
  {
    id: 'new-mocha-espresso',
    name: 'Mocha Espresso Cake',
    alt: 'JJ Mocha Espresso Cake with espresso-soaked sponge and mocha cream',
    imageUrl: '/images/cupcakes-luxury.jpg',
    fallbackItem: FEATURED_PRODUCTS[8],
  },
  {
    id: 'new-triple-choc-cookies',
    name: 'Triple Chocolate Cookie Box',
    alt: 'JJ Triple Chocolate Cookie Box with dark, milk, and white chocolate chunks',
    imageUrl: '/images/cookies-studio.jpg',
    fallbackItem: FEATURED_PRODUCTS[4],
  },
  {
    id: 'new-salted-caramel-drip',
    name: 'Salted Caramel Drip Cake',
    alt: 'JJ Salted Caramel Drip Cake with amber caramel and toasted praline',
    imageUrl: '/images/birthday-red-velvet.jpg',
    fallbackItem: FEATURED_PRODUCTS[10],
  },
  {
    id: 'new-pistachio-cream',
    name: 'Pistachio Cream Cake',
    alt: 'JJ Pistachio Cream Cake with roasted Bronte pistachio glaze',
    imageUrl: '/images/birthday-floral.jpg',
    fallbackItem: FEATURED_PRODUCTS[11],
  },
];

export const CATEGORIES: CategoryCardItem[] = [
  {
    id: 'cat-cakes',
    name: 'Cakes',
    line: 'Layered celebration cakes finished by hand.',
    imageUrl: '/images/birthday-strawberry.jpg',
    filterTab: 'Cakes',
  },
  {
    id: 'cat-donuts',
    name: 'Donuts',
    line: '24-hour brioche rings glazed and filled daily.',
    imageUrl: '/images/cupcakes-luxury.jpg',
    filterTab: 'Donuts',
  },
  {
    id: 'cat-cookies',
    name: 'Cookies',
    line: 'Thick brown-butter cookies with melted chunks.',
    imageUrl: '/images/cookies-studio.jpg',
    filterTab: 'Cookies',
  },
  {
    id: 'cat-coffee',
    name: 'Coffee',
    line: 'Freshly pulled espresso, mocha, and cappuccino.',
    imageUrl: '/images/birthday-chocolate.jpg',
    filterTab: 'Coffee',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    firstName: 'Ayesha',
    quote:
      'The Dark Chocolate Ganache Cake arrived chilled and spotless. Every slice tasted like a true European patisserie.',
  },
  {
    id: 't-2',
    firstName: 'Omar',
    quote:
      'Warm Chocolate Chip Cookies paired with their Cappuccino is our weekend ritual—never overly sweet, always fresh.',
  },
  {
    id: 't-3',
    firstName: 'Zainab',
    quote:
      'Ordered a Red Velvet Layer Cake and glazed donuts for a family dinner. Light, balanced, and unforgettable.',
  },
];

export const CRAFT_STEPS = [
  {
    step: '01',
    title: 'Stone-Milled & Cultured',
    subtitle: '05:00 AM — Kitchen Prep',
    description:
      'Cultured butter, stone-ground almond flour, and single-origin cacao tempered fresh every morning.',
    accent: '#D8C3AA',
  },
  {
    step: '02',
    title: 'Whipped & Folded',
    subtitle: '07:30 AM — The Core',
    description:
      'Berry compote and Madagascar vanilla chantilly folded gently into each tier.',
    accent: '#E0607E',
  },
  {
    step: '03',
    title: 'Enrobed in Ganache',
    subtitle: '09:15 AM — The Glaze',
    description:
      'Seventy-percent dark chocolate poured smoothly to set with a satin sheen.',
    accent: '#4A1F27',
  },
  {
    step: '04',
    title: 'Finished by Hand',
    subtitle: '10:30 AM — Presentation',
    description:
      'Fresh berries, toasted nuts, and chocolate curls placed by hand before service.',
    accent: '#2A1618',
  },
];

// Compatibility exports
export const CAKES = FEATURED_PRODUCTS;
export const BIRTHDAY_CAKES = FEATURED_PRODUCTS;
export const CUPCAKES = FEATURED_PRODUCTS;
export const COOKIES = FEATURED_PRODUCTS;
export const LAYER_CAKES = FEATURED_PRODUCTS;
export const CHOCOLATES = FEATURED_PRODUCTS;
export const COFFEE_ITEMS = FEATURED_PRODUCTS;
