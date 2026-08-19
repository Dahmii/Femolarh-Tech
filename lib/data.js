// lib/data.js
// Central seed data. In production, swap this module for real queries
// against Postgres/MongoDB (see lib/db.js for the persistence seam).

export const BUSINESS = {
  name: "FemolarhTech",
  tagline: "Brand New & Premium UK-Used Devices",
  address: "Obafemi Awolowo University, Ile-Ife, Osun State",
  city: "Ife, Nigeria",
  delivery: "Nationwide Delivery",
  phone: "+2348028335054", // update with real WhatsApp business number
  whatsappNumber: "2348028335054", // digits only, international format, no +
  email: "hello@femolarhtech.com",
  hours: "Mon – Sat, 9:00am – 7:00pm"
};

export const CATEGORIES = [
  { id: "iphone", label: "iPhone", icon: "iphone" },
  { id: "samsung", label: "Samsung", icon: "samsung" },
  { id: "laptop", label: "Laptop", icon: "laptop" },
  { id: "accessories", label: "Accessories", icon: "accessories" },
  { id: "games", label: "Games", icon: "games" },
  { id: "audio", label: "Audio", icon: "audio" },
  { id: "tablets", label: "Tablets", icon: "tablet" },
  { id: "watches", label: "Watches", icon: "watch" }
];

export const CONDITIONS = [
  { id: "new", label: "Brand New" },
  { id: "uk-used", label: "UK Used – Premium" }
];

