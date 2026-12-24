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
  applicationGallery: { title: string; image: string; alt: string }[];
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
    thicknessRange: '1.0 mm – 4.0 mm',
    gsmRange: '660 – 2,640 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Double-side machine calendered smooth grey',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.0,
    image: '/src/assets/images/hero_rigid_board_stack_1797426876671.jpg',
    imageAlt: 'Accurate Grey / Grey multilayer recycled rigid board sheets stacked cleanly',
    applicationImage: '/src/assets/images/app_hardcover_book_albums_1797846218779.jpg',
    applicationImageAlt: 'Hardcover cloth-bound books and archival photo albums crafted from grey rigid board',
    applications: ['Hardcover Book Binding', 'Mobile Phone Boxes', 'Photo Albums', 'File Covers'],
    applicationGallery: [
      { title: 'Hardcover Book Binding', image: '/src/assets/images/app_hardcover_book_albums_1797846218779.jpg', alt: 'Hardcover cloth-bound books and slipcases crafted from grey rigid board' },
      { title: 'Mobile Phone Boxes', image: '/src/assets/images/app_smartphone_electronics_box_1797846217774.jpg', alt: 'Minimalist flagship smartphone rigid paperboard packaging boxes' },
      { title: 'Photo Albums & Slipcases', image: '/src/assets/images/stationery_coasters_boards_1797426876855.jpg', alt: 'Archival linen photo albums and hardcover stationery made with greyboard' },
      { title: 'File Covers & Binders', image: '/src/assets/images/app_binders_office_stationery_1797846220090.jpg', alt: 'Hardcover lever-arch file binders and ring folders on warm stone shelf' },
    ],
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
    thicknessRange: '1.0 mm – 4.0 mm',
    gsmRange: '660 – 2,640 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Bright coated white top · Calendered grey back',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.0,
    image: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
    imageAlt: 'Accurate White / Grey coated kappa rigid board sheets showing multi-ply edges',
    applicationImage: '/src/assets/images/app_cosmetic_gift_hampers_1797846219490.jpg',
    applicationImageAlt: 'Magnetic-closure cosmetic and luxury gift hamper rigid boxes built with White / Grey kappa board',
    applications: ['Luxury Gift Boxes', 'Cosmetic Cartons', 'Jigsaw Puzzles', 'Stationery Mounts'],
    applicationGallery: [
      { title: 'Luxury Gift Boxes', image: '/src/assets/images/luxury_packaging_boxes_1797426876583.jpg', alt: 'Luxury lid-and-base rigid presentation boxes built from White / Grey board' },
      { title: 'Cosmetic & Skincare Boxes', image: '/src/assets/images/app_cosmetic_gift_hampers_1797846219490.jpg', alt: 'Pastel cream and forest green magnetic rigid cosmetic boxes' },
      { title: 'Jigsaw Puzzles', image: '/src/assets/images/app_board_games_puzzles_1797846219976.jpg', alt: 'Thick white-core interlocking jigsaw puzzle pieces and tabletop game box' },
      { title: 'Stationery Mounts', image: '/src/assets/images/app_binders_office_stationery_1797846220090.jpg', alt: 'Hardcover ring folders and laminated rigid office binders' },
    ],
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
    applicationImage: '/src/assets/images/app_sweet_dryfruit_hamper_1797846255855.jpg',
    applicationImageAlt: 'Grease-resistant PE food-grade lined sweet and dry-fruit hamper rigid box',
    applications: ['Sweet & Mithai Boxes', 'Chocolate Packaging', 'Artisan Bakery Cartons', 'Dry Fruit Hampers'],
    applicationGallery: [
      { title: 'Sweet & Mithai Boxes', image: '/src/assets/images/app_sweet_dryfruit_hamper_1797846255855.jpg', alt: 'Open rigid sweet and dry-fruit hamper box with inner divider tray' },
      { title: 'Chocolate Packaging', image: '/src/assets/images/food_grade_packaging_1797426876703.jpg', alt: 'PE food-grade lined artisan chocolate and confectionery boxes' },
      { title: 'Artisan Bakery Cartons', image: '/src/assets/images/food_grade_packaging_1797426876703.jpg', alt: 'Food-safe moisture-resistant bakery rigid cartons' },
      { title: 'Dry Fruit Hampers', image: '/src/assets/images/app_cosmetic_gift_hampers_1797846219490.jpg', alt: 'Rigid festive hamper boxes in cream and natural kraft finish' },
    ],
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
    thicknessRange: '1.0 mm – 4.0 mm',
    gsmRange: '660 – 2,640 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Matte dyed carbon-black face · Grey back',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.2,
    image: '/src/assets/images/black_kraft_rigid_boards_1797675859610.jpg',
    imageAlt: 'Accurate Black / Grey matte carbon-black rigid boards stacked neatly',
    applicationImage: '/src/assets/images/app_jewelry_watch_case_1797846217994.jpg',
    applicationImageAlt: 'Matte black watch presentation box and jewelry cases built from Black / Grey rigid board',
    applications: ['Watch Presentation Cases', 'Jewelry Rigid Boxes', 'Liquor Packaging', 'Premium Electronics'],
    applicationGallery: [
      { title: 'Watch Presentation Cases', image: '/src/assets/images/app_jewelry_watch_case_1797846217994.jpg', alt: 'Open matte black watch presentation rigid case showing beveled edges' },
      { title: 'Jewelry Rigid Boxes', image: '/src/assets/images/app_jewelry_watch_case_1797846217994.jpg', alt: 'Luxury black rigid jewelry boxes with velvet trays' },
      { title: 'Liquor & Spirits Packaging', image: '/src/assets/images/app_liquor_perfume_box_1797846254663.jpg', alt: 'Tall matte black rigid cylindrical and rectangular spirits boxes' },
      { title: 'Premium Electronics', image: '/src/assets/images/app_smartphone_electronics_box_1797846217774.jpg', alt: 'Charcoal matte rigid electronics presentation boxes' },
    ],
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
    thicknessRange: '1.0 mm – 4.0 mm',
    gsmRange: '660 – 2,640 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Double-side matte carbon-black dyed finish',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.5,
    image: '/src/assets/images/luxury_packaging_boxes_1797426876583.jpg',
    imageAlt: 'Both Side Black luxury kappa rigid board boxes and electronics packaging',
    applicationImage: '/src/assets/images/app_liquor_perfume_box_1797846254663.jpg',
    applicationImageAlt: 'Matte carbon-black liquor, perfume, and luxury electronics rigid packaging',
    applications: ['Luxury Apparel Boxes', 'Flagship Smartphone Boxes', 'Archival Portfolios', 'Display Dividers'],
    applicationGallery: [
      { title: 'Luxury Apparel & Spirits', image: '/src/assets/images/app_liquor_perfume_box_1797846254663.jpg', alt: 'Deep matte black cylindrical liquor tubes and rigid gift boxes' },
      { title: 'Flagship Smartphone Boxes', image: '/src/assets/images/app_smartphone_electronics_box_1797846217774.jpg', alt: 'Matte charcoal lid-and-base smartphone rigid box' },
      { title: 'Watch & Jewelry Cases', image: '/src/assets/images/app_jewelry_watch_case_1797846217994.jpg', alt: 'Double-faced black rigid watch and jewelry boxes' },
      { title: 'Archival Portfolios', image: '/src/assets/images/app_hardcover_book_albums_1797846218779.jpg', alt: 'Thick matte black hardcover archival slipcases and portfolios' },
    ],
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
    thicknessRange: '1.0 mm – 4.0 mm',
    gsmRange: '660 – 2,640 GSM (±3%)',
    moistureSpec: '7.5% – 8.8% Controlled',
    surfaceFinish: 'Double-side coated bright white duplex',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.0,
    image: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
    imageAlt: 'Both Side Duplex white laminated multilayer rigid boards fanned out',
    applicationImage: '/src/assets/images/app_board_games_puzzles_1797846219976.jpg',
    applicationImageAlt: 'Interlocking jigsaw puzzles and tabletop game box crafted from Both Side Duplex board',
    applications: ['Board Games & Puzzles', 'Double-Sided Signage', 'Wedding Invitations', 'Pharma & Retail Boxes'],
    applicationGallery: [
      { title: 'Board Games & Puzzles', image: '/src/assets/images/app_board_games_puzzles_1797846219976.jpg', alt: 'Custom tabletop game box and crisp white-core interlocking puzzle pieces' },
      { title: 'Double-Sided Signage', image: '/src/assets/images/app_invitation_apparel_tags_1797846255467.jpg', alt: 'Thick rigid white duplex retail signage and invitation presentation cards' },
      { title: 'Wedding Invitations', image: '/src/assets/images/app_invitation_apparel_tags_1797846255467.jpg', alt: 'Rigid wedding invitation presentation box on travertine stone' },
      { title: 'Cosmetic & Retail Boxes', image: '/src/assets/images/app_cosmetic_gift_hampers_1797846219490.jpg', alt: 'Rigid retail cosmetic packaging built from smooth white duplex board' },
    ],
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
    thicknessRange: '1.0 mm – 4.0 mm',
    gsmRange: '660 – 2,640 GSM (±3%)',
    moistureSpec: '7.5% – 9.0% Controlled',
    surfaceFinish: 'Double-side natural unbleached kraft',
    standardSizes: '31" × 41" · 25" × 36"',
    customSizes: '550 × 430 mm up to 1600 × 1400 mm',
    defaultThicknessMm: 2.2,
    image: '/src/assets/images/black_kraft_rigid_boards_1797675859610.jpg',
    imageAlt: 'Both Side Kraft natural unbleached rigid paperboard stack',
    applicationImage: '/src/assets/images/app_invitation_apparel_tags_1797846255467.jpg',
    applicationImageAlt: 'Natural unbleached kraft hangtags, wedding boxes, and eco-luxury rigid hampers',
    applications: ['Eco-Luxury Hampers', 'Artisan Stationery', 'Apparel Hangtags', 'Sustainable E-Commerce'],
    applicationGallery: [
      { title: 'Eco-Luxury Hampers', image: '/src/assets/images/app_cosmetic_gift_hampers_1797846219490.jpg', alt: 'Natural kraft and forest green magnetic rigid hamper boxes' },
      { title: 'Artisan Binders & Files', image: '/src/assets/images/app_binders_office_stationery_1797846220090.jpg', alt: 'Unbleached kraft hardcover lever-arch binders and desk organizers' },
      { title: 'Apparel Hangtags', image: '/src/assets/images/app_invitation_apparel_tags_1797846255467.jpg', alt: 'Die-cut natural kraft apparel hangtags with cotton twine' },
      { title: 'Dry Fruit & Kraft Boxes', image: '/src/assets/images/app_sweet_dryfruit_hamper_1797846255855.jpg', alt: 'Sustainable natural kraft rigid confectionery and gift boxes' },
    ],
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
    applicationImage: '/src/assets/images/rigid_coasters_hospitality_1797675860057.jpg',
    applicationImageAlt: 'Hospitality matte black and kraft die-cut rigid board beverage coasters',
    applications: ['Hospitality & Breweries', 'Corporate Merchandise', 'Café Tableware', 'Custom Print Promos'],
    applicationGallery: [
      { title: 'Hospitality & Breweries', image: '/src/assets/images/rigid_coasters_hospitality_1797675860057.jpg', alt: 'Die-cut round and square matte black beverage coasters' },
      { title: 'Corporate Merchandise', image: '/src/assets/images/app_liquor_perfume_box_1797846254663.jpg', alt: 'Matching kraft and matte black corporate beverage presentation packs' },
      { title: 'Café Tableware', image: '/src/assets/images/stationery_coasters_boards_1797426876855.jpg', alt: 'Rigid beverage coasters paired with hospitality print collateral' },
      { title: 'Custom Print Promos', image: '/src/assets/images/app_invitation_apparel_tags_1797846255467.jpg', alt: 'Die-cut custom printed promotional cards and thick rigid tags' },
    ],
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
  { label: 'Thickness Range', value: '1.0 mm – 4.0 mm', detail: '660 – 2,640 GSM · multi-ply lamination' },
  { label: 'Monthly Capacity', value: '1,500 – 2,000 MT', detail: 'Consistent high-volume supply' },
  { label: 'Custom Sheet Range', value: '550 × 430 mm to 1600 × 1400 mm', detail: 'Cut-to-size rotary sheeting' },
  { label: 'Standard Sheet Sizes', value: '31" × 41" and 25" × 36"', detail: 'Ready inventory formats' },
  { label: 'Thickness Tolerance', value: '± 0.05 mm', detail: 'Calendered flatness control' },
  { label: 'GSM Tolerance', value: '± 3.0%', detail: 'Uniform basis weight across sheets' },
  { label: 'Packaging Standard', value: 'Shrink-Wrap Palletized', detail: 'Moisture-guarded transit bundles' },
  { label: 'Sustainability Standard', value: 'FSC Certified · 100% Recyclable', detail: 'Zero-pollution closed-loop process' },
];

