import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { COUNTRIES, CountryOption, SupportedLang } from '../data/countries';
import { DICT_AR, DICT_DE, DICT_ES, DICT_FR, DICT_JA, DICT_ZH } from '../i18n/dictGlobal';
import { DICT_HI } from '../i18n/dictHi';
import { DICT_HI_EXTRA } from '../i18n/dictHiExtra';
import { applyDomLanguage, registerLanguageDict } from '../i18n/domTranslator';

registerLanguageDict('hi', { ...DICT_HI, ...DICT_HI_EXTRA });
registerLanguageDict('es', DICT_ES);
registerLanguageDict('fr', DICT_FR);
registerLanguageDict('de', DICT_DE);
registerLanguageDict('ar', DICT_AR);
registerLanguageDict('zh', DICT_ZH);
registerLanguageDict('ja', DICT_JA);

export type Language = SupportedLang;

export interface LanguageOption {
  code: Language;
  shortLabel: string;
  nativeLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'hi', shortLabel: 'HI', nativeLabel: 'हिन्दी' },
];

const LANG_STORAGE_KEY = 'aml_lang';
const COUNTRY_STORAGE_KEY = 'aml_country';

interface TranslationBundle {
  nav: {
    home: string;
    about: string;
    products: string;
    industries: string;
    capabilities: string;
    gsmChart: string;
    contact: string;
    exhibitions: string;
    certifications: string;
    blog: string;
    careers: string;
    search: string;
    searchMobile: string;
    requestQuote: string;
    language: string;
    selectCountry: string;
    searchCountry: string;
    noCountryFound: string;
    popularCountries: string;
    allCountries: string;
    compareAllGrades: string;
    exploreAllSectors: string;
    requestSampleKit: string;
    getIndustryQuote: string;
  };
  hero: {
    slides: {
      eyebrow: string;
      headline: string;
      subcopy: string;
      thumbLabel: string;
      primaryLabel: string;
      secondaryLabel: string;
    }[];
    metrics: { value: string; label: string }[];
  };
  products: {
    eyebrow: string;
    heading: string;
    compareAllSpecs: string;
    viewDetails: string;
    filters: {
      all: string;
      standard: string;
      specialty: string;
      converted: string;
    };
  };
  gsm: {
    eyebrow: string;
    heading: string;
    subheading: string;
    tableTab: string;
    chartTab: string;
    tolerancesTitle: string;
  };
  visitorCounter: {
    label: string;
  };
  search: {
    placeholder: string;
    quickLabel: string;
    noResults: string;
    tryHint: string;
  };
  footer: {
    ctaEyebrow: string;
    ctaHeading: string;
    ctaSubcopy: string;
    compareGrades: string;
    productGrades: string;
    company: string;
    plantOffices: string;
    followConnect: string;
    certifications: string;
    links: {
      home: string;
      allProducts: string;
      industries: string;
      capabilities: string;
      gsmChart: string;
      about: string;
      contact: string;
    };
  };
}

