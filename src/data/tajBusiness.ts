export type FurnitureCategory =
  | 'All'
  | 'Living Room'
  | 'Bedroom'
  | 'Dining & Kitchen'
  | 'Custom Woodwork';

export interface FurnitureProduct {
  id: string;
  name: string;
  category: Exclude<FurnitureCategory, 'All'>;
  summary: string;
  craftsmanshipNote: string;
  materials: string;
  finishes: string[];
  image: string;
  imageAlt: string;
  imageFocusClass?: string;
}

export interface BusinessService {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  imageAlt: string;
  spanClass: string;
}

export const TAJ_BUSINESS = {
  name: 'Taj Furniture',
  shortLocation: 'Corlim, Old Goa',
  addressLine1: 'Ravalnath Nagar, Mangaddo',
  addressLine2: 'Corlim, Old Goa, Goa 403110',
  fullAddress: 'Ravalnath Nagar, Mangaddo, Corlim, Old Goa, Goa 403110',
  phoneDisplay: '+91 97644 23332',
  phoneHref: 'tel:+919764423332',
  whatsappDigits: '919764423332',
  hoursDisplay: '10:00 AM – 10:00 PM',
  hoursDays: 'Open Daily (Monday – Sunday)',
  ratingDisplay: '4.0 / 5 Customer Rating',
  mapsUrl: 'https://maps.app.goo.gl/UfLCo2AFVN8LnXMF7',
  coordinates: {
    lat: 15.5003058,
    lng: 73.9370099,
  },
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_taj_living_room_1796210246390.jpg';

export const TAJ_SERVICES: BusinessService[] = [
  {
    id: 'furniture-manufacturing',
    number: '01.',
    title: 'Furniture Manufacturing',
    description:
      'In-house fabrication of solid wood beds, sofas, dining tables, and storage pieces engineered for coastal humidity.',
    detail: 'Seasoned hardwood joinery · Precision assembly',
    image: '/src/assets/images/workshop_craftsmanship_gallery_1796210249957.jpg',
    imageAlt: 'Master woodworker hand-planing solid teak cabinetry in the Taj Furniture workshop',
  },
  {
    id: 'customized-woodwork',
    number: '02.',
    title: 'Customized Woodwork',
    description:
      'Made-to-measure wardrobes, wall paneling, and storage credenzas built to your exact room dimensions and finish preferences.',
    detail: 'Site measurement · Custom sizing & polish',
    image: '/src/assets/images/catalog_wardrobe_credenza_1796210248614.jpg',
    imageAlt: 'Custom fluted teak wood sliding wardrobe and low sideboard credenza',
  },
  {
    id: 'home-office-furniture',
    number: '03.',
    title: 'Home & Office Furniture',
    description:
      'Curated seating, living room centerpieces, bedroom suites, and durable workspace desks ready for residences and offices across Goa.',
    detail: 'Living, bedroom & workspace collections',
    image: '/src/assets/images/catalog_sofa_boucle_1796210248159.jpg',
    imageAlt: 'Curved oatmeal boucle and solid wood sofa in a sunlit showroom space',
  },
  {
    id: 'kitchen-cabinet-repairs',
    number: '04.',
    title: 'Kitchen Cabinet & Woodwork Repairs',
    description:
      'Dependable repair and restoration for kitchen cabinets, hinges, sliding tracks, drawers, and treasured solid wood furniture.',
    detail: 'Cabinet repairs · Hardware & surface care',
    image: '/src/assets/images/catalog_dining_walnut_1796210248333.jpg',
    imageAlt: 'Refinished solid walnut dining suite and fluted wood interior detailing',
  },
];

export const FURNITURE_CATEGORIES: FurnitureCategory[] = [
  'All',
  'Living Room',
  'Bedroom',
  'Dining & Kitchen',
  'Custom Woodwork',
];

export const TAJ_CATALOGUE: FurnitureProduct[] = [
  {
    id: 'mangaddo-curved-sofa',
    name: 'Curved Boucle & Teak Lounge Sofa',
    category: 'Living Room',
    summary:
      'Deep-seated three-seater sofa sculpted with a curved solid timber plinth and breathable woven upholstery.',
    craftsmanshipNote:
      'Kiln-dried solid hardwood frame paired with high-resilience cushioning for everyday living room comfort.',
    materials: 'Seasoned Hardwood Frame · Textured Oatmeal Fabric',
    finishes: ['Warm Teak & Oatmeal', 'Natural Oak & Linen', 'Walnut & Olive'],
    image: '/src/assets/images/catalog_sofa_boucle_1796210248159.jpg',
    imageAlt: 'Curved oatmeal boucle three-seater sofa with solid timber base and olive cushions',
  },
  {
    id: 'corlim-fluted-king-bed',
    name: 'Fluted Timber Platform Bed',
    category: 'Bedroom',
    summary:
      'Architectural king platform bed featuring a tall vertical-slat headboard and integrated floating bedside drawers.',
    craftsmanshipNote:
      'Precision mortise-and-tenon platform frame engineered for silent support and long-term structural stability.',
    materials: 'Solid Teak Wood · Matte Natural Oil Finish',
    finishes: ['Natural Teak', 'Warm Honey Polish', 'Deep Walnut'],
    image: '/src/assets/images/catalog_bed_teak_1796210247559.jpg',
    imageAlt: 'Solid teak platform bed with tall fluted slat headboard and floating nightstands',
  },
  {
    id: 'old-goa-dining-suite',
    name: 'Six-Seater Artisanal Dining Suite',
    category: 'Dining & Kitchen',
    summary:
      'Generous rectangular dining table with softly radiused corners and six ergonomically contoured timber armchairs.',
    craftsmanshipNote:
      'Sealed with moisture-resistant satin finish to handle daily family meals and warm tropical weather.',
    materials: 'Solid Walnut / Teak · Upholstered Linen Seats',
    finishes: ['Smoked Walnut', 'Golden Teak', 'Natural Matte Oak'],
    image: '/src/assets/images/catalog_dining_walnut_1796210248333.jpg',
    imageAlt: 'Six-seater solid wood dining table and sculpted armchairs in a sunlit dining space',
  },
  {
    id: 'travertine-pedestal-table',
    name: 'Round Oak Pedestal Coffee Table',
    category: 'Living Room',
    summary:
      'Low architectural center table supported by a sculpted cross-grain plinth base for calm, grounded living rooms.',
    craftsmanshipNote:
      'Hand-sanded beveled tabletop crafted to anchor curved sofas and modular lounge seating.',
    materials: 'Solid Timber Veneer & Core · Satin Seal',
    finishes: ['Natural Oak', 'Warm Teak', 'Espresso Stain'],
    image: '/src/assets/images/hero_taj_living_room_1796210246390.jpg',
    imageAlt: 'Round oak pedestal coffee table styled beside a curved oatmeal sofa',
    imageFocusClass: 'object-right-bottom',
  },
  {
    id: 'fluted-sliding-wardrobe',
    name: 'Floor-to-Ceiling Fluted Wardrobe',
    category: 'Custom Woodwork',
    summary:
      'Bespoke full-height sliding wardrobe system with fluted vertical timber slats and soft-close interior organizers.',
    craftsmanshipNote:
      'Custom measured on-site in Goa to maximize bedroom storage without sacrificing serene architectural lines.',
    materials: 'BWP Marine Ply Core · Fluted Teak Battens',
    finishes: ['Natural Teak Fluted', 'Warm Oak Fluted', 'Dark Walnut'],
    image: '/src/assets/images/catalog_wardrobe_credenza_1796210248614.jpg',
    imageAlt: 'Bespoke floor-to-ceiling fluted teak sliding wardrobe and matching sideboard',
  },
  {
    id: 'bespoke-kitchen-cabinetry',
    name: 'Custom Kitchen & Storage Cabinetry',
    category: 'Dining & Kitchen',
    summary:
      'Tailored solid-wood kitchen shutters, pantry units, and precision cabinet repair crafted for enduring utility.',
    craftsmanshipNote:
      'Built and serviced by our Corlim workshop using corrosion-resistant hardware suited for coastal kitchens.',
    materials: 'Moisture-Resistant Core · Soft-Close Hardware',
    finishes: ['Natural Timber Grain', 'Matte Sand Laminate', 'Custom Stain'],
    image: '/src/assets/images/workshop_craftsmanship_gallery_1796210249957.jpg',
    imageAlt: 'Handcrafted solid wood cabinet shutter being planed to precision in the workshop',
  },
];

export const TAJ_GALLERY: GalleryItem[] = [
  {
    id: 'gal-living-suite',
    title: 'Sunlit Living Room Ensemble',
    category: 'Living Room',
    caption: 'Curved boucle seating, oak pedestal center table, and fluted timber wall accents.',
    image: '/src/assets/images/hero_taj_living_room_1796210246390.jpg',
    imageAlt: 'Warm sunlit living room with curved sofa, round oak table, and fluted timber wall',
    spanClass: 'md:col-span-7 md:row-span-2',
  },
  {
    id: 'gal-sofa-profile',
    title: 'Sculpted Timber & Boucle Profile',
    category: 'Seating',
    caption: 'Wraparound solid wood base supporting plush, breathable lounge upholstery.',
    image: '/src/assets/images/catalog_sofa_boucle_1796210248159.jpg',
    imageAlt: 'Curved cream boucle sofa with exposed warm teak base',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'gal-bedroom-sanctuary',
    title: 'Fluted Teak Bedroom Suite',
    category: 'Bedroom',
    caption: 'Full-width vertical slat headboard paired with floating solid wood nightstands.',
    image: '/src/assets/images/catalog_bed_teak_1796210247559.jpg',
    imageAlt: 'Minimalist bedroom featuring solid teak platform bed and fluted headboard',
    spanClass: 'md:col-span-5',
  },
  {
    id: 'gal-dining-craft',
    title: 'Artisanal Dining Craft',
    category: 'Dining',
    caption: 'Six-seater solid wood dining table framed by vertical timber wall paneling.',
    image: '/src/assets/images/catalog_dining_walnut_1796210248333.jpg',
    imageAlt: 'Solid wood dining table and chairs in a sunlit room',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'gal-wardrobe-joinery',
    title: 'Custom Wardrobe & Credenza',
    category: 'Custom Woodwork',
    caption: 'Seamless fluted sliding wardrobe doors and brushed brass credenza hardware.',
    image: '/src/assets/images/catalog_wardrobe_credenza_1796210248614.jpg',
    imageAlt: 'Custom fluted wood wardrobe and credenza with brushed brass pulls',
    spanClass: 'md:col-span-4',
  },
  {
    id: 'gal-workshop-joinery',
    title: 'Corlim Workshop Joinery',
    category: 'Manufacturing',
    caption: 'Hand-planing and finishing cabinet doors at our Ravalnath Nagar workshop.',
    image: '/src/assets/images/workshop_craftsmanship_gallery_1796210249957.jpg',
    imageAlt: 'Craftsman planing a solid teak wood cabinet panel in the workshop',
    spanClass: 'md:col-span-4',
  },
];
