export type BoardCategory = 'standard' | 'specialty' | 'converted';

export interface BoardGrade {
  id: string;
  name: string;
  shortName: string;
  category: BoardCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  thicknessRange: string;
  gsmRange: string;
  moistureSpec: string;
  surfaceFinish: string;
  standardSizes: string;
  customSizes: string;
  defaultThicknessMm: number;
  image: string;
  imageAlt: string;
  applicationImage: string;
  applicationImageAlt: string;
  applications: string[];
  highlights: string[];
  /** Visual colors & material properties for 3D procedural rendering */
  layers: {
    topColor: string;
    topRoughness: number;
    topLabel: string;
    coreColor: string;
    coreRoughness: number;
    coreLabel: string;
    bottomColor: string;
    bottomRoughness: number;
    bottomLabel: string;
    hasPeBarrier?: boolean;
    isCoaster?: boolean;
  };
}

export const BOARD_GRADES: BoardGrade[] = [
  {
    id: 'grey-grey',
    name: 'Accurate Grey / Grey Board',
    shortName: 'Grey / Grey',
    category: 'standard',
    categoryLabel: 'Standard Rigid Board',
    tagline: 'High-density 100% recycled multilayer greyboard',
    description:
      'Engineered for maximum structural rigidity with minimum weight. Smooth calendered surfaces on both faces ensure crisp adhesive bonding for bookbinding and wrapped rigid boxes.',
    thicknessRange: '1.0 mm – 3.5 mm',
    gsmRange: '650 – 2,200 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Double-side machine calendered smooth grey',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.0,
    image: '/src/assets/images/hero_rigid_board_stack_1797426876671.jpg',
    imageAlt: 'Accurate Grey / Grey multilayer recycled rigid board sheets stacked cleanly',
    applicationImage: '/src/assets/images/stationery_coasters_boards_1797426876855.jpg',
    applicationImageAlt: 'Hardcover books, photo albums, and puzzle boards crafted from grey rigid board',
    applications: ['Hardcover Book Binding', 'Mobile Phone Boxes', 'Photo Albums', 'File Covers'],
    highlights: [
      'Zero-warp lay-flat stability engineered for high-speed grooving and wrapping lines',
      'Clean burr-free rotary die-cutting and V-grooving performance',
      '100% recycled post-consumer fiber core with FSC certification',
    ],
    layers: {
      topColor: '#8B8D89',
      topRoughness: 0.78,
      topLabel: 'Calendered Recycled Grey Liner',
      coreColor: '#6D6F6B',
      coreRoughness: 0.9,
      coreLabel: '3-Ply High-Density Chip Core',
      bottomColor: '#8B8D89',
      bottomRoughness: 0.78,
      bottomLabel: 'Calendered Recycled Grey Liner',
    },
  },
  {
    id: 'white-grey',
    name: 'Accurate White / Grey Board',
    shortName: 'White / Grey',
    category: 'standard',
    categoryLabel: 'Lined Rigid Board',
    tagline: 'Bright coated white top face laminated to grey core',
    description:
      'Pairs a crisp, smooth white printable top surface with an ultra-rigid recycled greyboard core—ideal for interior box linings, display mounts, and clean graphic lamination.',
    thicknessRange: '1.0 mm – 3.5 mm',
    gsmRange: '700 – 2,250 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Bright coated white top · Calendered grey back',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.0,
    image: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
    imageAlt: 'Accurate White / Grey coated kappa rigid board sheets showing multi-ply edges',
    applicationImage: '/src/assets/images/luxury_packaging_boxes_1797426876583.jpg',
    applicationImageAlt: 'Luxury rigid boxes and mobile packaging built with White / Grey kappa board',
    applications: ['Luxury Gift Boxes', 'Cosmetic Cartons', 'Jigsaw Puzzles', 'Stationery Mounts'],
    highlights: [
      'Eliminates extra inner-liner pasting on open-lid cosmetic and electronics boxes',
      'High brightness white top sheet supports direct offset or foil finishing',
      'Precision ±0.05 mm thickness tolerance across every pallet',
    ],
    layers: {
      topColor: '#F3F2EE',
      topRoughness: 0.45,
      topLabel: 'Smooth White Duplex Top Liner',
      coreColor: '#70726D',
      coreRoughness: 0.88,
      coreLabel: 'Multi-Ply Recycled Grey Core',
      bottomColor: '#8A8C88',
      bottomRoughness: 0.78,
      bottomLabel: 'Recycled Grey Backing Liner',
    },
  },
  {
    id: 'pe-food-grey',
    name: 'Accurate PE (Food Grade) / Grey',
    shortName: 'PE Food Grade',
    category: 'specialty',
    categoryLabel: 'Food-Contact Barrier Board',
    tagline: 'Grease-resistant food-grade PE lined rigid board',
    description:
      'Virgin food-grade polyethylene barrier laminated cleanly onto a high-strength recycled grey core, protecting confections and baked goods from moisture and oil migration.',
    thicknessRange: '1.0 mm – 3.0 mm',
    gsmRange: '680 – 1,950 GSM (±3%)',
    moistureSpec: '7.0% – 8.5% Barrier Sealed',
    surfaceFinish: 'Virgin food-grade PE film top · Smooth grey back',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 1.8,
    image: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
    imageAlt: 'Accurate PE Food-Grade lined rigid paperboard confectionery and chocolate boxes',
    applicationImage: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
    applicationImageAlt: 'Food-safe laminated barrier rigid board sheets ready for sweet box conversion',
    applications: ['Sweet & Mithai Boxes', 'Chocolate Packaging', 'Artisan Bakery Cartons', 'Dry Fruit Hampers'],
    highlights: [
      'Direct food-contact safe PE barrier prevents ghee, oil, and syrup staining',
      'Odor-neutral lamination preserves aroma of sweets and gourmet chocolates',
      'Heavy rigid base supports multi-tier festive gift hampers without sagging',
    ],
    layers: {
      topColor: '#F7F8F6',
      topRoughness: 0.24,
      topLabel: 'Virgin Food-Grade PE Barrier Film',
      coreColor: '#747670',
      coreRoughness: 0.88,
      coreLabel: 'Multi-Ply Recycled Structural Core',
      bottomColor: '#8B8D89',
      bottomRoughness: 0.78,
      bottomLabel: 'Recycled Grey Backing Liner',
      hasPeBarrier: true,
    },
  },
  {
    id: 'black-grey',
    name: 'Accurate Black / Grey Board',
    shortName: 'Black / Grey',
    category: 'specialty',
    categoryLabel: 'Lined Rigid Board',
    tagline: 'Deep matte carbon-black liner on grey structural core',
    description:
      'Combines an intense, non-fading matte black face with economical greyboard structural strength for luxury watch boxes, jewelry inserts, and boutique retail packaging.',
    thicknessRange: '1.2 mm – 3.5 mm',
    gsmRange: '780 – 2,250 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Matte dyed carbon-black face · Grey back',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.2,
    image: '/src/assets/images/black_kraft_rigid_boards_1797675859610.jpg',
    imageAlt: 'Accurate Black / Grey matte carbon-black rigid boards stacked neatly',
    applicationImage: '/src/assets/images/luxury_packaging_boxes_1797426876583.jpg',
    applicationImageAlt: 'Luxury watch and smartphone presentation boxes built from Black / Grey rigid board',
    applications: ['Watch Presentation Cases', 'Jewelry Rigid Boxes', 'Liquor Packaging', 'Premium Electronics'],
    highlights: [
      'Rich matte black interior finish reduces box conversion steps and waste',
      'Clean V-groove fold edges with crisp contrast for gold/silver foil stamping',
      'High edge-crush resistance for protective shipping and retail display',
    ],
    layers: {
      topColor: '#1E2022',
      topRoughness: 0.65,
      topLabel: 'Deep Matte Dyed Black Face Liner',
      coreColor: '#6F716C',
      coreRoughness: 0.88,
      coreLabel: 'Multi-Ply Recycled Grey Core',
      bottomColor: '#898B87',
      bottomRoughness: 0.78,
      bottomLabel: 'Recycled Grey Backing Liner',
    },
  },
  {
    id: 'both-black',
    name: 'Both Side Black Board',
    shortName: 'Both Side Black',
    category: 'specialty',
    categoryLabel: 'Premium Double-Faced',
    tagline: 'Double-faced deep black rigid kappa board',
    description:
      'Finished on both sides in rich matte black so interior cavities and exterior box walls share an uninterrupted luxury tone without needing full interior wrapping.',
    thicknessRange: '1.2 mm – 3.5 mm',
    gsmRange: '800 – 2,300 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Double-side matte carbon-black dyed finish',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.5,
    image: '/src/assets/images/luxury_packaging_boxes_1797426876583.jpg',
    imageAlt: 'Both Side Black luxury kappa rigid board boxes and electronics packaging',
    applicationImage: '/src/assets/images/black_kraft_rigid_boards_1797675859610.jpg',
    applicationImageAlt: 'Precision-cut matte black rigid board stack showing uniform edge tone',
    applications: ['Luxury Apparel Boxes', 'Flagship Smartphone Boxes', 'Archival Portfolios', 'Display Dividers'],
    highlights: [
      'Deep-dyed core minimizes light edge show-through on die-cut box dividers',
      'Scratch-resistant smooth surface tailored for luxury tech and horology',
      'Consistent color uniformity across high-volume monthly production runs',
    ],
    layers: {
      topColor: '#1B1D1F',
      topRoughness: 0.62,
      topLabel: 'Matte Carbon-Black Top Liner',
      coreColor: '#2B2D2F',
      coreRoughness: 0.86,
      coreLabel: 'Dyed High-Density Dark Core',
      bottomColor: '#1B1D1F',
      bottomRoughness: 0.62,
      bottomLabel: 'Matte Carbon-Black Bottom Liner',
    },
  },
  {
    id: 'both-duplex',
    name: 'Both Side Duplex Board',
    shortName: 'Both Side Duplex',
    category: 'standard',
    categoryLabel: 'Double-Faced White',
    tagline: 'Bright printable white finish on both outer faces',
    description:
      'Dual-sided bright white coated surfaces laminated onto a rigid multilayer core for double-sided printing, board game tiles, and high-visibility retail displays.',
    thicknessRange: '1.0 mm – 3.5 mm',
    gsmRange: '720 – 2,300 GSM (±3%)',
    moistureSpec: '7.5% – 8.8% Controlled',
    surfaceFinish: 'Double-side coated bright white duplex',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.0,
    image: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
    imageAlt: 'Both Side Duplex white laminated multilayer rigid boards fanned out',
    applicationImage: '/src/assets/images/stationery_coasters_boards_1797426876855.jpg',
    applicationImageAlt: 'Board game pieces, puzzles, and printed stationery made from duplex rigid board',
    applications: ['Board Games & Puzzles', 'Double-Sided Signage', 'Wedding Invitations', 'Pharma & Retail Boxes'],
    highlights: [
      'Balanced dual-side liner tension keeps large game boards completely flat',
      'Smooth coated faces ready for litho-lamination or direct screen printing',
      'Tight ±0.05 mm caliper control for interlocking puzzle die-cuts',
    ],
    layers: {
      topColor: '#F5F4F0',
      topRoughness: 0.42,
      topLabel: 'Bright Coated White Duplex Face',
      coreColor: '#757772',
      coreRoughness: 0.88,
      coreLabel: 'Multi-Ply Recycled Core',
      bottomColor: '#F5F4F0',
      bottomRoughness: 0.42,
      bottomLabel: 'Bright Coated White Duplex Back',
    },
  },
  {
    id: 'both-kraft',
    name: 'Both Side Kraft Board',
    shortName: 'Both Side Kraft',
    category: 'standard',
    categoryLabel: 'Natural Kraft Rigid',
    tagline: 'Organic unbleached kraft fiber finish on both sides',
    description:
      'Warm, tactile natural kraft paper laminated onto both faces for organic aesthetics, elevated burst resistance, and 100% plastic-free eco-luxury packaging.',
    thicknessRange: '1.0 mm – 3.5 mm',
    gsmRange: '680 – 2,200 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Double-side natural unbleached kraft',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.2,
    image: '/src/assets/images/black_kraft_rigid_boards_1797675859610.jpg',
    imageAlt: 'Both Side Kraft natural unbleached rigid paperboard stack',
    applicationImage: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
    applicationImageAlt: 'Eco-luxury natural kraft gift hampers and artisan confectionery boxes',
    applications: ['Eco-Luxury Hampers', 'Artisan Stationery', 'Apparel Hangtags', 'Sustainable E-Commerce'],
    highlights: [
      'Superior tensile and burst strength from long-fiber kraft facing plies',
      '100% plastic-free, biodegradable surface prized by sustainable D2C brands',
      'Warm natural tone pairs effortlessly with white or black ink screen printing',
    ],
    layers: {
      topColor: '#B38B59',
      topRoughness: 0.8,
      topLabel: 'Unbleached Virgin/Recycled Kraft Face',
      coreColor: '#8B6D47',
      coreRoughness: 0.9,
      coreLabel: 'High-Burst Kraft-Chip Core',
      bottomColor: '#B38B59',
      bottomRoughness: 0.8,
      bottomLabel: 'Unbleached Kraft Backing Liner',
    },
  },
  {
    id: 'rigid-coasters',
    name: 'Rigid Board Coasters',
    shortName: 'Coasters',
    category: 'converted',
    categoryLabel: 'Precision Die-Cut',
    tagline: 'High-absorbency die-cut beverage & hospitality coasters',
    description:
      'Custom die-cut round and rounded-square heavy-caliper coasters engineered from high-density multilayer board with crisp beveled edges and superior flatness.',
    thicknessRange: '1.5 mm – 3.0 mm',
    gsmRange: '950 – 1,900 GSM (±3%)',
    moistureSpec: '7.0% – 8.5% High-Absorbency',
    surfaceFinish: 'Printable smooth matte or custom dyed finish',
    standardSizes: '90 mm · 95 mm · 100 mm Round / Square',
    customSizes: 'Custom die-cut profiles & corporate embossing',
    defaultThicknessMm: 2.0,
    image: '/src/assets/images/rigid_coasters_hospitality_1797675860057.jpg',
    imageAlt: 'Die-cut round and rounded-square matte black and kraft rigid board coasters',
    applicationImage: '/src/assets/images/stationery_coasters_boards_1797426876855.jpg',
    applicationImageAlt: 'Hospitality rigid board coasters arranged beside archival books and stationery',
    applications: ['Hospitality & Breweries', 'Corporate Merchandise', 'Café Tableware', 'Custom Print Promos'],
    highlights: [
      'Absorbent multilayer pulp core traps condensation without edge delamination',
      'Clean precision-stamped corners and beveled edges ready for branding',
      'Shrink-wrapped hygiene bundles available in bulk hospitality packs',
    ],
    layers: {
      topColor: '#232629',
      topRoughness: 0.72,
      topLabel: 'Printable Smooth Top Coaster Ply',
      coreColor: '#83817A',
      coreRoughness: 0.92,
      coreLabel: 'High-Density Absorbent Core',
      bottomColor: '#232629',
      bottomRoughness: 0.72,
      bottomLabel: 'Flat-Lay Backing Ply',
      isCoaster: true,
    },
  },
];