const EN: TranslationBundle = {
  nav: {
    home: 'Home',
    about: 'About',
    products: 'Products',
    industries: 'Industries',
    capabilities: 'Capabilities',
    gsmChart: 'GSM Chart',
    contact: 'Contact',
    exhibitions: 'Exhibitions & Events',
    certifications: 'Certifications',
    blog: 'Blog',
    careers: 'Careers',
    search: 'Search',
    searchMobile: 'Search Products & GSM',
    requestQuote: 'Request Quote',
    language: 'Language',
    selectCountry: 'Country & Language',
    searchCountry: 'Search country or language...',
    noCountryFound: 'No matching country found',
    popularCountries: 'Popular Countries',
    allCountries: 'All Countries',
    compareAllGrades: 'Compare All 8 Grades',
    exploreAllSectors: 'Explore All Sectors',
    requestSampleKit: 'Request Sample Kit',
    getIndustryQuote: 'Get Industry Quote',
  },
  hero: {
    slides: [
      {
        eyebrow: 'Greater Noida, India · FSC Certified Manufacturing',
        headline: 'Engineered Multilayer Rigid Boards for Iconic Packaging',
        subcopy:
          'High-density, 100% recycled grey, white, kraft, and carbon-black kappa boards calibrated from 1.0 mm to 3.5 mm for zero-warp box conversion.',
        thumbLabel: 'Kappa Boards',
        primaryLabel: 'Explore 3D Board Specs',
        secondaryLabel: 'Request Sample Kit',
      },
      {
        eyebrow: 'Luxury Rigid Box & Electronics Substrate',
        headline: 'Precision Flatness Built for Sharp 90° Corners',
        subcopy:
          'Powering flagship smartphone boxes, watch presentation cases, cosmetics, and luxury hampers across India with ±0.05 mm thickness consistency.',
        thumbLabel: 'Luxury Boxes',
        primaryLabel: 'Browse Board Grades',
        secondaryLabel: 'Request Quote',
      },
      {
        eyebrow: '1,500–2,000 MT Monthly Production Capacity',
        headline: "North India's First Automated Rigid Board Plant",
        subcopy:
          'Calendered multi-ply lamination lines and rotary sheeters delivering custom sheet sizes from 550 × 430 mm up to 1600 × 1400 mm on schedule.',
        thumbLabel: 'Automated Mill',
        primaryLabel: 'View Plant & QA Lab',
        secondaryLabel: 'Book Mill Inquiry',
      },
      {
        eyebrow: 'Zero-Pollution Waste to Wealth Model',
        headline: '100% Recycled Strength Without Compromise',
        subcopy:
          'Transforming recovered paper bales into FSC-certified rigid paperboards inside a closed-loop, eco-friendly facility engineered for modern ESG goals.',
        thumbLabel: 'Eco Recycled',
        primaryLabel: 'Our Sustainability Story',
        secondaryLabel: 'Request Quote',
      },
    ],
    metrics: [
      { value: 'Est. 2015', label: "North India's 1st Rigid Board Plant" },
      { value: '1,500–2,000 MT', label: 'Monthly Production Capacity' },
      { value: '1.0 – 3.5 mm', label: 'Calibrated Multi-Ply Thickness' },
      { value: '100% Recycled', label: 'FSC Certified · Zero Pollution' },
    ],
  },
  products: {
    eyebrow: 'Accurate Board Portfolio',
    heading: 'Precision Rigid Boards for Every Structural Demand',
    compareAllSpecs: 'Compare All Specs →',
    viewDetails: 'View Details',
    filters: {
      all: 'All Grades (8)',
      standard: 'Standard & Duplex',
      specialty: 'Food Grade & Black',
      converted: 'Rigid Coasters',
    },
  },
  gsm: {
    eyebrow: 'Standard Mill Reference · 1.0 – 4.0 mm',
    heading: 'GSM Chart & Bundle Packaging',
    subheading:
      'Official thickness-to-GSM specifications and shrink-wrap bundle sheet counts for our core rigid board grades.',
    tableTab: 'Official Table',
    chartTab: 'Visual Chart',
    tolerancesTitle: 'Standard International Tolerances',
  },
  visitorCounter: {
    label: 'Website Visitors',
  },
  search: {
    placeholder: 'Search board grades, GSM (e.g. 1320), thickness, or applications...',
    quickLabel: 'Quick:',
    noResults: 'No results found for',
    tryHint: 'Try searching for Grey / Grey, PE Food Grade, Black, Coasters, or 2.0 mm.',
  },
  footer: {
    ctaEyebrow: 'Direct Mill Supply · Greater Noida',
    ctaHeading: 'Ready for Custom Sheet Sizes or a Board Sample Kit?',
    ctaSubcopy:
      'Get mill-direct pricing for 1.0 mm to 3.5 mm rigid boards with ±0.05 mm thickness precision and moisture-guarded shrink-wrap dispatch.',
    compareGrades: 'Compare Grades',
    productGrades: 'Product Grades',
    company: 'Company',
    plantOffices: 'Plant & Offices',
    followConnect: 'Follow & Connect',
    certifications: 'Certifications & Compliance',
    links: {
      home: 'Home',
      allProducts: 'All Products',
      industries: 'Industries We Serve',
      capabilities: 'Manufacturing & QA',
      gsmChart: 'GSM Chart',
      about: 'About & Sustainability',
      contact: 'Contact & RFQ',
    },
  },
};

