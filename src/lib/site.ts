/**
 * Fakta bisnis Chetree — sumber tunggal (PLAN §1).
 * Semua komponen mengimpor dari sini; jangan duplikasi nilai di tempat lain.
 */

export const BRAND = {
  name: 'Chetree',
  tagline: 'Integrated Smart Solution',
  legalName: 'CV Cipta Reka Otomasi',
} as const;

export const SITE = {
  title: BRAND.name,
  description:
    'Chetree dari CV Cipta Reka Otomasi menyediakan data logger, AWLR IoT telemetri, gateway, dan dashboard online untuk monitoring indoor dan outdoor, plus instalasi dan maintenance.',
  descriptionShort: BRAND.tagline,
  url: 'https://chetree.com',
  author: BRAND.legalName,
} as const;

export const CONTACT = {
  email: 'info@chetree.com',
  whatsappNumber: '+62 812-2233-2260',
  /** Nomor internasional tanpa tanda, untuk link wa.me. */
  whatsappDigits: '6281222332260',
  address: {
    street: 'Jl. Lettu Sugiarno Km. 8',
    locality: 'Muntilan',
    region: 'Magelang',
    regionFull: 'Jawa Tengah',
    country: 'ID',
    formatted: 'Jl. Lettu Sugiarno Km. 8, Muntilan, Magelang',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Lettu+Sugiarno+Km.+8%2C+Muntilan%2C+Magelang',
} as const;

export const PRODUCTS = [
  'Data Logger',
  'AWLR IoT Telemetry',
  'Gateway',
  'Device Management & Online Dashboard',
] as const;

/** Stable product page slugs, keyed by the display name used in content. */
export const PRODUCT_SLUGS: Record<string, string> = {
  'Data Logger': 'data-logger',
  'AWLR IoT Telemetry': 'awlr-iot-telemetry',
  Gateway: 'gateway',
  'Device Management & Online Dashboard': 'device-management-online-dashboard',
};

/**
 * OG image sengaja disimpan di `public/` agar URL-nya stabil
 * (`/social-chetree.png`) dan bisa dipakai juga oleh JSON-LD.
 */
export const OG_IMAGE_PATH = '/social-chetree.png';
export const OG_IMAGE_URL = `${SITE.url}${OG_IMAGE_PATH}`;

/** Official social profiles (used in the footer and JSON-LD `sameAs`). */
export const SOCIAL = {
  instagram: 'https://www.instagram.com/chetree.cro/',
} as const;

export const LOCALES = ['id', 'en'] as const;
