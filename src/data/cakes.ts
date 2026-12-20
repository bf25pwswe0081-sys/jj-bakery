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

const ALL_FEATURED_PRODUCTS: CakeItem[] = [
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
    imageUrl: '/images/birthday-strawberry.jpg',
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
  {
    id: 'lemon-elderflower-cake',
    slug: 'lemon-elderflower-cake',
    name: 'Lemon Elderflower Cake',
    eyebrow: 'Seasonal Cake',
    category: 'Fruit',
    productType: 'Cakes',
    flavorNotes: ['Meyer Lemon', 'Elderflower Cream'],
    description:
      'A light lemon sponge layered with elderflower cream and tart lemon curd, finished with fresh citrus and a delicate glaze.',
    price: 5300,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF9E9',
    accentColor: '#6D7425',
    modelPath: '/models/lemon-meringue.glb',
    imageUrl: '/images/birthday-floral.jpg',
    geometryStyle: 'tart',
    palette: { sponge: '#DDBD72', filling: '#FFF4C9', glaze: '#F3DA72', topping: '#A6A94A', pearl: '#FFFDF3' },
    layers: [
      { name: 'Lemon Curd', material: 'Meyer Lemon', note: 'Bright and softly tart.', color: '#F3DA72' },
      { name: 'Elderflower Cream', material: 'Cultured Cream', note: 'Floral and silky.', color: '#FFF4C9' },
      { name: 'Citrus Sponge', material: 'Butter & Lemon Zest', note: 'Fine, tender crumb.', color: '#DDBD72' },
    ],
  },
  {
    id: 'strawberry-shortcake',
    slug: 'strawberry-shortcake',
    name: 'Strawberry Vanilla Shortcake',
    eyebrow: 'Fresh Fruit Cake',
    category: 'Fruit',
    productType: 'Cakes',
    flavorNotes: ['Fresh Strawberries', 'Vanilla Chantilly'],
    description:
      'Airy vanilla sponge, vanilla mascarpone chantilly, and macerated strawberries finished with a handmade berry glaze.',
    price: 5500,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF2F3',
    accentColor: '#A72D40',
    modelPath: '/models/strawberry-vanilla-cloud.glb',
    imageUrl: '/images/birthday-strawberry.jpg',
    geometryStyle: 'cloud',
    palette: { sponge: '#E2C99E', filling: '#FFF2EF', glaze: '#D96A7D', topping: '#B52B40', pearl: '#FFF9F4' },
    layers: [
      { name: 'Strawberry Glaze', material: 'Fresh Berry Compote', note: 'Glossy and naturally sweet.', color: '#D96A7D' },
      { name: 'Vanilla Chantilly', material: 'Mascarpone Cream', note: 'Light whipped finish.', color: '#FFF2EF' },
      { name: 'Vanilla Sponge', material: 'Madagascar Vanilla', note: 'Soft and delicate.', color: '#E2C99E' },
    ],
  },
  {
    id: 'classic-tiramisu-cake',
    slug: 'classic-tiramisu-cake',
    name: 'Classic Tiramisu Cake',
    eyebrow: 'Italian Classic',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Espresso', 'Mascarpone'],
    description:
      'Espresso-soaked sponge with whipped mascarpone and cocoa, presented as a refined layered Italian-style celebration cake.',
    price: 5700,
    sizes: STANDARD_SIZES,
    bgColor: '#F5EEE7',
    accentColor: '#4A3025',
    modelPath: '/models/tiramisu-tower.glb',
    imageUrl: '/images/cupcakes-luxury.jpg',
    geometryStyle: 'mille',
    palette: { sponge: '#80604A', filling: '#EEE1CF', glaze: '#5A3A2B', topping: '#3D2A20', pearl: '#FFF4EF' },
    layers: [
      { name: 'Cocoa Finish', material: 'Dark Dutch Cocoa', note: 'Fine, unsweetened dusting.', color: '#3D2A20' },
      { name: 'Mascarpone Cream', material: 'Italian Mascarpone', note: 'Smooth and balanced.', color: '#EEE1CF' },
      { name: 'Espresso Sponge', material: 'Fresh Coffee Soak', note: 'Moist and aromatic.', color: '#80604A' },
    ],
  },
  {
    id: 'mango-passionfruit-cake',
    slug: 'mango-passionfruit-cake',
    name: 'Mango Passionfruit Cake',
    eyebrow: 'Tropical Creation',
    category: 'Fruit',
    productType: 'Cakes',
    flavorNotes: ['Alphonso Mango', 'Passionfruit'],
    description:
      'Vanilla sponge layered with mango mousse and bright passionfruit curd, glazed for a clean, elegant finish.',
    price: 5600,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF6DC',
    accentColor: '#A66A18',
    modelPath: '/models/mango-vanilla-tower.glb',
    imageUrl: '/images/birthday-strawberry.jpg',
    geometryStyle: 'dome',
    palette: { sponge: '#DFC58A', filling: '#FFF0AD', glaze: '#E9A832', topping: '#C87919', pearl: '#FFF8D7' },
    layers: [
      { name: 'Passionfruit Curd', material: 'Tropical Fruit Curd', note: 'Vibrant and tart.', color: '#E9A832' },
      { name: 'Mango Mousse', material: 'Alphonso Mango', note: 'Silky and fragrant.', color: '#FFF0AD' },
      { name: 'Vanilla Sponge', material: 'Cultured Butter', note: 'Light, delicate crumb.', color: '#DFC58A' },
    ],
  },
  {
    id: 'ferrero-rocher-cake',
    slug: 'ferrero-rocher-cake',
    name: 'Hazelnut Praline Crunch Cake',
    eyebrow: 'Chocolate & Nut',
    category: 'Nut',
    productType: 'Cakes',
    flavorNotes: ['Hazelnut Praline', 'Milk Chocolate'],
    description:
      'Chocolate sponge with hazelnut praline mousse and crisp wafer crunch, wrapped in a smooth milk chocolate finish.',
    price: 5900,
    sizes: STANDARD_SIZES,
    bgColor: '#F7EFE8',
    accentColor: '#5A321D',
    modelPath: '/models/pistachio-cream-ring.glb',
    imageUrl: '/images/birthday-chocolate.jpg',
    geometryStyle: 'drip',
    palette: { sponge: '#573827', filling: '#D7AF82', glaze: '#7A4A2D', topping: '#A56D45', pearl: '#E8D2B4' },
    layers: [
      { name: 'Milk Chocolate Drip', material: 'Single-Origin Milk Chocolate', note: 'Soft and glossy.', color: '#7A4A2D' },
      { name: 'Hazelnut Praline', material: 'Roasted Piedmont Hazelnuts', note: 'Rich and nutty.', color: '#D7AF82' },
      { name: 'Chocolate Sponge', material: 'Cocoa & Brown Sugar', note: 'Moist with crisp wafer notes.', color: '#573827' },
    ],
  },
  {
    id: 'almond-praline-cake',
    slug: 'almond-praline-cake',
    name: 'Roasted Almond Praline Cake',
    eyebrow: 'Modern European',
    category: 'Nut',
    productType: 'Cakes',
    flavorNotes: ['Toasted Almond', 'Vanilla Caramel'],
    description:
      'Almond sponge with vanilla caramel mousse and roasted almond praline, finished with fine praline crumbs.',
    price: 5500,
    sizes: STANDARD_SIZES,
    bgColor: '#F8F1E8',
    accentColor: '#7B5A3D',
    modelPath: '/models/salted-caramel-drip.glb',
    imageUrl: '/images/birthday-floral.jpg',
    geometryStyle: 'ring-glaze',
    palette: { sponge: '#CDB28F', filling: '#E8D2B4', glaze: '#A77B50', topping: '#80603F', pearl: '#FFF7E8' },
    layers: [
      { name: 'Vanilla Caramel', material: 'Burnt Vanilla Sugar', note: 'Deep caramel aroma.', color: '#A77B50' },
      { name: 'Almond Praline', material: 'Roasted Almond & Butter', note: 'Crisp, aromatic crunch.', color: '#E8D2B4' },
      { name: 'Almond Sponge', material: 'Ground Almond & Wheat', note: 'Tender and evenly baked.', color: '#CDB28F' },
    ],
  },
  {
    id: 'black-forest-cake',
    slug: 'black-forest-cake',
    name: 'Black Forest Gateau',
    eyebrow: 'German Classic',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Morello Cherry', 'Whipped Cream'],
    description:
      'Dark chocolate sponge layered with tart Morello cherries and vanilla whipped cream, finished with chocolate curls.',
    price: 5900,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF3F4',
    accentColor: '#59202A',
    modelPath: '/models/black-forest.glb',
    imageUrl: '/images/birthday-chocolate.jpg',
    geometryStyle: 'layered',
    palette: { sponge: '#3D2018', filling: '#FFF6F0', glaze: '#7B1F2A', topping: '#25120F', pearl: '#FFF8F0' },
    layers: [
      { name: 'Morello Cherry', material: 'Dark Cherry Preserve', note: 'Bright acidity and natural fruit.', color: '#7B1F2A' },
      { name: 'Whipped Cream', material: 'Vanilla Double Cream', note: 'Light and softly sweet.', color: '#FFF6F0' },
      { name: 'Chocolate Sponge', material: 'Dutched Cocoa', note: 'Deep cocoa crumb.', color: '#3D2018' },
    ],
  },
  {
    id: 'orange-dark-chocolate-cake',
    slug: 'orange-dark-chocolate-cake',
    name: 'Dark Chocolate Orange Cake',
    eyebrow: 'Chocolate & Citrus',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Candied Orange', '70% Chocolate'],
    description:
      'Moist dark chocolate cake with fine orange zest and citrus marmalade, wrapped in a satin chocolate glaze.',
    price: 5600,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF5E5',
    accentColor: '#65401F',
    modelPath: '/models/molten-chocolate-dome.glb',
    imageUrl: '/images/birthday-chocolate.jpg',
    geometryStyle: 'dome',
    palette: { sponge: '#44261C', filling: '#D99939', glaze: '#2D1A14', topping: '#B86725', pearl: '#FFF3D7' },
    layers: [
      { name: 'Chocolate Glaze', material: '70% Dark Chocolate', note: 'Smooth and bittersweet.', color: '#2D1A14' },
      { name: 'Orange Marmalade', material: 'Seville Orange', note: 'Fragrant citrus centre.', color: '#D99939' },
      { name: 'Cocoa Sponge', material: 'Dutch Cocoa', note: 'Rich and tender.', color: '#44261C' },
    ],
  },
  {
    id: 'blueberry-lavender-cake',
    slug: 'blueberry-lavender-cake',
    name: 'Blueberry Lavender Cake',
    eyebrow: 'Botanical Fruit Cake',
    category: 'Fruit',
    productType: 'Cakes',
    flavorNotes: ['Wild Blueberry', 'Lavender Cream'],
    description:
      'Vanilla sponge layered with blueberry compote and gently aromatic lavender mascarpone cream.',
    price: 5800,
    sizes: STANDARD_SIZES,
    bgColor: '#F3F0F7',
    accentColor: '#4F4C75',
    modelPath: '/models/blueberry-cloud.glb',
    imageUrl: '/images/birthday-strawberry.jpg',
    geometryStyle: 'cloud',
    palette: { sponge: '#DED9C8', filling: '#F7F3E7', glaze: '#7773A1', topping: '#454A78', pearl: '#EAE6F1' },
    layers: [
      { name: 'Blueberry Compote', material: 'Wild Blueberries', note: 'Jammy and gently tart.', color: '#454A78' },
      { name: 'Lavender Cream', material: 'Mascarpone & Culinary Lavender', note: 'Soft floral balance.', color: '#F7F3E7' },
      { name: 'Vanilla Sponge', material: 'Madagascar Vanilla', note: 'Fine and light crumb.', color: '#DED9C8' },
    ],
  },
  {
    id: 'matcha-white-chocolate-cake',
    slug: 'matcha-white-chocolate-cake',
    name: 'Matcha White Chocolate Cake',
    eyebrow: 'Japanese Inspired',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Ceremonial Matcha', 'White Chocolate'],
    description:
      'Earthy matcha sponge with silky white chocolate cream and a restrained green-tea glaze.',
    price: 6100,
    sizes: STANDARD_SIZES,
    bgColor: '#F2F4EA',
    accentColor: '#55704A',
    modelPath: '/models/pistachio-cream-ring.glb',
    imageUrl: '/images/birthday-floral.jpg',
    geometryStyle: 'ring-glaze',
    palette: { sponge: '#A6B58A', filling: '#F8F2DF', glaze: '#71875D', topping: '#55704A', pearl: '#FFFBEF' },
    layers: [
      { name: 'Matcha Glaze', material: 'Ceremonial Green Tea', note: 'Earthy and smooth.', color: '#71875D' },
      { name: 'White Chocolate Cream', material: 'Ivory Couverture', note: 'Silky and balanced.', color: '#F8F2DF' },
      { name: 'Matcha Sponge', material: 'Stone-Ground Matcha', note: 'Soft green-tea crumb.', color: '#A6B58A' },
    ],
  },
  {
    id: 'carrot-walnut-cake',
    slug: 'carrot-walnut-cake',
    name: 'Spiced Carrot Walnut Cake',
    eyebrow: 'Bakery Classic',
    category: 'Nut',
    productType: 'Cakes',
    flavorNotes: ['Toasted Walnut', 'Cream Cheese'],
    description:
      'Moist spiced carrot sponge layered with cultured cream cheese frosting and toasted walnut praline.',
    price: 5200,
    sizes: STANDARD_SIZES,
    bgColor: '#FBF4E8',
    accentColor: '#74533A',
    modelPath: '/models/caramel-nut-tower.glb',
    imageUrl: '/images/birthday-floral.jpg',
    geometryStyle: 'layered',
    palette: { sponge: '#B9824F', filling: '#FFF7E8', glaze: '#E6C8A1', topping: '#74533A', pearl: '#FFFDF5' },
    layers: [
      { name: 'Cream Cheese Frosting', material: 'Cultured Cream Cheese', note: 'Tangy and smooth.', color: '#FFF7E8' },
      { name: 'Walnut Praline', material: 'Toasted Walnut', note: 'Crunchy, roasted finish.', color: '#74533A' },
      { name: 'Spiced Carrot Sponge', material: 'Fresh Carrot & Cinnamon', note: 'Moist and aromatic.', color: '#B9824F' },
    ],
  },
  {
    id: 'coconut-pineapple-cake',
    slug: 'coconut-pineapple-cake',
    name: 'Coconut Pineapple Cake',
    eyebrow: 'Tropical Celebration',
    category: 'Fruit',
    productType: 'Cakes',
    flavorNotes: ['Roasted Coconut', 'Pineapple Curd'],
    description:
      'Tender coconut sponge filled with pineapple curd and vanilla coconut cream, finished with toasted coconut.',
    price: 5400,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF9EC',
    accentColor: '#87704B',
    modelPath: '/models/mango-vanilla-tower.glb',
    imageUrl: '/images/birthday-floral.jpg',
    geometryStyle: 'tart',
    palette: { sponge: '#E1CC9D', filling: '#FFF7D8', glaze: '#F1E4C3', topping: '#A18A62', pearl: '#FFFDF1' },
    layers: [
      { name: 'Pineapple Curd', material: 'Fresh Golden Pineapple', note: 'Bright and tropical.', color: '#E7C95F' },
      { name: 'Coconut Cream', material: 'Roasted Coconut Milk', note: 'Soft tropical richness.', color: '#FFF7D8' },
      { name: 'Coconut Sponge', material: 'Coconut & Vanilla', note: 'Tender and fragrant.', color: '#E1CC9D' },
    ],
  },
  {
    id: 'opera-cake',
    slug: 'opera-cake',
    name: 'Chocolate Opera Cake',
    eyebrow: 'French Patisserie',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Coffee Jaconde', 'Chocolate Ganache'],
    description:
      'Fine coffee-almond sponge alternated with espresso buttercream and dark chocolate ganache.',
    price: 6200,
    sizes: STANDARD_SIZES,
    bgColor: '#F5EEE8',
    accentColor: '#3B2118',
    modelPath: '/models/tiramisu-tower.glb',
    imageUrl: '/images/layer-chocolate-berry.jpg',
    geometryStyle: 'mille',
    palette: { sponge: '#694735', filling: '#C7A889', glaze: '#2B1812', topping: '#4A3025', pearl: '#FFF3E8' },
    layers: [
      { name: 'Chocolate Glaze', material: 'Dark Couverture', note: 'Thin, polished finish.', color: '#2B1812' },
      { name: 'Coffee Buttercream', material: 'Espresso & Butter', note: 'Silky with roasted depth.', color: '#C7A889' },
      { name: 'Almond Jaconde', material: 'Coffee Almond Sponge', note: 'Fine European sponge.', color: '#694735' },
    ],
  },
  {
    id: 'passionfruit-cheesecake',
    slug: 'passionfruit-cheesecake',
    name: 'Passionfruit Vanilla Cheesecake',
    eyebrow: 'Baked Cheesecake',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Vanilla Cheesecake', 'Passionfruit'],
    description:
      'A creamy vanilla cheesecake on a crisp biscuit base, finished with fresh passionfruit glaze.',
    price: 5750,
    sizes: STANDARD_SIZES,
    bgColor: '#FFF7DE',
    accentColor: '#8A651F',
    modelPath: '/models/passionfruit-cheesecake.glb',
    imageUrl: '/images/birthday-strawberry.jpg',
    geometryStyle: 'cheesecake',
    palette: { sponge: '#C9A66F', filling: '#FFF7DC', glaze: '#E7B93E', topping: '#B97918', pearl: '#FFFDF2' },
    layers: [
      { name: 'Passionfruit Glaze', material: 'Fresh Passionfruit', note: 'Tangy and naturally aromatic.', color: '#E7B93E' },
      { name: 'Vanilla Cheesecake', material: 'Cream Cheese & Vanilla', note: 'Dense, smooth and creamy.', color: '#FFF7DC' },
      { name: 'Biscuit Base', material: 'Vanilla Butter Biscuit', note: 'Crisp caramelized base.', color: '#C9A66F' },
    ],
  },
];

