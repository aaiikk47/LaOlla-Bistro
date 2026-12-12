export interface FloatingGarnish {
  src: string;
  alt: string;
  className: string;
  initialX: number;
  initialY: number;
  rotate: number;
  floatDelay: number;
  floatRange: number;
  depth: number;
}

export interface HeroSlide {
  id: string;
  indexLabel: string;
  pillName: string;
  shortName: string;
  eyebrow: string;
  watermark: string;
  headline: string[];
  description: string;
  price: number;
  menuId: string;
  heroImage: string;
  bgGradient: string;
  accentColor: string;
  textColor: string;
  garnishes: FloatingGarnish[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'tower-burger',
    indexLabel: '01',
    pillName: 'Crispy Chicken Tower Burger',
    shortName: 'Tower Burger',
    eyebrow: "Kanditheemu's Favorite Bistro",
    watermark: 'BURGER',
    headline: ['BIG BITE.', 'BIGGER', 'CRUNCH.'],
    description:
      'Golden buttermilk crispy chicken stacked high with melted cheddar, crisp lettuce, ripe tomato, and house sauce in a toasted brioche bun.',
    price: 80,
    menuId: 'bp-2',
    heroImage: '/images/hero/hero-burger.webp',
    bgGradient:
      'radial-gradient(circle at 54% 48%, #D48124 0%, #9E4B16 48%, #4F1E08 100%)',
    accentColor: '#FAF4EC',
    textColor: '#FAF4EC',
    garnishes: [
      {
        src: '/images/garnish/tomato.webp',
        alt: 'Fresh tomato slice',
        className: 'w-12 sm:w-20 md:w-28 top-[12%] left-[4%] sm:top-[16%] sm:left-[27%]',
        initialX: -50,
        initialY: -40,
        rotate: -24,
        floatDelay: 0,
        floatRange: 14,
        depth: 1.4,
      },
      {
        src: '/images/garnish/fry.webp',
        alt: 'Crispy golden fry',
        className: 'w-14 sm:w-24 md:w-32 top-[33%] left-[4%] sm:top-auto sm:bottom-[20%] sm:left-[25%]',
        initialX: -60,
        initialY: 50,
        rotate: 32,
        floatDelay: 0.4,
        floatRange: 16,
        depth: 1.8,
      },
      {
        src: '/images/garnish/onion.webp',
        alt: 'Red onion ring',
        className: 'w-11 sm:w-16 md:w-24 top-[13%] right-[5%] sm:top-[18%] sm:right-[24%]',
        initialX: 60,
        initialY: -35,
        rotate: 18,
        floatDelay: 0.8,
        floatRange: 12,
        depth: 1.2,
      },
      {
        src: '/images/garnish/chili.webp',
        alt: 'Fresh red chili',
        className: 'w-11 sm:w-16 md:w-24 top-[34%] right-[4%] sm:top-auto sm:bottom-[22%] sm:right-[24%]',
        initialX: 55,
        initialY: 45,
        rotate: -38,
        floatDelay: 0.2,
        floatRange: 18,
        depth: 1.6,
      },
    ],
  },
  {
    id: 'cheese-kottu',
    indexLabel: '02',
    pillName: 'Chicken & Cheese Kottu',
    shortName: 'Cheese Kottu',
    eyebrow: 'Sizzling Off The Griddle',
    watermark: 'KOTTU',
    headline: ['CHOPPED HOT.', 'MELTED', 'RIGHT.'],
    description:
      'Flaky shredded poratta wok-tossed with spiced tender chicken, sautéed onions, island chilies, and a rich melted cheddar finish.',
    price: 65,
    menuId: 'kp-6',
    heroImage: '/images/hero/hero-kottu.webp',
    bgGradient:
      'radial-gradient(circle at 54% 48%, #B85636 0%, #8E3B21 48%, #47180B 100%)',
    accentColor: '#FAF4EC',
    textColor: '#FAF4EC',
    garnishes: [
      {
        src: '/images/garnish/chili.webp',
        alt: 'Red chili pepper',
        className: 'w-11 sm:w-18 md:w-24 top-[12%] left-[4%] sm:top-[17%] sm:left-[28%]',
        initialX: -45,
        initialY: -50,
        rotate: 22,
        floatDelay: 0.1,
        floatRange: 16,
        depth: 1.5,
      },
      {
        src: '/images/garnish/onion.webp',
        alt: 'Red onion ring',
        className: 'w-12 sm:w-20 md:w-28 top-[33%] left-[4%] sm:top-auto sm:bottom-[22%] sm:left-[26%]',
        initialX: -55,
        initialY: 40,
        rotate: -15,
        floatDelay: 0.6,
        floatRange: 14,
        depth: 1.2,
      },
      {
        src: '/images/garnish/cilantro.webp',
        alt: 'Fresh cilantro',
        className: 'w-12 sm:w-18 md:w-24 top-[12%] right-[4%] sm:top-[16%] sm:right-[25%]',
        initialX: 50,
        initialY: -45,
        rotate: 35,
        floatDelay: 0.3,
        floatRange: 15,
        depth: 1.7,
      },
      {
        src: '/images/garnish/lime.webp',
        alt: 'Fresh lime wedge',
        className: 'w-12 sm:w-18 md:w-24 top-[34%] right-[4%] sm:top-auto sm:bottom-[20%] sm:right-[26%]',
        initialX: 60,
        initialY: 40,
        rotate: -28,
        floatDelay: 0.7,
        floatRange: 12,
        depth: 1.3,
      },
    ],
  },
  {
    id: 'butter-chicken',
    indexLabel: '03',
    pillName: 'Butter Chicken & 2 Poratta',
    shortName: 'Butter Chicken',
    eyebrow: 'Signature Indian Comfort',
    watermark: 'MASALA',
    headline: ['RICH GRAVY.', 'FLAKY', 'PORATTA.'],
    description:
      'Velvety spiced tomato-butter gravy slow-simmered with tender chicken, served piping hot alongside two crisp, golden layered porattas.',
    price: 90,
    menuId: 'ml-6',
    heroImage: '/images/hero/hero-butter-chicken.webp',
    bgGradient:
      'radial-gradient(circle at 54% 48%, #C44722 0%, #8C2710 50%, #440E05 100%)',
    accentColor: '#FAF4EC',
    textColor: '#FAF4EC',
    garnishes: [
      {
        src: '/images/garnish/cilantro.webp',
        alt: 'Fresh coriander leaf',
        className: 'w-12 sm:w-20 md:w-26 top-[12%] left-[4%] sm:top-[16%] sm:left-[27%]',
        initialX: -50,
        initialY: -35,
        rotate: -30,
        floatDelay: 0.2,
        floatRange: 15,
        depth: 1.4,
      },
      {
        src: '/images/garnish/tomato.webp',
        alt: 'Ripe tomato slice',
        className: 'w-12 sm:w-20 md:w-26 top-[34%] left-[4%] sm:top-auto sm:bottom-[20%] sm:left-[25%]',
        initialX: -60,
        initialY: 45,
        rotate: 20,
        floatDelay: 0.5,
        floatRange: 12,
        depth: 1.2,
      },
      {
        src: '/images/garnish/chili.webp',
        alt: 'Spice chili',
        className: 'w-11 sm:w-16 md:w-24 top-[13%] right-[4%] sm:top-[18%] sm:right-[24%]',
        initialX: 55,
        initialY: -40,
        rotate: 42,
        floatDelay: 0.9,
        floatRange: 16,
        depth: 1.8,
      },
      {
        src: '/images/garnish/onion.webp',
        alt: 'Red onion',
        className: 'w-11 sm:w-18 md:w-24 top-[34%] right-[4%] sm:top-auto sm:bottom-[22%] sm:right-[25%]',
        initialX: 50,
        initialY: 50,
        rotate: -18,
        floatDelay: 0.1,
        floatRange: 14,
        depth: 1.3,
      },
    ],
  },
  {
    id: 'tandoori-pizza',
    indexLabel: '04',
    pillName: 'Tandoori Chicken Pizza',
    shortName: 'Tandoori Pizza',
    eyebrow: 'Oven-Baked & Loaded',
    watermark: 'PIZZA',
    headline: ['A SLICE OF', 'ISLAND', 'FIRE.'],
    description:
      'Crisp golden crust crowned with smoky tandoori chicken, sweet red onion rings, fresh herbs, and a bubbling blanket of melted mozzarella.',
    price: 135,
    menuId: 'bp-9',
    heroImage: '/images/hero/hero-pizza.webp',
    bgGradient:
      'radial-gradient(circle at 54% 48%, #5D8D62 0%, #375E3B 50%, #172B19 100%)',
    accentColor: '#FAF4EC',
    textColor: '#FAF4EC',
    garnishes: [
      {
        src: '/images/garnish/mint.webp',
        alt: 'Fresh herb leaf',
        className: 'w-12 sm:w-20 md:w-26 top-[12%] left-[4%] sm:top-[17%] sm:left-[26%]',
        initialX: -45,
        initialY: -45,
        rotate: -20,
        floatDelay: 0.3,
        floatRange: 14,
        depth: 1.5,
      },
      {
        src: '/images/garnish/tomato.webp',
        alt: 'Tomato slice',
        className: 'w-12 sm:w-20 md:w-28 top-[34%] left-[4%] sm:top-auto sm:bottom-[20%] sm:left-[26%]',
        initialX: -55,
        initialY: 40,
        rotate: 25,
        floatDelay: 0.7,
        floatRange: 16,
        depth: 1.3,
      },
      {
        src: '/images/garnish/onion.webp',
        alt: 'Red onion ring',
        className: 'w-11 sm:w-18 md:w-24 top-[13%] right-[4%] sm:top-[17%] sm:right-[24%]',
        initialX: 55,
        initialY: -30,
        rotate: -35,
        floatDelay: 0.1,
        floatRange: 13,
        depth: 1.6,
      },
      {
        src: '/images/garnish/chili.webp',
        alt: 'Chili pepper',
        className: 'w-11 sm:w-16 md:w-22 top-[34%] right-[4%] sm:top-auto sm:bottom-[22%] sm:right-[25%]',
        initialX: 50,
        initialY: 45,
        rotate: 28,
        floatDelay: 0.6,
        floatRange: 15,
        depth: 1.4,
      },
    ],
  },
  {
    id: 'drinks-duo',
    indexLabel: '05',
    pillName: 'Skyblue Mojito & House Ferero Shake',
    shortName: 'Mojito & Shake',
    eyebrow: 'Zero-Proof & Ice Cold',
    watermark: 'CHILL',
    headline: ['SIP INTO', 'ISLAND', 'CHILL.'],
    description:
      'Cool off in our shaded courtyard with a sparkling lychee-lime Skyblue Mojito or our decadent hazelnut-chocolate House Ferero Shake.',
    price: 45,
    menuId: 'cd-11',
    heroImage: '/images/hero/hero-drinks-duo.webp',
    bgGradient:
      'radial-gradient(circle at 54% 48%, #4D2E22 0%, #2C1811 52%, #130A07 100%)',
    accentColor: '#FAF4EC',
    textColor: '#FAF4EC',
    garnishes: [
      {
        src: '/images/garnish/ice.webp',
        alt: 'Crystal ice cube',
        className: 'w-11 sm:w-16 md:w-24 top-[12%] left-[4%] sm:top-[16%] sm:left-[27%]',
        initialX: -50,
        initialY: -45,
        rotate: -18,
        floatDelay: 0.1,
        floatRange: 16,
        depth: 1.7,
      },
      {
        src: '/images/garnish/mint.webp',
        alt: 'Fresh mint sprig',
        className: 'w-12 sm:w-20 md:w-26 top-[34%] left-[4%] sm:top-auto sm:bottom-[20%] sm:left-[25%]',
        initialX: -55,
        initialY: 40,
        rotate: 22,
        floatDelay: 0.5,
        floatRange: 14,
        depth: 1.4,
      },
      {
        src: '/images/garnish/lime.webp',
        alt: 'Fresh lime wedge',
        className: 'w-12 sm:w-18 md:w-24 top-[12%] right-[4%] sm:top-[17%] sm:right-[24%]',
        initialX: 55,
        initialY: -40,
        rotate: 30,
        floatDelay: 0.2,
        floatRange: 15,
        depth: 1.5,
      },
      {
        src: '/images/garnish/chocolate.webp',
        alt: 'Dark chocolate chunk',
        className: 'w-11 sm:w-16 md:w-22 top-[34%] right-[4%] sm:top-auto sm:bottom-[22%] sm:right-[25%]',
        initialX: 50,
        initialY: 45,
        rotate: -26,
        floatDelay: 0.8,
        floatRange: 13,
        depth: 1.6,
      },
    ],
  },
];