export const GSM_THICKNESS_STEPS = [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0] as const;

export interface OfficialGsmRow {
  sno: number;
  mm: number;
  greyGrey: number | null;
  greyWhite: number | null;
  greyPe: number | null;
  greyBlack: number | null;
  bundleSheets: string;
}

export const OFFICIAL_GSM_CHART: OfficialGsmRow[] = [
  { sno: 1, mm: 1.0, greyGrey: 660, greyWhite: 680, greyPe: 710, greyBlack: 680, bundleSheets: '80 Sheets' },
  { sno: 2, mm: 1.5, greyGrey: 990, greyWhite: 1020, greyPe: 1065, greyBlack: 1020, bundleSheets: '60 Sheets' },
  { sno: 3, mm: 2.0, greyGrey: 1320, greyWhite: 1360, greyPe: 1420, greyBlack: 1360, bundleSheets: '50 Sheets' },
  { sno: 4, mm: 2.5, greyGrey: 1650, greyWhite: 1700, greyPe: null, greyBlack: 1700, bundleSheets: '40 Sheets' },
  { sno: 5, mm: 3.0, greyGrey: 1980, greyWhite: null, greyPe: null, greyBlack: null, bundleSheets: '30 Sheets' },
  { sno: 6, mm: 3.5, greyGrey: 2310, greyWhite: null, greyPe: null, greyBlack: null, bundleSheets: '30 Sheets' },
  { sno: 7, mm: 4.0, greyGrey: 2640, greyWhite: null, greyPe: null, greyBlack: null, bundleSheets: '25 Sheets' },
];

