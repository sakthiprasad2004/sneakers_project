export const sampleProducts = [
  {
    name: 'AeroPulse Runner',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 220,
    stock: 24,
    description: 'Featherlight knit upper with responsive foam for all-day pace.',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured', 'new'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 60 * 6),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Monochrome Glide',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 190,
    stock: 40,
    description: 'Minimal silhouette inspired by gallery-ready monochrome palettes.',
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: false,
    dropTime: new Date(Date.now() + 1000 * 60 * 60 * 30),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Velocity Max',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 240,
    stock: 18,
    description: 'High-energy sole with street-tested durability.',
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 120),
    sizes: ['7', '8', '9', '10']
  },
  {
    name: 'Urban Shadow Low',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 180,
    stock: 35,
    description: 'Low-profile sneaker built for daily city runs.',
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['streetwear'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Carbon Street Shell',
    brand: 'SneakPeek Labs',
    category: 'outerwear',
    price: 260,
    stock: 12,
    description: 'Technical shell for city downpours with matte stealth finish.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['streetwear'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 45),
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    name: 'Studio Knit Crew',
    brand: 'SneakPeek Labs',
    category: 'streetwear',
    price: 120,
    stock: 60,
    description: 'Soft-touch knit with engineered ventilation.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523380858894-21cc5c2afc9e?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    name: 'Midnight Oversize Tee',
    brand: 'SneakPeek Labs',
    category: 'streetwear',
    price: 90,
    stock: 80,
    description: 'Premium cotton oversized tee.',
    images: [
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    name: 'NeoFlex Pro',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 210,
    stock: 22,
    description: 'Flexible sole engineered for long walks.',
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 180),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'StreetGrid Classic',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 170,
    stock: 45,
    description: 'Classic street sneaker with modern comfort.',
    images: [
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['streetwear'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Lunar Fade High',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 230,
    stock: 28,
    description: 'High-top with sculpted ankle padding and ombré finish.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 90),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Signal Knit Low',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 175,
    stock: 34,
    description: 'Ventilated knit upper with soft crash pad heel.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Nimbus Trail GTX',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 260,
    stock: 15,
    description: 'Weatherproof trail sneaker with city styling.',
    images: [
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 30),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Echo Foam Slide',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 95,
    stock: 70,
    description: 'Minimal slide with sculpted foam for daily comfort.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['streetwear'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10', '11']
  },
  {
    name: 'Arc Runner Lite',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 185,
    stock: 38,
    description: 'Featherweight daily trainer with curved rocker.',
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 240),
    sizes: ['7', '8', '9', '10']
  },
  {
    name: 'Prism Runner',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 205,
    stock: 30,
    description: 'Bold color-blocked runner with responsive midsole.',
    images: [
      'https://images.unsplash.com/photo-1508614999368-9260051291ea?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Halo Court Low',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 160,
    stock: 52,
    description: 'Court-inspired sneaker with soft leather touch.',
    images: [
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['streetwear'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Strata Trail Mid',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 240,
    stock: 20,
    description: 'Mid-cut trail shoe with grippy outsole.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 300),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Pulse Knit Mid',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 195,
    stock: 26,
    description: 'Mid-cut knit sneaker with elastic collar.',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Calm Cloud Mule',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 110,
    stock: 60,
    description: 'Backless mule with plush cloud foam.',
    images: [
      'https://images.unsplash.com/photo-1523380858894-21cc5c2afc9e?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 60 * 12),
    sizes: ['6', '7', '8', '9', '10', '11']
  },
  {
    name: 'Atlas Hike Low',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 215,
    stock: 32,
    description: 'Hiking-grade sole, gallery-ready upper.',
    images: [
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Tactile Runner',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 175,
    stock: 44,
    description: 'Rubberized overlays with breathable mesh base.',
    images: [
      'https://images.unsplash.com/photo-1508614999368-9260051291ea?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['streetwear'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 20),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Crest Court Classic',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 150,
    stock: 55,
    description: 'Refined tennis-style with soft lining.',
    images: [
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Drift Foam Runner',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 165,
    stock: 48,
    description: 'Sculpted foam runner for effortless stride.',
    images: [
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10', '11']
  },
  {
    name: 'Spectra Glide',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 200,
    stock: 33,
    description: 'Sleek glide system for ultra-smooth transitions.',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 15),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Gallery Leather Low',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 245,
    stock: 21,
    description: 'Full-grain leather with satin lining.',
    images: [
      'https://images.unsplash.com/photo-1508614999368-9260051291ea?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['premium'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Mono Mist Runner',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 180,
    stock: 36,
    description: 'Neutral palette runner with breathable mesh.',
    images: [
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Cobalt Sprint',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 210,
    stock: 29,
    description: 'Performance sprint silhouette with cobalt hits.',
    images: [
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 70),
    sizes: ['7', '8', '9', '10']
  },
  {
    name: 'Slate Suede Low',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 185,
    stock: 42,
    description: 'Soft suede upper with tonal laces.',
    images: [
      'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['premium'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['6', '7', '8', '9', '10']
  },
  {
    name: 'Aero Surge',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 205,
    stock: 37,
    description: 'Balanced cushioning with breathable knit.',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['new'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 10),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Polar Drift High',
    brand: 'SneakPeek Labs',
    category: 'sneakers',
    price: 235,
    stock: 19,
    description: 'Insulated high-top for cold city nights.',
    images: [
      'https://images.unsplash.com/photo-1528701800489-20be9f4e2e47?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1508614983800-00d91c43a6af?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['7', '8', '9', '10', '11']
  },
  {
    name: 'Pulse Street Boot',
    brand: 'SneakPeek Labs',
    category: 'outerwear',
    price: 250,
    stock: 18,
    description: 'Hybrid boot-sneaker for wet streets.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['streetwear'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 55),
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    name: 'Shadow Tech Parka',
    brand: 'SneakPeek Labs',
    category: 'outerwear',
    price: 280,
    stock: 16,
    description: 'Matte waterproof parka with taped seams.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['premium'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    name: 'Studio Layer Hoodie',
    brand: 'SneakPeek Labs',
    category: 'streetwear',
    price: 140,
    stock: 58,
    description: 'French terry hoodie with clean lines.',
    images: [
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523380858894-21cc5c2afc9e?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['featured'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    name: 'Minimal Track Pant',
    brand: 'SneakPeek Labs',
    category: 'streetwear',
    price: 130,
    stock: 62,
    description: 'Tapered track pant with laser-cut vents.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['streetwear'],
    isLiveDrop: false,
    dropTime: new Date(),
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    name: 'Featherweight Puffer',
    brand: 'SneakPeek Labs',
    category: 'outerwear',
    price: 260,
    stock: 25,
    description: 'Ultralight insulated puffer with matte finish.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1400&q=80',
      'https://images.unsplash.com/photo-1523380858894-21cc5c2afc9e?auto=format&fit=crop&w=1400&q=80'
    ],
    tags: ['premium'],
    isLiveDrop: true,
    dropTime: new Date(Date.now() + 1000 * 60 * 180),
    sizes: ['S', 'M', 'L', 'XL']
  }
];