// Photo collection: one product per photograph in /public/images.
// Each item inherits sizes, palette and 3D model settings from a close match
// in the core menu, so the detail view and cart behave the same.
const SIGNATURE = ALL_FEATURED_PRODUCTS;

function fromBase(
  base: CakeItem,
  item: Pick<
    CakeItem,
    'id' | 'name' | 'eyebrow' | 'category' | 'productType' | 'flavorNotes' | 'description' | 'price' | 'imageUrl'
  >
): CakeItem {
  return { ...base, ...item, slug: item.id };
}

export const PHOTO_COLLECTION: CakeItem[] = [
  fromBase(SIGNATURE[0], {
    id: 'pink-ombre-birthday-cake',
    name: 'Pink Ombré Birthday Cake',
    eyebrow: 'Celebration Cake',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Vanilla Bean', 'Rose Buttercream'],
    description:
      'Three-tone pink buttercream with sugar pearls, gold leaf, fresh roses and a gold "Happy Birthday" topper.',
    price: 6500,
    imageUrl: '/images/berry-vanilla-pancakes.jpg',
  }),
  fromBase(SIGNATURE[0], {
    id: 'pink-butterfly-cake',
    name: 'Pink Butterfly Cake',
    eyebrow: 'Celebration Cake',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Vanilla Sponge', 'Strawberry Cream'],
    description:
      'Textured pink buttercream finished with painted wafer butterflies, sugar pearls and golden candles.',
    price: 6200,
    imageUrl: '/images/celebration-floral-cake.jpg',
  }),
  fromBase(SIGNATURE[0], {
    id: 'butterfly-bunny-party-cake',
    name: 'Butterfly Bunny Party Cake',
    eyebrow: 'Kids Celebration',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Vanilla Sponge', 'Berry Cream'],
    description:
      'A pastel pink cake with a handmade fondant bunny, butterflies, sugar flowers and pearl spheres.',
    price: 7500,
    imageUrl: '/images/celebration-pink-cake.jpg',
  }),
  fromBase(SIGNATURE[0], {
    id: 'unicorn-rainbow-cake',
    name: 'Unicorn Rainbow Cake',
    eyebrow: 'Kids Celebration',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Rainbow Sponge', 'Vanilla Buttercream'],
    description:
      'Vanilla buttercream outside, six rainbow layers inside, crowned with a fondant unicorn and a cupcake.',
    price: 7000,
    imageUrl: '/images/unicorn-cream-cake.jpg',
  }),
  fromBase(SIGNATURE[0], {
    id: 'vintage-bow-cake',
    name: 'Vintage Bow Cake',
    eyebrow: 'Signature Design',
    category: 'Cream',
    productType: 'Cakes',
    flavorNotes: ['Caramel Buttercream', 'Vanilla Sponge'],
    description:
      'A vintage-style cake in caramel buttercream with piped hearts, shell borders and chocolate satin bows.',
    price: 5600,
    imageUrl: '/images/pink-birthday-cake.jpg',
  }),
  fromBase(SIGNATURE[1], {
    id: 'chocolate-ombre-cake',
    name: 'Chocolate Ombré Cake',
    eyebrow: 'Celebration Cake',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Milk Chocolate', 'Vanilla Cream'],
    description:
      'Vanilla-to-chocolate ombré buttercream topped with chocolate rosettes, wafer sticks, cookies and pearls.',
    price: 6800,
    imageUrl: '/images/drizzle-chocolate-cake.jpg',
  }),
  fromBase(SIGNATURE[1], {
    id: 'golden-chocolate-drip-cake',
    name: 'Golden Chocolate Drip Cake',
    eyebrow: 'Celebration Cake',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Dark Chocolate', 'Hazelnut Praline'],
    description:
      'Vanilla buttercream with a dark chocolate drip, gold leaf, gilded macarons and hazelnut pralines.',
    price: 7200,
    imageUrl: '/images/strawberry-red-cake.jpg',
  }),
  fromBase(SIGNATURE[1], {
    id: 'two-tier-chocolate-drip-cake',
    name: 'Two-Tier Chocolate Drip Cake',
    eyebrow: 'Grand Celebration',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Belgian Chocolate', 'Mocha Buttercream'],
    description:
      'Two tiers of mocha buttercream with a chocolate drip, chocolate shards, truffles and a glazed donut on top.',
    price: 9500,
    imageUrl: '/images/pink-glazed-donuts.jpg',
  }),
  fromBase(SIGNATURE[1], {
    id: 'mini-chocolate-berry-cakes',
    name: 'Mini Chocolate Berry Cakes',
    eyebrow: 'Petite Cakes · Box of 4',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Chocolate Ganache', 'Fresh Berries'],
    description:
      'Individual chocolate layer cakes piped with ganache and topped with raspberries, blueberries and strawberries.',
    price: 3600,
    imageUrl: '/images/chocolate-berry-cakes.jpg',
  }),
  fromBase(SIGNATURE[3], {
    id: 'molten-chocolate-lava-cake',
    name: 'Molten Chocolate Lava Cake',
    eyebrow: 'Warm Dessert',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Dark Chocolate', 'Fresh Strawberry'],
    description:
      'A rich chocolate cake with a molten centre, served warm with fresh strawberries.',
    price: 1500,
    imageUrl: '/images/oreo-brownie-cake.jpg',
  }),
  fromBase(SIGNATURE[3], {
    id: 'chocolate-cream-swiss-roll',
    name: 'Chocolate Cream Swiss Roll',
    eyebrow: 'Rolled Sponge',
    category: 'Chocolate',
    productType: 'Cakes',
    flavorNotes: ['Cocoa Sponge', 'Whipped Cream'],
    description:
      'Soft cocoa sponge rolled with whipped cream and covered in chocolate frosting, finished with sugared cranberries.',
    price: 3800,
    imageUrl: '/images/chocolate-swiss-roll.jpg',
  }),
  fromBase(SIGNATURE[2], {
    id: 'strawberry-red-velvet-cake',
    name: 'Strawberry Red Velvet Cake',
    eyebrow: 'Classic Layer Cake',
    category: 'Fruit',
    productType: 'Cakes',
    flavorNotes: ['Red Velvet', 'White Chocolate Strawberries'],
    description:
      'Red velvet layers with cream cheese frosting, a red velvet crumb coat and white-chocolate-dipped strawberries.',
    price: 5900,
    imageUrl: '/images/berry-red-velvet-cake.jpg',
  }),
  fromBase(SIGNATURE[2], {
    id: 'strawberry-vanilla-cream-cake',
    name: 'Strawberry Vanilla Cream Cake',
    eyebrow: 'Fresh Fruit Cake',
    category: 'Fruit',
    productType: 'Cakes',
    flavorNotes: ['Fresh Strawberries', 'Vanilla Buttercream'],
    description:
      'Vanilla sponge and smooth vanilla buttercream, lined and crowned with fresh-cut strawberries.',
    price: 5700,
    imageUrl: '/images/strawberry-cream-cake.jpg',
  }),
  fromBase(SIGNATURE[2], {
    id: 'raspberry-charlotte-cake',
    name: 'Raspberry Charlotte Cake',
    eyebrow: 'Chilled Dessert Cake',
    category: 'Fruit',
    productType: 'Cakes',
    flavorNotes: ['Raspberry Mousse', 'Ladyfingers'],
    description:
      'A ring of ladyfingers around raspberry ripple mousse, topped with raspberry glaze and fresh berries.',
    price: 6000,
    imageUrl: '/images/oreo-donuts.jpg',
  }),
  fromBase(SIGNATURE[0], {
    id: 'carrot-walnut-cake',
    name: 'Carrot Walnut Cake',
    eyebrow: 'Spiced Classic',
    category: 'Nut',
    productType: 'Cakes',
    flavorNotes: ['Spiced Carrot', 'Cream Cheese Frosting'],
    description:
      'Moist spiced carrot cake with thick cream cheese frosting and toasted walnuts.',
    price: 4800,
    imageUrl: '/images/caramel-nut-cake.jpg',
  }),
  fromBase(SIGNATURE[0], {
    id: 'mini-carrot-cakes',
    name: 'Mini Carrot Cakes',
    eyebrow: 'Petite Cakes · Box of 4',
    category: 'Nut',
    productType: 'Cakes',
    flavorNotes: ['Spiced Carrot', 'Toasted Walnut'],
    description:
      'Two-layer mini carrot cakes with cream cheese frosting, walnuts and a small fondant carrot on top.',
    price: 3400,
    imageUrl: '/images/mini-chocolate-cakes.jpg',
  }),
  fromBase(SIGNATURE[6], {
    id: 'cookies-and-cream-donuts',
    name: 'Cookies & Cream Donuts',
    eyebrow: 'Brioche Donuts · Box of 4',
    category: 'Chocolate',
    productType: 'Donuts',
    flavorNotes: ['Vanilla Glaze', 'Chocolate Cookie Crumb'],
    description:
      'Fluffy brioche donuts dipped in vanilla glaze and covered with crushed chocolate sandwich cookies.',
    price: 2200,
    imageUrl: '/images/chocolate-brownie-stack.jpg',
  }),
  fromBase(SIGNATURE[6], {
    id: 'chocolate-cookie-crumb-donuts',
    name: 'Chocolate Cookie Crumb Donuts',
    eyebrow: 'Baked Donuts · Box of 4',
    category: 'Chocolate',
    productType: 'Donuts',
    flavorNotes: ['Cocoa Donut', 'Cookies & Cream Glaze'],
    description:
      'Baked chocolate donuts with a thick vanilla glaze and chocolate cookie pieces.',
    price: 1950,
    imageUrl: '/images/oreo-cookie-stack.jpg',
  }),
  fromBase(SIGNATURE[6], {
    id: 'cookie-crown-donut',
    name: 'Cookie Crown Donut',
    eyebrow: 'Bakery Special',
    category: 'Chocolate',
    productType: 'Donuts',
    flavorNotes: ['Maple Glaze', 'Chocolate Chip Cookie'],
    description:
      'A glazed donut topped with whipped buttercream, chocolate chunks and a fresh-baked chocolate chip cookie.',
    price: 1200,
    imageUrl: '/images/giant-cookie-stack.jpg',
  }),
  fromBase(SIGNATURE[7], {
    id: 'vanilla-sprinkle-donuts',
    name: 'Vanilla Sprinkle Donuts',
    eyebrow: 'Baked Donuts · Box of 4',
    category: 'Cream',
    productType: 'Donuts',
    flavorNotes: ['Vanilla Glaze', 'Rainbow Sprinkles'],
    description:
      'Soft baked donuts with a glossy vanilla glaze and rainbow sprinkles.',
    price: 1750,
    imageUrl: '/images/sprinkle-donuts.jpg',
  }),
  fromBase(SIGNATURE[5], {
    id: 'raspberry-jam-sugar-cookies',
    name: 'Raspberry Jam Sugar Cookies',
    eyebrow: 'Stuffed Cookies · Box of 4',
    category: 'Fruit',
    productType: 'Cookies',
    flavorNotes: ['Raspberry Jam', 'Vanilla Sugar'],
    description:
      'Thick, soft sugar cookies filled with raspberry jam and cream, dusted with powdered sugar.',
    price: 2100,
    imageUrl: '/images/berry-pancake-stack.jpg',
  }),
  fromBase(SIGNATURE[4], {
    id: 'sprinkle-donut-cookies',
    name: 'Sprinkle Donut Cookies',
    eyebrow: 'Iced Cookies · Box of 6',
    category: 'Cream',
    productType: 'Cookies',
    flavorNotes: ['Butter Sugar Cookie', 'Pink Royal Icing'],
    description:
      'Donut-shaped butter cookies with pink icing and pastel sprinkles, perfect for parties.',
    price: 1800,
    imageUrl: '/images/birthday-donut-box.jpg',
  }),
  fromBase(SIGNATURE[4], {
    id: 'assorted-donut-cookie-platter',
    name: 'Assorted Donut Cookie Platter',
    eyebrow: 'Party Platter · 12 Pieces',
    category: 'Chocolate',
    productType: 'Cookies',
    flavorNotes: ['Chocolate Dip', 'Coconut & Sprinkles'],
    description:
      'A platter of donut-shaped cookies dipped in chocolate and icing, finished with coconut, sprinkles and crumble.',
    price: 3200,
    imageUrl: '/images/chocolate-glazed-donuts.jpg',
  }),
];