export const OFFICIAL_GSM_NOTES = {
  standardSizeNote: 'Standard sizes are 31" × 41" & 25" × 36". Packing of bundles is in Shrink Wrap.',
  tolerances: [
    { label: 'GSM Tolerance', value: '± 3%' },
    { label: 'Thickness Tolerance', value: '± 0.05 mm' },
    { label: 'Moisture Tolerance', value: '8 ± 2%' },
  ],
};

export interface GsmChartGradeSeries {
  id: 'greyGrey' | 'greyWhite' | 'greyPe' | 'greyBlack';
  gradeId: string;
  label: string;
  fullName: string;
  rangeLabel: string;
  gsmRangeLabel: string;
}

export const GSM_CHART_SERIES: GsmChartGradeSeries[] = [
  {
    id: 'greyGrey',
    gradeId: 'grey-grey',
    label: 'Grey / Grey',
    fullName: 'Accurate Grey / Grey Board',
    rangeLabel: '1.0 – 4.0 mm',
    gsmRangeLabel: '660 – 2,640 GSM (±3%)',
  },
  {
    id: 'greyWhite',
    gradeId: 'white-grey',
    label: 'Grey / White',
    fullName: 'Accurate White / Grey Board',
    rangeLabel: '1.0 – 2.5 mm',
    gsmRangeLabel: '680 – 1,700 GSM (±3%)',
  },
  {
    id: 'greyPe',
    gradeId: 'pe-food-grey',
    label: 'Grey / PE',
    fullName: 'Accurate PE (Food Grade) / Grey',
    rangeLabel: '1.0 – 2.0 mm',
    gsmRangeLabel: '710 – 1,420 GSM (±3%)',
  },
  {
    id: 'greyBlack',
    gradeId: 'black-grey',
    label: 'Grey / Black',
    fullName: 'Accurate Black / Grey Board',
    rangeLabel: '1.0 – 2.5 mm',
    gsmRangeLabel: '680 – 1,700 GSM (±3%)',
  },
];