export const ENGINEERING_SPECS = [
  { label: 'Thickness Range', value: '1.0 mm – 3.5 mm', detail: 'Precision multi-ply lamination' },
  { label: 'Monthly Capacity', value: '1,500 – 2,000 MT', detail: 'Consistent high-volume supply' },
  { label: 'Custom Sheet Range', value: '550 × 430 mm to 1600 × 1400 mm', detail: 'Cut-to-size rotary sheeting' },
  { label: 'Standard Sheet Sizes', value: '31" × 41" and 25" × 36"', detail: 'Ready inventory formats' },
  { label: 'Thickness Tolerance', value: '± 0.05 mm', detail: 'Calendered flatness control' },
  { label: 'GSM Tolerance', value: '± 3.0%', detail: 'Uniform basis weight across sheets' },
  { label: 'Packaging Standard', value: 'Shrink-Wrap Palletized', detail: 'Moisture-guarded transit bundles' },
  { label: 'Sustainability Standard', value: 'FSC Certified · 100% Recyclable', detail: 'Zero-pollution closed-loop process' },
];

export const INDUSTRIES = [
  {
    title: 'Luxury & Mobile Packaging',
    subtitle: 'Smartphone boxes, watch cases, cosmetics & rigid gift hampers',
    image: '/src/assets/images/luxury_packaging_boxes_1797426876583.jpg',
    alt: 'Bespoke luxury rigid gift boxes, mobile phone packaging, and watch cases made with kappa board',
  },
  {
    title: 'Confectionery & Food Grade',
    subtitle: 'PE-lined sweet boxes, artisan chocolate cartons & bakery rigid packs',
    image: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
    alt: 'PE food-grade lined paperboard confectionery boxes and artisan bakery cartons',
  },
  {
    title: 'Publishing, Games & Coasters',
    subtitle: 'Hardcover bookbinding, photo albums, puzzles, stationery & coasters',
    image: '/src/assets/images/stationery_coasters_boards_1797426876855.jpg',
    alt: 'Hardcover bound books, archival photo albums, jigsaw puzzles, and matte black rigid coasters',
  },
];

