export type BlogCategory = 'Technical Guide' | 'Packaging Design' | 'Sustainability';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  id: string;
  category: BlogCategory;
  readTime: string;
  date: string;
  author: string;
  title: string;
  excerpt: string;
  image: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  recommendedGradeId: string;
  recommendedGradeLabel: string;
}

export const BLOG_CATEGORIES: readonly ('All' | BlogCategory)[] = [
  'All',
  'Technical Guide',
  'Packaging Design',
  'Sustainability',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'gsm-to-mm-guide',
    category: 'Technical Guide',
    readTime: '4 min read',
    date: 'Mill Reference',
    author: 'Accurate Technical Lab',
    title: 'How to Choose the Right Kappa Board Thickness (1.0 mm to 4.0 mm)',
    excerpt:
      'Understanding GSM density, ±0.05 mm caliper tolerance, and shrink-wrap bundle counts when specifying rigid boards for luxury boxes and bookbinding.',
    image: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
    keyTakeaways: [
      'Use 1.0–1.5 mm (660–990 GSM) for stationery covers, sleeves, and lighter rigid cartons.',
      'Specify 2.0–2.5 mm (1320–1650 GSM) for flagship smartphones, cosmetics, and watch boxes.',
      'Choose 3.0–4.0 mm (1980–2640 GSM) for luxury hampers, liquor boxes, and archival binders.',
      'Tight ±0.05 mm caliper consistency keeps automated wrapping and grooving lines running smoothly.',
    ],
    sections: [
      {
        heading: 'Matching Caliper Thickness to Packaging Weight',
        paragraphs: [
          'Selecting the right caliper thickness directly controls box rigidity, V-groove fold sharpness, and pallet freight efficiency. For lightweight presentation sleeves and stationery covers, 1.0 mm to 1.5 mm (660–990 GSM in Grey/Grey) offers crisp flexibility without cracking.',
          'Over-specifying thickness drives up shipping weight and adhesive consumption unnecessarily, while under-specifying leads to bowed lids and weak corner stacking strength during transit.',
        ],
      },
      {
        heading: 'Mid-Range Calipers for Automated Box Lines',
        paragraphs: [
          'Flagship smartphone packaging, cosmetics, and watch presentation boxes typically specify 2.0 mm to 2.5 mm boards (1320–1650 GSM), where ±0.05 mm thickness consistency prevents automated wrapping machines from jamming.',
          'Consistent density across every sheet also keeps glue absorption even, producing clean 90° edges without bubbling or surface telegraphing beneath thin art paper wraps.',
        ],
      },
      {
        heading: 'Heavy-Duty Multi-Ply Construction & Moisture Balance',
        paragraphs: [
          'Heavy luxury hampers, liquor boxes, and archival binders rely on 3.0 mm to 4.0 mm multi-ply boards (1980–2640 GSM) paired with controlled 8 ± 2% moisture content to stay completely warp-free during humid transit.',
          'Always verify shrink-wrap bundle sheet counts and standard sizes (31" × 41" and 25" × 36") with the mill before finalizing cutting layouts to minimize trim waste.',
        ],
      },
    ],
    recommendedGradeId: 'grey-grey',
    recommendedGradeLabel: 'Accurate Grey / Grey Board',
  },
  {
    id: 'pe-food-grade-barrier',
    category: 'Packaging Design',
    readTime: '3 min read',
    date: 'Product Insight',
    author: 'Product Engineering Team',
    title: 'Why Confectionery & Mithai Brands Choose PE-Lined Rigid Boards',
    excerpt:
      'Eliminate grease stains and moisture absorption inside sweet, chocolate, and bakery gift boxes using food-contact safe PE barrier lamination.',
    image: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
    keyTakeaways: [
      'Direct PE barrier ply blocks ghee, oil, cocoa butter, and sugar-syrup seepage.',
      'Available in 1.0–2.0 mm calipers (710–1420 GSM) for rigid sweet and chocolate boxes.',
      'Protects luxury outer wraps from stains while preserving 100% recycled core rigidity.',
      'Compatible with standard die-cutting, creasing, and rigid box wrapping lines.',
    ],
    sections: [
      {
        heading: 'The Problem with Uncoated Chipboard in Food Packaging',
        paragraphs: [
          'Traditional uncoated chipboard absorbs oil and sugar syrup within hours, dulling luxury outer wraps and compromising food safety standards. Once oil bleeds into the core, box presentation suffers long before the product reaches the customer.',
          'Our Accurate PE (Food Grade) / Grey board integrates a clean polyethylene barrier ply directly across the interior face, keeping moisture and grease sealed inside the carton.',
        ],
      },
      {
        heading: 'Balanced Strength and Barrier Protection',
        paragraphs: [
          'Available in 1.0 mm to 2.0 mm calipers (710–1420 GSM), the PE surface shields against ghee, cocoa butter, and condensation while keeping the structural strength of a 100% recycled rigid core.',
          'The outer grey face bonds effortlessly with decorative papers, foil stamping, and embossed sleeves so festive packaging stays sharp on crowded retail shelves.',
        ],
      },
      {
        heading: 'Production Efficiency for Box Converters',
        paragraphs: [
          'Converters can run PE-lined boards on standard die-cutting and rigid box lines while eliminating the extra step of gluing separate inner butter-paper liners.',
          'This reduces manual handling, speeds up festive production runs, and supports hygienic food-packaging expectations across domestic retail and export markets.',
        ],
      },
    ],
    recommendedGradeId: 'pe-food-grey',
    recommendedGradeLabel: 'Accurate PE (Food Grade) / Grey',
  },
  {
    id: 'waste-to-wealth-fsc',
    category: 'Sustainability',
    readTime: '5 min read',
    date: 'ESG & Recycling',
    author: 'Sustainability Desk',
    title: 'Inside Our Zero-Pollution Waste-to-Wealth Manufacturing Model',
    excerpt:
      'How recovered paper bales are transformed into FSC™ C145729 certified, 100% recyclable rigid paperboards in Greater Noida.',
    image: '/src/assets/images/recycled_pulp_sustainability_1797675860012.jpg',
    keyTakeaways: [
      '100% recovered post-consumer and industrial paper feeds every production run.',
      'Closed-loop lamination eliminates toxic solvents and heavy-metal additives.',
      'Backed by FSC™ C145729, ISO 9001:2015, and RoHS compliance certifications.',
      'Helps global brands replace plastic trays and virgin-wood substrates cleanly.',
    ],
    sections: [
      {
        heading: 'Why Circular Paperboards Matter for Modern Brands',
        paragraphs: [
          'Global brands are phasing out plastic trays and virgin-fiber substrates in favor of verifiable circular paperboards. Since 2015, Accurate Multilayer Papers LLP has operated a closed-loop facility turning post-consumer and industrial recovered paper into premium multi-ply kappa boards.',
          'Choosing recovered-fiber rigid boards directly lowers embodied carbon while maintaining the heavy, luxury unboxing feel customers expect from flagship electronics, cosmetics, and hampers.',
        ],
      },
      {
        heading: 'Precision Calendered Lamination Without Harsh Solvents',
        paragraphs: [
          'Calendered lamination bonds recovered plies under tightly regulated moisture and pressure — producing high compression strength and glassy flatness without toxic solvents or heavy-metal inks.',
          'In-line quality checks track thickness, basis weight, and moisture levels throughout every shift so sustainability never forces a compromise on machine performance.',
        ],
      },
      {
        heading: 'Verifiable Compliance Across Every Pallet',
        paragraphs: [
          'Every pallet ships RoHS-compliant, ISO 9001:2015 inspected, and FSC-certified so packaging buyers can hit corporate ESG commitments with transparent documentation.',
          'Because the finished rigid board remains fully recyclable in standard paper recovery streams, end consumers can dispose of packaging responsibly after use.',
        ],
      },
    ],
    recommendedGradeId: 'both-kraft',
    recommendedGradeLabel: 'Accurate Both Side Kraft Board',
  },
  {
    id: 'sharp-90-grooving',
    category: 'Technical Guide',
    readTime: '4 min read',
    date: 'Converter Tips',
    author: 'Greater Noida QA Team',
    title: 'Preventing Board Warp & Achieving Sharp 90° V-Groove Corners',
    excerpt:
      'Moisture balance, grain direction, and adhesive selection tips used by North India’s leading rigid box converters.',
    image: '/src/assets/images/app_smartphone_electronics_box_1797846217774.jpg',
    keyTakeaways: [
      'Store shrink-wrapped pallets off the floor inside climate-stable rooms.',
      'Maintain the mill-calibrated 8 ± 2% moisture window before lamination.',
      'Pair calibrated V-groove blades with fast-tack, low-water adhesives.',
      'Uniform internal core density prevents fuzzy dust and corner delamination.',
    ],
    sections: [
      {
        heading: 'Controlling Moisture Before and After Wrapping',
        paragraphs: [
          'Even slight moisture imbalance between inner and outer wraps can curl a lid before it reaches the customer. Storing shrink-wrapped pallets off the floor in climate-stable rooms preserves the mill-calibrated 8 ± 2% moisture window.',
          'Unwrap only the bundles needed for the immediate shift, and allow incoming stock to acclimate to pressroom humidity for 24 hours during monsoon or peak winter months.',
        ],
      },
      {
        heading: 'Getting Clean, Dust-Free V-Groove Folds',
        paragraphs: [
          'Pair V-groove blades calibrated to leave a clean hinge ply with fast-tack low-water adhesives. Our calendered Grey/Grey and Both Side Black grades maintain uniform internal density so grooves cut smoothly without fuzzy dust or delamination.',
          'Inspect blades regularly and adjust groove depth when switching board calipers — even a 0.1 mm difference can either crack the outer hinge or leave a rounded corner.',
        ],
      },
      {
        heading: 'Grain Direction & Balanced Lining',
        paragraphs: [
          'Match the grain direction of your outer wrap paper with the board grain whenever possible, especially for wide book covers and long smartphone trays. Balanced tension on both sides keeps flat panels crisp over years of shelf life.',
        ],
      },
    ],
    recommendedGradeId: 'both-black',
    recommendedGradeLabel: 'Accurate Both Side Black Board',
  },
];