export function getOfficialGsm(
  seriesId: GsmChartGradeSeries['id'],
  thicknessMm: number,
): number | null {
  const row = OFFICIAL_GSM_CHART.find((r) => Math.abs(r.mm - thicknessMm) < 0.001);
  return row ? row[seriesId] : null;
}

export const INDUSTRIES = [
  {
    title: 'Luxury & Mobile Packaging',
    subtitle: 'Smartphone boxes, watch cases, cosmetics & rigid gift hampers',
    image: '/src/assets/images/luxury_packaging_boxes_1797426876583.jpg',
    alt: 'Bespoke luxury rigid gift boxes, mobile phone packaging, and watch cases made with kappa board',
    productId: 'both-black',
    productLabel: 'View Both Side Black',
  },
  {
    title: 'Confectionery & Food Grade',
    subtitle: 'PE-lined sweet boxes, artisan chocolate cartons & bakery rigid packs',
    image: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
    alt: 'PE food-grade lined paperboard confectionery boxes and artisan bakery cartons',
    productId: 'pe-food-grey',
    productLabel: 'View PE Food Grade',
  },
  {
    title: 'Publishing, Games & Coasters',
    subtitle: 'Hardcover bookbinding, photo albums, puzzles, stationery & coasters',
    image: '/src/assets/images/stationery_coasters_boards_1797426876855.jpg',
    alt: 'Hardcover bound books, archival photo albums, jigsaw puzzles, and matte black rigid coasters',
    productId: 'both-duplex',
    productLabel: 'View Both Side Duplex',
  },
];