// price in NGN (Nigerian Naira, smallest visual unit — not kobo)
export const PRODUCTS = [
  {
    id: "p001",
    slug: "iphone-15-pro-max-256gb",
    name: "iPhone 15 Pro Max 256GB",
    category: "iphone",
    condition: "new",
    price: 1850000,
    oldPrice: 1950000,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=800&auto=format&fit=crop",
    specs: ["256GB Storage", "Titanium Blue", "A17 Pro Chip", "1 Year Warranty"],
    description:
      "The iPhone 15 Pro Max in Titanium Blue. Sealed in box, factory unlocked, with full 1-year Apple warranty coverage.",
    stock: 6,
    featured: true
  },
  {
    id: "p002",
    slug: "iphone-14-pro-128gb-uk-used",
    name: "iPhone 14 Pro 128GB",
    category: "iphone",
    condition: "uk-used",
    price: 980000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1663499482523-1c0c1bae4ce1?q=80&w=800&auto=format&fit=crop",
    specs: ["128GB Storage", "Deep Purple", "Battery Health 92%+", "6 Months Warranty"],
    description:
      "UK-used iPhone 14 Pro, thoroughly tested and graded premium condition. Clean IMEI, no repairs, battery health verified above 92%.",
    stock: 4,
    featured: true
  },
  {
    id: "p003",
    slug: "iphone-13-128gb-uk-used",
    name: "iPhone 13 128GB",
    category: "iphone",
    condition: "uk-used",
    price: 620000,
    oldPrice: 680000,
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?q=80&w=800&auto=format&fit=crop",
    specs: ["128GB Storage", "Midnight", "Battery Health 90%+", "3 Months Warranty"],
    description:
      "Reliable everyday flagship. UK-used, premium grade with minimal signs of use and verified battery health.",
    stock: 9,
    featured: false
  },
  {
    id: "p004",
    slug: "samsung-galaxy-s24-ultra",
    name: "Samsung Galaxy S24 Ultra 512GB",
    category: "samsung",
    condition: "new",
    price: 1650000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1706795936343-8ff9057b0270?q=80&w=800&auto=format&fit=crop",
    specs: ["512GB Storage", "Titanium Black", "S-Pen Included", "1 Year Warranty"],
    description:
      "Galaxy S24 Ultra, brand new and sealed. Titanium build, 200MP camera system, S-Pen in the box.",
    stock: 5,
    featured: true
  },
  {
    id: "p005",
    slug: "samsung-galaxy-z-flip5-uk-used",
    name: "Samsung Galaxy Z Flip5 256GB",
    category: "samsung",
    condition: "uk-used",
    price: 720000,
    oldPrice: 790000,
    image: "https://images.unsplash.com/photo-1706795942371-0d5f9a9d0c93?q=80&w=800&auto=format&fit=crop",
    specs: ["256GB Storage", "Mint", "Foldable Display", "3 Months Warranty"],
    description: "UK-used Z Flip5 in premium condition, hinge tested, display crease minimal.",
    stock: 3,
    featured: false
  },
  {
    id: "p006",
    slug: "samsung-galaxy-a55",
    name: "Samsung Galaxy A55 128GB",
    category: "samsung",
    condition: "new",
    price: 420000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=800&auto=format&fit=crop",
    specs: ["128GB Storage", "Awesome Navy", "5G", "1 Year Warranty"],
    description: "Brand new Galaxy A55, sealed box, great mid-range option with 5G support.",
    stock: 12,
    featured: false
  },
  {
    id: "p007",
    slug: "macbook-pro-14-m3",
    name: "MacBook Pro 14\" M3 512GB",
    category: "laptop",
    condition: "new",
    price: 2450000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop",
    specs: ["M3 Chip", "16GB RAM", "512GB SSD", "1 Year Warranty"],
    description: "Sealed MacBook Pro 14-inch with M3 chip. Space Black, factory unlocked configuration.",
    stock: 4,
    featured: true
  },
  {
    id: "p008",
    slug: "macbook-air-m1-uk-used",
    name: "MacBook Air M1 256GB",
    category: "laptop",
    condition: "uk-used",
    price: 950000,
    oldPrice: 1050000,
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=800&auto=format&fit=crop",
    specs: ["M1 Chip", "8GB RAM", "256GB SSD", "Battery Cycle < 300"],
    description: "UK-used MacBook Air M1, excellent battery health, light scuffs on chassis, screen flawless.",
    stock: 6,
    featured: true
  },
  {
    id: "p009",
    slug: "dell-xps-13-uk-used",
    name: "Dell XPS 13 i7 16GB/512GB",
    category: "laptop",
    condition: "uk-used",
    price: 780000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=800&auto=format&fit=crop",
    specs: ["Intel i7", "16GB RAM", "512GB SSD", "3 Months Warranty"],
    description: "UK-used Dell XPS 13, InfinityEdge display, tested keyboard and battery.",
    stock: 3,
    featured: false
  },
  {
    id: "p010",
    slug: "hp-spectre-x360",
    name: "HP Spectre x360 i7 16GB/1TB",
    category: "laptop",
    condition: "new",
    price: 1450000,
    oldPrice: 1550000,
    image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=800&auto=format&fit=crop",
    specs: ["Intel i7", "16GB RAM", "1TB SSD", "Convertible 2-in-1"],
    description: "Brand new HP Spectre x360, convertible touchscreen, sealed box with full warranty.",
    stock: 5,
    featured: false
  },
  {
    id: "p011",
    slug: "airpods-pro-2",
    name: "Apple AirPods Pro (2nd Gen)",
    category: "accessories",
    condition: "new",
    price: 210000,
    oldPrice: 230000,
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=800&auto=format&fit=crop",
    specs: ["USB-C Case", "Active Noise Cancellation", "1 Year Warranty"],
    description: "Brand new AirPods Pro 2nd generation with USB-C charging case, sealed.",
    stock: 20,
    featured: true
  },
  {
    id: "p012",
    slug: "anker-powerbank-20000",
    name: "Anker 20,000mAh Power Bank",
    category: "accessories",
    condition: "new",
    price: 45000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?q=80&w=800&auto=format&fit=crop",
    specs: ["20,000mAh", "Fast Charging PD 20W", "Dual USB-C"],
    description: "Genuine Anker power bank, fast charging, ideal for travel and daily use.",
    stock: 30,
    featured: false
  },
  {
    id: "p013",
    slug: "fast-charger-type-c-20w",
    name: "20W Type-C Fast Charger",
    category: "accessories",
    condition: "new",
    price: 15000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop",
    specs: ["20W PD Output", "Compact Design", "Compatible with iPhone & Android"],
    description: "Original-spec 20W fast charger, compatible with most modern smartphones.",
    stock: 40,
    featured: false
  },
  {
    id: "p014",
    slug: "sony-ps5-slim",
    name: "Sony PlayStation 5 Slim 1TB",
    category: "games",
    condition: "new",
    price: 980000,
    oldPrice: 1050000,
    image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?q=80&w=800&auto=format&fit=crop",
    specs: ["1TB SSD", "Includes 1 DualSense Controller", "1 Year Warranty"],
    description: "Brand new PS5 Slim console, sealed box, comes with one DualSense controller.",
    stock: 7,
    featured: true
  },
  {
    id: "p015",
    slug: "xbox-series-x",
    name: "Xbox Series X 1TB",
    category: "games",
    condition: "new",
    price: 890000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?q=80&w=800&auto=format&fit=crop",
    specs: ["1TB SSD", "4K Gaming", "Includes 1 Controller"],
    description: "Sealed Xbox Series X console with one wireless controller included.",
    stock: 5,
    featured: false
  },
  {
    id: "p016",
    slug: "dualsense-controller",
    name: "PS5 DualSense Controller",
    category: "games",
    condition: "new",
    price: 85000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?q=80&w=800&auto=format&fit=crop",
    specs: ["Wireless", "Haptic Feedback", "Multiple Colours Available"],
    description: "Genuine Sony DualSense wireless controller for PS5, brand new sealed.",
    stock: 15,
    featured: false
  },
  {
    id: "p017",
    slug: "jbl-flip-6",
    name: "JBL Flip 6 Bluetooth Speaker",
    category: "audio",
    condition: "new",
    price: 95000,
    oldPrice: 110000,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=800&auto=format&fit=crop",
    specs: ["IP67 Waterproof", "12 Hours Playtime", "Bluetooth 5.1"],
    description: "Genuine JBL Flip 6 portable speaker, powerful sound, waterproof design.",
    stock: 18,
    featured: false
  },
  {
    id: "p018",
    slug: "sony-wh1000xm5",
    name: "Sony WH-1000XM5 Headphones",
    category: "audio",
    condition: "uk-used",
    price: 320000,
    oldPrice: 360000,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop",
    specs: ["Active Noise Cancellation", "30 Hours Battery", "UK Used – Like New"],
    description: "UK-used Sony XM5 headphones in near-flawless condition, industry-leading ANC.",
    stock: 4,
    featured: true
  },
  {
    id: "p019",
    slug: "ipad-air-5th-gen",
    name: "iPad Air (5th Gen) 64GB",
    category: "tablets",
    condition: "new",
    price: 680000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop",
    specs: ["M1 Chip", "64GB Storage", "Wi-Fi", "1 Year Warranty"],
    description: "Brand new iPad Air 5th generation with M1 chip, sealed box.",
    stock: 8,
    featured: false
  },
  {
    id: "p020",
    slug: "ipad-9th-gen-uk-used",
    name: "iPad 9th Gen 64GB",
    category: "tablets",
    condition: "uk-used",
    price: 320000,
    oldPrice: 360000,
    image: "https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?q=80&w=800&auto=format&fit=crop",
    specs: ["64GB Storage", "Wi-Fi", "UK Used – Premium Grade"],
    description: "UK-used iPad 9th generation, screen and body in excellent condition.",
    stock: 6,
    featured: false
  },
  {
    id: "p021",
    slug: "apple-watch-series-9",
    name: "Apple Watch Series 9 45mm",
    category: "watches",
    condition: "new",
    price: 590000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1695048065678-1616ea23e6f6?q=80&w=800&auto=format&fit=crop",
    specs: ["45mm GPS", "Midnight Aluminium", "1 Year Warranty"],
    description: "Brand new Apple Watch Series 9, sealed box with full Apple warranty.",
    stock: 9,
    featured: true
  },
  {
    id: "p022",
    slug: "samsung-galaxy-watch6",
    name: "Samsung Galaxy Watch6 44mm",
    category: "watches",
    condition: "new",
    price: 340000,
    oldPrice: 380000,
    image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?q=80&w=800&auto=format&fit=crop",
    specs: ["44mm", "Bluetooth", "Health Tracking Suite"],
    description: "Brand new Galaxy Watch6, sealed with full manufacturer warranty.",
    stock: 10,
    featured: false
  }
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

export function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}