export const COMBO_CARDS = [
  {
    id: 'combo-poratta',
    badge: 'ISLAND FAVORITE',
    title: 'PORATTA FEAST',
    subtitle: 'Butter Chicken or Tikka Masala + 2 Hot Flaky Poratta',
    price: 90,
    bgClass: 'bg-[#FAF4EC] text-[#1D120E]',
    accentClass: 'bg-[#A44B2F] text-[#FAF4EC]',
    image: '/images/hero/hero-butter-chicken.webp',
    menuId: 'ml-6',
  },
  {
    id: 'combo-tower-chill',
    badge: 'BESTSELLER DUO',
    title: 'TOWER & CHILL',
    subtitle: 'Crispy Chicken Tower Burger + Skyblue Mojito or Ferero Shake',
    price: 125,
    bgClass: 'bg-[#A44B2F] text-[#FAF4EC]',
    accentClass: 'bg-[#160C09] text-[#FAF4EC]',
    image: '/images/hero/hero-burger.webp',
    menuId: 'bp-2',
  },
  {
    id: 'combo-group',
    badge: 'IDEAL FOR 4 PAX',
    title: 'ISLAND GROUP PLATTER',
    subtitle: 'Shareable feast platter — perfect for families, surfers & evening hangouts',
    price: 495,
    bgClass: 'bg-[#3D6341] text-[#FAF4EC]',
    accentClass: 'bg-[#FAF4EC] text-[#172B19]',
    image: '/images/hero/hero-pizza.webp',
    menuId: 'bp-9',
  },
];

export const CUSTOMER_QUOTES = [
  {
    quote: 'Best place in town',
    author: 'Mohamed Naufal',
    source: 'Google Maps · 5★',
  },
  {
    quote: 'Best food.',
    author: 'Pratik Dhule',
    source: 'Google Maps · 5★',
  },
  {
    quote:
      'The food and drinks were delicious, and the ambiance was delightful. Highly recommend!',
    author: 'Husen Firushan',
    source: 'Google Maps · 5★',
  },
  {
    quote: 'Friendly environment. Delicious food. Fast service',
    author: 'Ismail Wadeef',
    source: 'Facebook · Recommends',
  },
  {
    quote: 'Best restaurant on the island',
    author: 'Ibrahim Athif',
    source: 'Google Maps · 5★',
  },
];