export interface IndustrySector {
  id: string;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  applications: string[];
  recommendedGradeIds: string[];
  typicalCaliper: string;
  image: string;
  alt: string;
}

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    id: 'luxury-packaging',
    title: 'Luxury Rigid Boxes & Gift Packaging',
    shortLabel: 'Luxury & Gift Boxes',
    tagline: 'Precision V-grooved kappa boards for flagship unboxing experiences',
    description:
      'High-density multilayer boards engineered for sharp 90° edges, zero warpage, and clean magnetic-closure or lid-and-base wrapping across boutique cosmetics, jewelry, perfume, and festive gifting.',
    applications: ['Cosmetic & Perfume Boxes', 'Jewelry Presentation Cases', 'Festive Gift Hampers', 'Apparel Rigid Boxes'],
    recommendedGradeIds: ['white-grey', 'black-grey', 'both-black'],
    typicalCaliper: '1.8 mm – 3.0 mm',
    image: '/src/assets/images/app_cosmetic_gift_hampers_1797846219490.jpg',
    alt: 'Luxury pastel cream, forest green, and kraft magnetic-closure cosmetic and gift boxes',
  },
  {
    id: 'mobile-electronics',
    title: 'Mobile Phones & Consumer Electronics',
    shortLabel: 'Mobile & Electronics',
    tagline: 'High edge-crush protection with ultra-flat caliper control',
    description:
      'Automated phone-box wrapping lines demand ±0.05 mm thickness consistency. Our calendered grey and matte black rigid boards protect flagship handsets, smartwatches, and audio gear during global transit.',
    applications: ['Smartphone Boxes', 'Smartwatch Packaging', 'Headphones & Audio Gear', 'Inner Moulded Dividers'],
    recommendedGradeIds: ['grey-grey', 'white-grey', 'both-black'],
    typicalCaliper: '1.5 mm – 2.5 mm',
    image: '/src/assets/images/app_smartphone_electronics_box_1797846217774.jpg',
    alt: 'Smartphone rigid lid-and-base presentation packaging built from precision greyboard',
  },
  {
    id: 'food-confectionery',
    title: 'Confectionery, Sweets & Bakery',
    shortLabel: 'Food & Confectionery',
    tagline: 'Virgin food-grade PE barrier laminated onto rigid greyboard',
    description:
      'Grease- and moisture-resistant polyethylene barrier lamination keeps traditional mithai, gourmet chocolates, dry-fruit hampers, and bakery tarts crisp without oil staining or odor transfer.',
    applications: ['Sweet & Mithai Boxes', 'Chocolate Gift Boxes', 'Artisan Bakery Cartons', 'Dry Fruit Hampers'],
    recommendedGradeIds: ['pe-food-grey', 'both-kraft'],
    typicalCaliper: '1.2 mm – 2.5 mm',
    image: '/src/assets/images/app_sweet_dryfruit_hamper_1797846255855.jpg',
    alt: 'Open PE food-grade lined sweet, chocolate, and dry-fruit hamper rigid box',
  },
  {
    id: 'publishing-stationery',
    title: 'Bookbinding, Albums & Stationery',
    shortLabel: 'Publishing & Stationery',
    tagline: 'Lay-flat hardcover stability built for high-speed casing-in lines',
    description:
      'Moisture-controlled recycled greyboard prevents cover bowing in humid climates, delivering smooth adhesive bonding for hardcover textbooks, archival wedding albums, diaries, and lever-arch files.',
    applications: ['Hardcover Book Binding', 'Wedding Photo Albums', 'Ring Binders & Files', 'Luxury Diaries & Slipcases'],
    recommendedGradeIds: ['grey-grey', 'both-kraft', 'white-grey'],
    typicalCaliper: '1.5 mm – 3.5 mm',
    image: '/src/assets/images/app_hardcover_book_albums_1797846218779.jpg',
    alt: 'Hardcover cloth-bound books and archival linen photo albums crafted from rigid greyboard',
  },
  {
    id: 'games-puzzles',
    title: 'Board Games, Puzzles & Retail Displays',
    shortLabel: 'Games & Displays',
    tagline: 'Balanced dual-sided tension for burr-free jigsaw die-cutting',
    description:
      'Both-side white duplex and rigid grey cores hold tight interlocking cuts for tabletop games, jigsaw puzzles, flashcards, POS counter standees, and wedding invitation boxes.',
    applications: ['Jigsaw Puzzles', 'Foldable Game Boards', 'Double-Sided Signage', 'Rigid Invitation Boxes'],
    recommendedGradeIds: ['both-duplex', 'white-grey', 'grey-grey'],
    typicalCaliper: '1.5 mm – 2.8 mm',
    image: '/src/assets/images/app_board_games_puzzles_1797846219976.jpg',
    alt: 'Custom tabletop game box beside thick white-core interlocking jigsaw puzzle pieces',
  },
  {
    id: 'hospitality-coasters',
    title: 'Hospitality, Breweries & Beverage Coasters',
    shortLabel: 'Hospitality & Coasters',
    tagline: 'High-absorbency die-cut coasters with crisp beveled edges',
    description:
      'Custom die-cut round and rounded-square heavy-caliper coaster boards absorb condensation cleanly without ply delamination—supplied bulk shrink-wrapped for hotels, cafés, breweries, and corporate gifting.',
    applications: ['Hotel & Resort Coasters', 'Craft Brewery Merchandise', 'Café Tableware', 'Event Promo Coasters'],
    recommendedGradeIds: ['rigid-coasters', 'both-kraft', 'black-grey'],
    typicalCaliper: '1.5 mm – 3.0 mm',
    image: '/src/assets/images/rigid_coasters_hospitality_1797675860057.jpg',
    alt: 'Die-cut matte black and natural kraft rigid board beverage coasters for hospitality',
  },
  {
    id: 'hangers-trays',
    title: 'Hangers & Trays (Eco-Friendly)',
    shortLabel: 'Hangers & Trays',
    tagline: 'Plastic-free recycled rigid board garment hangers & retail display trays',
    description:
      'High-density multi-ply kraft and grey rigid paperboards engineered for heavy-duty die-cut apparel hangers, sustainable retail display trays, and plastic-free packaging inserts that are 100% recyclable.',
    applications: [
      'Apparel & Garment Hangers',
      'Eco Retail Display Trays',
      'Molded Organizer Inserts',
      'Plastic-Free Packaging Trays',
    ],
    recommendedGradeIds: ['both-kraft', 'grey-grey', 'both-duplex'],
    typicalCaliper: '2.0 mm – 3.5 mm',
    image: '/src/assets/images/eco_paperboard_hangers_trays_1798116898334.jpg',
    alt: 'Eco-friendly recycled rigid paperboard garment hangers and organizer trays on warm limestone surface',
  },
];