export const PLANT_GALLERY = [
  {
    title: 'Automated Multi-Ply Lamination Line',
    caption: 'High-speed calender rollers bond recycled plies to uniform thickness.',
    image: '/src/assets/images/manufacturing_plant_facility_1797426874296.jpg',
    alt: 'Automated multi-ply paperboard lamination and rotary sheeting line in Greater Noida',
  },
  {
    title: 'Micrometer & Moisture Quality Lab',
    caption: 'Every production lot is verified to ±0.05 mm thickness and ±3% GSM tolerances.',
    image: '/src/assets/images/quality_testing_lab_1797675860266.jpg',
    alt: 'Quality testing technician checking rigid greyboard caliper with digital micrometer',
  },
  {
    title: 'Shrink-Wrapped Palletized Dispatch',
    caption: 'Moisture-guarded bundles stacked cleanly for pan-India and export transit.',
    image: '/src/assets/images/palletized_shrink_dispatch_1797675861953.jpg',
    alt: 'Shrink-wrapped pallets of rigid boards ready for dispatch in Greater Noida warehouse',
  },
];

export const BUYER_FAQS = [
  {
    q: 'What thickness and GSM range does Accurate Multilayer manufacture?',
    a: 'We manufacture multilayer rigid boards from 1.0 mm up to 3.5 mm caliper (650 to 2,300 GSM) with a precision thickness tolerance of ±0.05 mm and GSM tolerance of ±3%.',
  },
  {
    q: 'Can we order custom sheet sizes beyond 31" × 41" and 25" × 36"?',
    a: 'Yes. In addition to ready 31" × 41" and 25" × 36" standard sheets, our rotary sheeters convert custom sizes anywhere from 550 × 430 mm up to 1600 × 1400 mm.',
  },
  {
    q: 'Are your rigid boards FSC certified and food-contact safe?',
    a: 'Yes. Our rigid boards are 100% recyclable and FSC certified. For sweets, mithai, chocolates, and bakery items, our Accurate PE (Food Grade) / Grey grade provides a virgin food-contact grease barrier.',
  },
  {
    q: 'What is your monthly production capacity and dispatch packaging?',
    a: 'Our Greater Noida plant produces 1,500 to 2,000 metric tonnes per month, supplied in moisture-protected shrink-wrapped palletized bundles.',
  },
];

export const COMPANY_INFO = {
  legalName: 'Accurate Multilayer Papers LLP',
  shortBrand: 'ACCURATE MULTILAYER',
  established: '2015',
  plantHeadline: "North India's First Specialized Rigid Board Manufacturing Plant",
  vision:
    'Our vision is to be a globally admired business, dynamically delivering secure and superior returns for all stakeholders. How we do this, goes beyond dynamic business performance. We strongly believe in our responsibility to our people, our environment and the countries in which we operate.',
  mission:
    'Our mission is to provide high quality materials and solutions, while utilizing the best in sustainable technologies, that inspire creators to develop captivating and durable products for a better life experience.',
  plantAddress: {
    title: 'Manufacturing Plant & Head Office',
    lines: [
      'Plot No. 47, Ecotech Extension-1',
      'Greater Noida - 201308, Uttar Pradesh, India',
    ],
  },
  registeredAddress: {
    title: 'Registered Office',
    lines: [
      'A-12, Mohan Cooperative Industrial Estate',
      'Mathura Road, New Delhi - 110044, India',
    ],
  },
  phones: ['+91-8010966939', '+91-8047309092'],
  emails: ['info@accuratemultilayer.com', 'sales@accuratemultilayer.com'],
};