export const FEATURED_PRODUCTS: CakeItem[] = [
  ...ALL_FEATURED_PRODUCTS.slice(0, 7),
  ...PHOTO_COLLECTION,
];

const PHOTO_COLLECTION_SLIDES: HeroSlide[] = PHOTO_COLLECTION.map((item) => ({
  id: `new-${item.id}`,
  name: item.name,
  alt: `JJ ${item.name}: ${item.description}`,
  imageUrl: item.imageUrl ?? '/images/birthday-chocolate.jpg',
  fallbackItem: item,
}));

// Page 1 (Home) 7-Product Slider
export const HERO_SLIDES: HeroSlide[] = [
  FEATURED_PRODUCTS[0], // 1. Vanilla Bean Meringue Drip Cake
  FEATURED_PRODUCTS[1], // 2. Dark Chocolate Ganache Cake with raspberries
  FEATURED_PRODUCTS[2], // 3. Red Velvet Layer Cake
  FEATURED_PRODUCTS[3], // 4. Double Chocolate Fudge Cake
  FEATURED_PRODUCTS[4], // 5. Chocolate Chip Cookie Stack
  FEATURED_PRODUCTS[5], // 6. Lotus Biscoff Stuffed Cookies
  FEATURED_PRODUCTS[6], // 7. Belgian Chocolate Glazed Donuts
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
    id: 'new-lemon-elderflower',
    name: 'Lemon Elderflower Cake',
    alt: 'JJ Lemon Elderflower Cake with citrus curd, vanilla sponge, and floral cream',
    imageUrl: '/images/birthday-floral.jpg',
    fallbackItem: FEATURED_PRODUCTS[0],
  },
  {
    id: 'new-strawberry-shortcake',
    name: 'Strawberry Vanilla Shortcake',
    alt: 'JJ Strawberry Vanilla Shortcake with fresh berries and mascarpone chantilly',
    imageUrl: '/images/birthday-strawberry.jpg',
    fallbackItem: FEATURED_PRODUCTS[1],
  },
  {
    id: 'new-tiramisu-cake',
    name: 'Classic Tiramisu Cake',
    alt: 'JJ Classic Tiramisu Cake with espresso-soaked sponge and mascarpone cream',
    imageUrl: '/images/cupcakes-luxury.jpg',
    fallbackItem: FEATURED_PRODUCTS[2],
  },
  {
    id: 'new-mango-passionfruit',
    name: 'Mango Passionfruit Cake',
    alt: 'JJ Mango Passionfruit Cake with tropical fruit mousse and vanilla sponge',
    imageUrl: '/images/birthday-red-velvet.jpg',
    fallbackItem: FEATURED_PRODUCTS[3],
  },
  {
    id: 'new-hazelnut-praline',
    name: 'Hazelnut Praline Crunch Cake',
    alt: 'JJ Hazelnut Praline Crunch Cake with chocolate glaze and crisp hazelnut layers',
    imageUrl: '/images/birthday-chocolate.jpg',
    fallbackItem: FEATURED_PRODUCTS[4],
  },
  {
    id: 'new-almond-praline',
    name: 'Roasted Almond Praline Cake',
    alt: 'JJ Roasted Almond Praline Cake with vanilla caramel and almond praline',
    imageUrl: '/images/cookies-studio.jpg',
    fallbackItem: FEATURED_PRODUCTS[5],
  },
  {
    id: 'new-pistachio-cream',
    name: 'Pistachio Cream Cake',
    alt: 'JJ Pistachio Cream Cake with roasted Bronte pistachio glaze',
    imageUrl: '/images/layer-chocolate-berry.jpg',
    fallbackItem: FEATURED_PRODUCTS[6],
  },
  ...PHOTO_COLLECTION_SLIDES,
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