export interface ApplicationShowcaseItem {
  title: string;
  category: string;
  gradeId: string;
  gradeLabel: string;
  image: string;
  alt: string;
}

export const APPLICATIONS_SHOWCASE: ApplicationShowcaseItem[] = [
  {
    title: 'Smartphone & Electronics Boxes',
    category: 'Electronics',
    gradeId: 'grey-grey',
    gradeLabel: 'Grey / Grey',
    image: '/src/assets/images/app_smartphone_electronics_box_1797846217774.jpg',
    alt: 'Open lid-and-base rigid smartphone packaging box with sharp 90-degree edges',
  },
  {
    title: 'Watch & Jewelry Rigid Cases',
    category: 'Luxury',
    gradeId: 'black-grey',
    gradeLabel: 'Black / Grey',
    image: '/src/assets/images/app_jewelry_watch_case_1797846217994.jpg',
    alt: 'Matte black watch presentation case and rigid jewelry boxes on stone',
  },
  {
    title: 'Cosmetic & Gift Hampers',
    category: 'Beauty & Gifting',
    gradeId: 'white-grey',
    gradeLabel: 'White / Grey',
    image: '/src/assets/images/app_cosmetic_gift_hampers_1797846219490.jpg',
    alt: 'Cream, forest green, and kraft magnetic-closure cosmetic gift boxes',
  },
  {
    title: 'Liquor & Perfume Tubes',
    category: 'Beverage & Luxury',
    gradeId: 'both-black',
    gradeLabel: 'Both Side Black',
    image: '/src/assets/images/app_liquor_perfume_box_1797846254663.jpg',
    alt: 'Matte black and kraft cylindrical liquor presentation tubes and perfume boxes',
  },
  {
    title: 'Sweet, Mithai & Dry Fruit Boxes',
    category: 'Food Grade',
    gradeId: 'pe-food-grey',
    gradeLabel: 'PE Food Grade',
    image: '/src/assets/images/app_sweet_dryfruit_hamper_1797846255855.jpg',
    alt: 'Grease-resistant rigid sweet and dry-fruit gift hamper box with inner tray',
  },
  {
    title: 'Bakery & Chocolate Cartons',
    category: 'Confectionery',
    gradeId: 'pe-food-grey',
    gradeLabel: 'PE Food Grade',
    image: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
    alt: 'PE food-grade lined artisan chocolate and bakery rigid boxes',
  },
  {
    title: 'Hardcover Books & Photo Albums',
    category: 'Publishing',
    gradeId: 'grey-grey',
    gradeLabel: 'Grey / Grey',
    image: '/src/assets/images/app_hardcover_book_albums_1797846218779.jpg',
    alt: 'Cloth-bound hardcover books, archival wedding albums, and slipcases',
  },
  {
    title: 'Lever-Arch Files & Binders',
    category: 'Stationery',
    gradeId: 'both-kraft',
    gradeLabel: 'Both Side Kraft',
    image: '/src/assets/images/app_binders_office_stationery_1797846220090.jpg',
    alt: 'Minimalist hardcover lever-arch file binders and kraft desk organizers',
  },
  {
    title: 'Board Games & Jigsaw Puzzles',
    category: 'Games',
    gradeId: 'both-duplex',
    gradeLabel: 'Both Side Duplex',
    image: '/src/assets/images/app_board_games_puzzles_1797846219976.jpg',
    alt: 'Custom tabletop game box and crisp interlocking jigsaw puzzle pieces',
  },
  {
    title: 'Wedding Invitations & Hangtags',
    category: 'Print & Retail',
    gradeId: 'both-kraft',
    gradeLabel: 'Both Side Kraft',
    image: '/src/assets/images/app_invitation_apparel_tags_1797846255467.jpg',
    alt: 'Rigid wedding invitation boxes, duplex signage cards, and kraft apparel hangtags',
  },
  {
    title: 'Hospitality & Brewery Coasters',
    category: 'Hospitality',
    gradeId: 'rigid-coasters',
    gradeLabel: 'Coasters',
    image: '/src/assets/images/rigid_coasters_hospitality_1797675860057.jpg',
    alt: 'Die-cut round and square matte black and kraft beverage coasters',
  },
  {
    title: 'Rigid Retail Display Boxes',
    category: 'Retail',
    gradeId: 'both-black',
    gradeLabel: 'Both Side Black',
    image: '/src/assets/images/luxury_packaging_boxes_1797426876583.jpg',
    alt: 'Assorted luxury rigid presentation boxes wrapped in matte paper',
  },
];

