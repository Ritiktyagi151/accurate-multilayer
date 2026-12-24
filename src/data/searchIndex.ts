import { BLOG_POSTS } from './blogData';
import {
  APPLICATIONS_SHOWCASE,
  BOARD_GRADES,
  BUYER_FAQS,
  INDUSTRY_SECTORS,
  OFFICIAL_GSM_CHART,
} from './companyData';

export type SearchResultGroup = 'Products' | 'Industries' | 'Applications' | 'GSM & Pages';

export interface SearchResult {
  id: string;
  group: SearchResultGroup;
  title: string;
  subtitle: string;
  path: string;
  keywords: string;
  thumbnail?: string;
}

export const QUICK_SEARCHES = [
  'Grey / Grey',
  'PE Food Grade',
  'Black',
  'Coasters',
  'GSM Chart',
  '2.0 mm',
];

function buildSearchIndex(): SearchResult[] {
  const items: SearchResult[] = [];

  for (const g of BOARD_GRADES) {
    items.push({
      id: `product-${g.id}`,
      group: 'Products',
      title: g.name,
      subtitle: `${g.thicknessRange} · ${g.gsmRange}`,
      path: `/products/${g.id}`,
      keywords: [
        g.name,
        g.shortName,
        g.categoryLabel,
        g.tagline,
        g.description,
        g.thicknessRange,
        g.gsmRange,
        g.surfaceFinish,
        ...g.applications,
      ]
        .join(' ')
        .toLowerCase(),
      thumbnail: g.image,
    });
  }

  for (const s of INDUSTRY_SECTORS) {
    items.push({
      id: `industry-${s.id}`,
      group: 'Industries',
      title: s.title,
      subtitle: `${s.typicalCaliper} · ${s.applications.slice(0, 2).join(', ')}`,
      path: `/industries#industry-${s.id}`,
      keywords: [s.title, s.shortLabel, s.tagline, s.description, s.typicalCaliper, ...s.applications]
        .join(' ')
        .toLowerCase(),
      thumbnail: s.image,
    });
  }

  for (const app of APPLICATIONS_SHOWCASE) {
    items.push({
      id: `app-${app.title}`,
      group: 'Applications',
      title: app.title,
      subtitle: `${app.category} · Recommended: ${app.gradeLabel}`,
      path: `/products/${app.gradeId}`,
      keywords: [app.title, app.category, app.gradeLabel].join(' ').toLowerCase(),
      thumbnail: app.image,
    });
  }

  items.push(
    {
      id: 'page-gsm',
      group: 'GSM & Pages',
      title: 'Official GSM Chart & Bundle Packaging',
      subtitle: '1.0 mm to 4.0 mm · Grey/Grey, White, PE, Black · ±3% tolerance',
      path: '/gsm-chart',
      keywords: [
        'gsm',
        'gms',
        'chart',
        'table',
        'thickness',
        'bundle',
        'sheets',
        'shrink wrap',
        '31x41',
        '25x36',
        'tolerance',
        'moisture',
        ...OFFICIAL_GSM_CHART.flatMap((r) => [
          `${r.mm.toFixed(1)} mm`,
          String(r.greyGrey ?? ''),
          String(r.greyWhite ?? ''),
          String(r.greyPe ?? ''),
          String(r.greyBlack ?? ''),
          r.bundleSheets,
        ]),
      ]
        .join(' ')
        .toLowerCase(),
    },
    {
      id: 'page-products',
      group: 'GSM & Pages',
      title: 'All Rigid Board Products',
      subtitle: 'Compare all 8 FSC-certified multilayer board grades',
      path: '/products',
      keywords: 'all products catalog compare boards grades kappa chipboard',
    },
    {
      id: 'page-capabilities',
      group: 'GSM & Pages',
      title: 'Manufacturing Capabilities & QA Lab',
      subtitle: '1,500–2,000 MT/mo · Greater Noida plant & micrometer lab',
      path: '/capabilities',
      keywords:
        'capabilities manufacturing plant factory capacity qa lab greater noida custom sizes sheeting',
    },
    {
      id: 'page-about',
      group: 'GSM & Pages',
      title: 'About & Sustainability (Est. 2015)',
      subtitle: 'Waste-to-Wealth zero-pollution recycling & FSC™ C145729',
      path: '/about',
      keywords: 'about sustainability recycled eco fsc iso rohs vision mission company history 2015',
    },
    {
      id: 'page-contact',
      group: 'GSM & Pages',
      title: 'Contact Us & Request Quote',
      subtitle: 'Greater Noida plant, New Delhi office & swatch dispatch',
      path: '/contact',
      keywords: 'contact quote rfq price sample phone email address whatsapp delhi noida',
    },
    {
      id: 'page-exhibitions',
      group: 'GSM & Pages',
      title: 'Exhibitions & Events',
      subtitle: 'Paperex, PrintPack India, PackPlus & plant briefings',
      path: '/exhibitions',
      keywords: 'exhibitions events expo trade show paperex printpack packplus fair stall meeting',
    },
    {
      id: 'page-certifications',
      group: 'GSM & Pages',
      title: 'Certifications & FSC Certificate',
      subtitle: 'SCS-COC-006596 · FSC-C145729 · ISO 9001:2015 · RoHS',
      path: '/certifications',
      keywords:
        'certifications certificate fsc scs coc 006596 c145729 a000521 iso 9001 rohs audit compliance recycled',
    },
    {
      id: 'page-blog',
      group: 'GSM & Pages',
      title: 'Blog & Technical Insights',
      subtitle: 'Guides on GSM, kappa board thickness, PE barriers & sustainability',
      path: '/blog',
      keywords: 'blog articles insights guides tips gsm thickness moisture warp pe barrier fsc',
    },
    {
      id: 'page-careers',
      group: 'GSM & Pages',
      title: 'Careers & Open Positions',
      subtitle: 'Join our Greater Noida plant, QA lab & B2B sales teams',
      path: '/careers',
      keywords: 'careers jobs hiring vacancy apply resume employment greater noida plant sales qa',
    },
  );

  for (const post of BLOG_POSTS) {
    items.push({
      id: `blog-${post.id}`,
      group: 'GSM & Pages',
      title: post.title,
      subtitle: `${post.category} · ${post.readTime}`,
      path: `/blog/${post.id}`,
      keywords: [post.title, post.category, post.excerpt, post.author].join(' ').toLowerCase(),
      thumbnail: post.image,
    });
  }

  for (const faq of BUYER_FAQS) {
    items.push({
      id: `faq-${faq.q}`,
      group: 'GSM & Pages',
      title: faq.q,
      subtitle: faq.a,
      path: '/capabilities',
      keywords: `${faq.q} ${faq.a}`.toLowerCase(),
    });
  }

  return items;
}

export const SEARCH_INDEX = buildSearchIndex();

export function getSearchResults(rawQuery: string, limit = 8): SearchResult[] {
  const trimmed = rawQuery.trim().toLowerCase();
  if (!trimmed) {
    return [
      ...SEARCH_INDEX.filter((i) => i.group === 'Products').slice(0, 4),
      ...SEARCH_INDEX.filter((i) => i.id === 'page-gsm' || i.id === 'page-contact'),
    ];
  }

  const terms = trimmed.split(/\s+/).filter(Boolean);
  return SEARCH_INDEX.filter((item) => terms.every((term) => item.keywords.includes(term))).slice(
    0,
    limit,
  );
}