const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: EN,
  hi: {
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      products: 'प्रोडक्ट्स',
      industries: 'इंडस्ट्रीज',
      capabilities: 'क्षमताएं',
      gsmChart: 'GSM चार्ट',
      contact: 'संपर्क करें',
      exhibitions: 'प्रदर्शनी और इवेंट्स',
      certifications: 'सर्टिफिकेशन',
      blog: 'ब्लॉग',
      careers: 'करियर',
      search: 'खोजें',
      searchMobile: 'प्रोडक्ट्स और GSM खोजें',
      requestQuote: 'कोटेशन लें',
      language: 'भाषा',
      selectCountry: 'देश और भाषा',
      searchCountry: 'देश या भाषा खोजें...',
      noCountryFound: 'कोई देश नहीं मिला',
      popularCountries: 'लोकप्रिय देश',
      allCountries: 'सभी देश',
      compareAllGrades: 'सभी 8 ग्रेड देखें',
      exploreAllSectors: 'सभी सेक्टर देखें',
      requestSampleKit: 'सैंपल किट मंगवाएं',
      getIndustryQuote: 'कोटेशन प्राप्त करें',
    },
    hero: {
      slides: [
        {
          eyebrow: 'ग्रेटर नोएडा, भारत · FSC प्रमाणित मैन्युफैक्चरिंग',
          headline: 'प्रीमियम पैकेजिंग के लिए मल्टीलेयर रिजिड बोर्ड',
          subcopy:
            '1.0 मिमी से 3.5 मिमी तक कैलिब्रेटेड उच्च-घनत्व वाले 100% रीसाइकल्ड ग्रे, व्हाइट, क्राफ्ट और ब्लैक कप्पा बोर्ड।',
          thumbLabel: 'कप्पा बोर्ड',
          primaryLabel: '3D बोर्ड स्पेक्स देखें',
          secondaryLabel: 'सैंपल किट मंगवाएं',
        },
        {
          eyebrow: 'लक्ज़री रिजिड बॉक्स एवं इलेक्ट्रॉनिक्स बोर्ड',
          headline: 'शार्प 90° कॉर्नर के लिए सटीक फ्लैटनेस',
          subcopy:
            'स्मार्टफोन बॉक्स, वॉच केस, कॉस्मेटिक्स और लक्ज़री गिफ्ट हैम्पर्स के लिए ±0.05 मिमी मोटाई की गारंटी।',
          thumbLabel: 'लक्ज़री बॉक्स',
          primaryLabel: 'बोर्ड ग्रेड देखें',
          secondaryLabel: 'कोटेशन लें',
        },
        {
          eyebrow: '1,500–2,000 MT मासिक उत्पादन क्षमता',
          headline: 'उत्तर भारत का पहला ऑटोमेटेड रिजिड बोर्ड प्लांट',
          subcopy:
            '550 × 430 मिमी से 1600 × 1400 मिमी तक कस्टम शीट साइज़ में समय पर डिलीवरी।',
          thumbLabel: 'ऑटोमेटेड मिल',
          primaryLabel: 'प्लांट और QA लैब देखें',
          secondaryLabel: 'इंक्वायरी बुक करें',
        },
        {
          eyebrow: 'शून्य-प्रदूषण वेस्ट टू वेल्थ मॉडल',
          headline: '100% रीसाइकल्ड मजबूती, बिना समझौते',
          subcopy:
            'क्लोज्ड-लूप इको-फ्रेंडली तकनीक के साथ रीसाइकल्ड पेपर को FSC प्रमाणित रिजिड बोर्ड में बदलना।',
          thumbLabel: 'इको रीसाइकल्ड',
          primaryLabel: 'हमारी सस्टेनेबिलिटी कहानी',
          secondaryLabel: 'कोटेशन लें',
        },
      ],
      metrics: [
        { value: 'Est. 2015', label: 'उत्तर भारत का पहला रिजिड बोर्ड प्लांट' },
        { value: '1,500–2,000 MT', label: 'मासिक उत्पादन क्षमता' },
        { value: '1.0 – 3.5 mm', label: 'कैलिब्रेटेड मल्टी-प्लाई मोटाई' },
        { value: '100% रीसाइकल्ड', label: 'FSC प्रमाणित · शून्य प्रदूषण' },
      ],
    },
    products: {
      eyebrow: 'एक्यूरेट बोर्ड पोर्टफोलियो',
      heading: 'हर पैकेजिंग जरूरत के लिए सटीक रिजिड बोर्ड',
      compareAllSpecs: 'सभी स्पेक्स तुलना करें →',
      viewDetails: 'विवरण देखें',
      filters: {
        all: 'सभी ग्रेड (8)',
        standard: 'स्टैंडर्ड व डुप्लेक्स',
        specialty: 'फूड ग्रेड व ब्लैक',
        converted: 'रिजिड कोस्टर',
      },
    },
    gsm: {
      eyebrow: 'स्टैंडर्ड मिल रेफरेंस · 1.0 – 4.0 mm',
      heading: 'GSM चार्ट और बंडल पैकेजिंग',
      subheading:
        'हमारे मुख्य रिजिड बोर्ड ग्रेड के लिए आधिकारिक मोटाई-से-GSM स्पेसिफिकेशन और श्रिंक-रैप बंडल शीट संख्या।',
      tableTab: 'आधिकारिक तालिका',
      chartTab: 'विज़ुअल चार्ट',
      tolerancesTitle: 'अंतर्राष्ट्रीय मानक टॉलरेंस',
    },
    visitorCounter: {
      label: 'वेबसाइट विज़िटर',
    },
    search: {
      placeholder: 'बोर्ड ग्रेड, GSM (जैसे 1320), मोटाई या उपयोग खोजें...',
      quickLabel: 'त्वरित:',
      noResults: 'इसके लिए कोई परिणाम नहीं मिला',
      tryHint: 'Grey / Grey, PE Food Grade, Black, Coasters, या 2.0 mm खोज कर देखें।',
    },
    footer: {
      ctaEyebrow: 'सीधे मिल सप्लाई · ग्रेटर नोएडा',
      ctaHeading: 'कस्टम शीट साइज़ या बोर्ड सैंपल किट के लिए तैयार हैं?',
      ctaSubcopy:
        '±0.05 मिमी मोटाई की सटीकता और श्रिंक-रैप पैकेजिंग के साथ 1.0–3.5 मिमी रिजिड बोर्ड के लिए सीधे मिल मूल्य प्राप्त करें।',
      compareGrades: 'ग्रेड तुलना करें',
      productGrades: 'प्रोडक्ट ग्रेड',
      company: 'कंपनी',
      plantOffices: 'प्लांट और ऑफिस',
      followConnect: 'हमसे जुड़ें',
      certifications: 'सर्टिफिकेशन और मानक',
      links: {
        home: 'होम',
        allProducts: 'सभी प्रोडक्ट्स',
        industries: 'इंडस्ट्रीज',
        capabilities: 'मैन्युफैक्चरिंग व QA',
        gsmChart: 'GSM चार्ट',
        about: 'हमारे बारे में',
        contact: 'संपर्क करें',
      },
    },
  },
  es: {
    ...EN,
    nav: {
      ...EN.nav,
      home: 'Inicio',
      about: 'Nosotros',
      products: 'Productos',
      industries: 'Industrias',
      capabilities: 'Capacidades',
      gsmChart: 'Tabla GSM',
      contact: 'Contacto',
      search: 'Buscar',
      searchMobile: 'Buscar productos y GSM',
      requestQuote: 'Solicitar cotización',
      language: 'Idioma',
      selectCountry: 'País e idioma',
      searchCountry: 'Buscar país o idioma...',
      noCountryFound: 'No se encontró ningún país',
      popularCountries: 'Países populares',
      allCountries: 'Todos los países',
      exhibitions: 'Ferias y Eventos',
      certifications: 'Certificaciones',
      blog: 'Blog',
      careers: 'Carreras',
      compareAllGrades: 'Comparar los 8 grados',
      exploreAllSectors: 'Explorar todos los sectores',
      requestSampleKit: 'Solicitar muestras',
      getIndustryQuote: 'Cotizar para su sector',
    },
    products: {
      ...EN.products,
      heading: 'Cartones Rígidos de Precisión para Cada Necesidad',
      viewDetails: 'Ver detalles',
      compareAllSpecs: 'Comparar todo →',
      filters: {
        all: 'Todos (8)',
        standard: 'Estándar y Dúplex',
        specialty: 'Grado Alimenticio',
        converted: 'Posavasos',
      },
    },
    gsm: {
      ...EN.gsm,
      heading: 'Tabla GSM y Empaque',
      tableTab: 'Tabla Oficial',
      chartTab: 'Gráfico Visual',
    },
    visitorCounter: { label: 'Visitantes del sitio' },
  },
  fr: {
    ...EN,
    nav: {
      ...EN.nav,
      home: 'Accueil',
      about: 'À propos',
      products: 'Produits',
      industries: 'Industries',
      capabilities: 'Capacités',
      gsmChart: 'Tableau GSM',
      contact: 'Contact',
      search: 'Rechercher',
      searchMobile: 'Rechercher produits & GSM',
      requestQuote: 'Demander un devis',
      language: 'Langue',
      selectCountry: 'Pays et langue',
      searchCountry: 'Rechercher un pays...',
      noCountryFound: 'Aucun pays trouvé',
      popularCountries: 'Pays populaires',
      allCountries: 'Tous les pays',
      exhibitions: 'Salons & Événements',
      certifications: 'Certifications',
      blog: 'Blog',
      careers: 'Carrières',
      compareAllGrades: 'Comparer les 8 grades',
      exploreAllSectors: 'Explorer tous les secteurs',
      requestSampleKit: "Demander un kit d'échantillons",
      getIndustryQuote: 'Devis sectoriel',
    },
    products: {
      ...EN.products,
      heading: 'Cartons Rigides de Précision pour Chaque Exigence',
      viewDetails: 'Voir détails',
      compareAllSpecs: 'Comparer tout →',
      filters: {
        all: 'Tous (8)',
        standard: 'Standard & Duplex',
        specialty: 'Alimentaire & Noir',
        converted: 'Sous-verres',
      },
    },
    gsm: {
      ...EN.gsm,
      heading: 'Tableau GSM & Conditionnement',
      tableTab: 'Tableau officiel',
      chartTab: 'Graphique visuel',
    },
    visitorCounter: { label: 'Visiteurs du site' },
  },
  de: {
    ...EN,
    nav: {
      ...EN.nav,
      home: 'Startseite',
      about: 'Über uns',
      products: 'Produkte',
      industries: 'Branchen',
      capabilities: 'Kapazitäten',
      gsmChart: 'GSM-Tabelle',
      contact: 'Kontakt',
      search: 'Suchen',
      searchMobile: 'Produkte & GSM suchen',
      requestQuote: 'Angebot anfordern',
      language: 'Sprache',
      selectCountry: 'Land & Sprache',
      searchCountry: 'Land oder Sprache suchen...',
      noCountryFound: 'Kein Land gefunden',
      popularCountries: 'Beliebte Länder',
      allCountries: 'Alle Länder',
      exhibitions: 'Messen & Events',
      certifications: 'Zertifizierungen',
      blog: 'Blog',
      careers: 'Karriere',
      compareAllGrades: 'Alle 8 Sorten vergleichen',
      exploreAllSectors: 'Alle Branchen ansehen',
      requestSampleKit: 'Musterkit anfordern',
      getIndustryQuote: 'Branchenangebot anfordern',
    },
    products: {
      ...EN.products,
      heading: 'Präzisions-Graupappe für Höchste Anforderungen',
      viewDetails: 'Details ansehen',
      compareAllSpecs: 'Alle vergleichen →',
      filters: {
        all: 'Alle (8)',
        standard: 'Standard & Duplex',
        specialty: 'Lebensmittel & Schwarz',
        converted: 'Untersetzer',
      },
    },
    gsm: {
      ...EN.gsm,
      heading: 'GSM-Tabelle & Bündelverpackung',
      tableTab: 'Offizielle Tabelle',
      chartTab: 'Diagramm',
    },
    visitorCounter: { label: 'Website-Besucher' },
  },
  ar: {
    ...EN,
    nav: {
      ...EN.nav,
      home: 'الرئيسية',
      about: 'من نحن',
      products: 'المنتجات',
      industries: 'القطاعات',
      capabilities: 'القدرات',
      gsmChart: 'جدول GSM',
      contact: 'اتصل بنا',
      search: 'بحث',
      searchMobile: 'ابحث عن المنتجات و GSM',
      requestQuote: 'اطلب عرض سعر',
      language: 'اللغة',
      selectCountry: 'الدولة واللغة',
      searchCountry: 'ابحث عن دولة أو لغة...',
      noCountryFound: 'لم يتم العثور على دولة',
      popularCountries: 'الدول الشائعة',
      allCountries: 'جميع الدول',
      exhibitions: 'المعارض والفعاليات',
      certifications: 'الشهادات',
      blog: 'المدونة',
      careers: 'الوظائف',
      compareAllGrades: 'مقارنة الدرجات الـ 8',
      exploreAllSectors: 'استكشاف جميع القطاعات',
      requestSampleKit: 'اطلب عينة',
      getIndustryQuote: 'عرض سعر للقطاع',
    },
    products: {
      ...EN.products,
      heading: 'ألواح كرتون صلبة دقيقة لجميع احتياجات التغليف',
      viewDetails: 'عرض التفاصيل',
      compareAllSpecs: 'مقارنة الكل ←',
      filters: {
        all: 'جميع الدرجات (8)',
        standard: 'قياسي ودوبلكس',
        specialty: 'غذائي وأسود',
        converted: 'قواعد أكواب',
      },
    },
    gsm: {
      ...EN.gsm,
      heading: 'جدول GSM وتغليف الحزم',
      tableTab: 'الجدول الرسمي',
      chartTab: 'رسم بياني',
    },
    visitorCounter: { label: 'زوار الموقع' },
  },
  zh: {
    ...EN,
    nav: {
      ...EN.nav,
      home: '首页',
      about: '关于我们',
      products: '产品',
      industries: '行业应用',
      capabilities: '生产能力',
      gsmChart: 'GSM 克重表',
      contact: '联系我们',
      search: '搜索',
      searchMobile: '搜索产品与 GSM',
      requestQuote: '获取报价',
      language: '语言',
      selectCountry: '国家与语言',
      searchCountry: '搜索国家或语言...',
      noCountryFound: '未找到匹配的国家',
      popularCountries: '常用国家',
      allCountries: '所有国家',
      exhibitions: '展会与活动',
      certifications: '资质认证',
      blog: '行业资讯',
      careers: '加入我们',
      compareAllGrades: '对比全部 8 种规格',
      exploreAllSectors: '浏览全部行业',
      requestSampleKit: '申请样品包',
      getIndustryQuote: '获取行业报价',
    },
    products: {
      ...EN.products,
      heading: '满足各类包装需求的精密硬纸板',
      viewDetails: '查看详情',
      compareAllSpecs: '对比全部规格 →',
      filters: {
        all: '全部 (8)',
        standard: '标准与双面',
        specialty: '食品级与黑色',
        converted: '纸杯垫',
      },
    },
    gsm: {
      ...EN.gsm,
      heading: 'GSM 克重表与打包规格',
      tableTab: '官方表格',
      chartTab: '可视化图表',
    },
    visitorCounter: { label: '网站访客' },
  },
  ja: {
    ...EN,
    nav: {
      ...EN.nav,
      home: 'ホーム',
      about: '会社情報',
      products: '製品',
      industries: '業界別',
      capabilities: '製造設備',
      gsmChart: 'GSM表',
      contact: 'お問い合わせ',
      search: '検索',
      searchMobile: '製品・GSMを検索',
      requestQuote: '見積依頼',
      language: '言語',
      selectCountry: '国と言語',
      searchCountry: '国名または言語を検索...',
      noCountryFound: '該当する国が見つかりません',
      popularCountries: '人気の国',
      allCountries: 'すべての国',
      exhibitions: '展示会・イベント',
      certifications: '認証・規格',
      blog: 'ブログ',
      careers: '採用情報',
      compareAllGrades: '全8グレードを比較',
      exploreAllSectors: '全分野を見る',
      requestSampleKit: 'サンプルキット請求',
      getIndustryQuote: '業界別見積依頼',
    },
    products: {
      ...EN.products,
      heading: 'あらゆるパッケージ要件に応える精密硬質ボード',
      viewDetails: '詳細を見る',
      compareAllSpecs: '全仕様を比較 →',
      filters: {
        all: 'すべて (8)',
        standard: '標準・デュプレックス',
        specialty: '食品グレード・黒',
        converted: 'コースター',
      },
    },
    gsm: {
      ...EN.gsm,
      heading: 'GSM表・梱包仕様',
      tableTab: '公式テーブル',
      chartTab: 'グラフ表示',
    },
    visitorCounter: { label: 'サイト訪問者数' },
  },
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  countryCode: string;
  country: CountryOption;
  setCountry: (code: string) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const VALID_LANGS: Language[] = ['en', 'hi', 'es', 'fr', 'de', 'ar', 'zh', 'ja'];

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
    if (saved && VALID_LANGS.includes(saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function getInitialCountry(): string {
  if (typeof window === 'undefined') return 'in';
  try {
    const saved = window.localStorage.getItem(COUNTRY_STORAGE_KEY);
    if (saved && COUNTRIES.some((c) => c.code === saved)) return saved;
  } catch {
    // Ignore storage errors
  }
  return 'in';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const [countryCode, setCountryCodeState] = useState<string>(getInitialCountry);

  const country = COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0];

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  };

  const setCountry = (code: string) => {
    const found = COUNTRIES.find((c) => c.code === code);
    if (!found) return;
    setCountryCodeState(found.code);
    try {
      window.localStorage.setItem(COUNTRY_STORAGE_KEY, found.code);
    } catch {
      // Ignore storage errors
    }
    // Keep user's Hindi preference when selecting India; otherwise map country to its language
    if (found.code !== 'in' || language !== 'hi') {
      setLanguage(found.lang);
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    applyDomLanguage(language);
  }, [language]);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        countryCode,
        country,
        setCountry,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