export const CERTIFICATIONS = [
  { name: 'FSC™ C145729', detail: 'The mark of responsible forestry' },
  { name: 'ISO 9001:2015', detail: 'Certified quality management system' },
  { name: 'RoHS Compliant', detail: 'Restricted hazardous substance safe' },
  { name: '100% Recyclable', detail: 'Zero-pollution Waste to Wealth process' },
];


export const PLANT_GALLERY = [
  {
    title: 'Automated Multi-Ply Lamination Line',
    caption: 'High-speed calender rollers bond recycled plies to uniform thickness.',
    image: '/src/assets/images/lamination_calender_rollers_1798106361739.jpg',
    alt: 'Heavy steel calender lamination rollers pressing multi-ply grey recycled paperboard sheets at Greater Noida plant',
  },
  {
    title: 'Micrometer & Moisture Quality Lab',
    caption: 'Every production lot is verified to ±0.05 mm thickness and ±3% GSM tolerances.',
    image: '/src/assets/images/micrometer_qa_lab_1798106363903.jpg',
    alt: 'Quality testing technician measuring thick rigid kappa board caliper with a digital micrometer beside GSM balance scale',
  },
  {
    title: 'Shrink-Wrapped Palletized Dispatch',
    caption: 'Moisture-guarded bundles stacked cleanly for pan-India and export transit.',
    image: '/src/assets/images/shrink_wrapped_pallets_1798106365267.jpg',
    alt: 'Wooden pallets of thick grey rigid paperboard sheets shrink-wrapped with corner guards and green strapping ready for dispatch',
  },
];

export const BUYER_FAQS = [
  {
    q: 'What thickness and GSM range does Accurate Multilayer manufacture?',
    a: 'We manufacture multilayer rigid boards from 1.0 mm up to 4.0 mm caliper (660 to 2,640 GSM).',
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
  mapsUrl: 'https://maps.app.goo.gl/JqD1ng3RbvCV29Bs9',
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
  socialLinks: [
    {
      id: 'whatsapp',
      label: 'Chat on WhatsApp',
      href: 'https://wa.me/918010966939',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/accurate-multilayer-papers-llp/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/accuratemultilayer/',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/accuratemultilayer/',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: 'https://www.youtube.com/@accuratemultilayer',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      href: 'https://x.com/accuratemultilayer',
    },
  ],
};
