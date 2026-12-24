/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AboutSustainabilitySection } from './components/AboutSustainabilitySection';
import { BlogDetailPage } from './components/BlogDetailPage';
import { BlogPage } from './components/BlogPage';
import { BoardVisualizer3D } from './components/BoardVisualizer3D';
import { CapabilitiesAndIndustries } from './components/CapabilitiesAndIndustries';
import { CapabilitiesPage } from './components/CapabilitiesPage';
import { CareersPage } from './components/CareersPage';
import { CertificationsPage } from './components/CertificationsPage';
import { ContactPage } from './components/ContactPage';
import { ExhibitionsPage } from './components/ExhibitionsPage';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GlobalReachVideoSection } from './components/GlobalReachVideoSection';
import { GsmChartPage } from './components/GsmChartPage';
import { HeroSection } from './components/HeroSection';
import { IndustriesPage } from './components/IndustriesPage';
import { Navbar, RoutePath } from './components/Navbar';
import { PageLoadingBar } from './components/PageLoadingBar';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ProductsDirectoryPage } from './components/ProductsDirectoryPage';
import { QuoteContactSection } from './components/QuoteContactSection';
import { QuoteModal } from './components/QuoteModal';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ShowcaseBanners } from './components/ShowcaseBanners';
import { SitePreloader } from './components/SitePreloader';
import { BLOG_POSTS } from './data/blogData';
import { BOARD_GRADES, BUYER_FAQS, COMPANY_INFO } from './data/companyData';
import { applyRouteSeo } from './utils/seo';
import { scheduleVisitTracking } from './utils/visitorTracker';

function normalizePath(): string {
  if (typeof window === 'undefined') return '/';
  const hashMatch = window.location.hash.match(/^#(\/.*)$/);
  if (hashMatch) return hashMatch[1];
  const raw = window.location.pathname.replace(/\/+$/, '');
  return raw || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(normalizePath);
  const [selectedGradeId, setSelectedGradeId] = useState<string>(BOARD_GRADES[0].id);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [searchFocusSignal, setSearchFocusSignal] = useState(0);
  const [quotePreset, setQuotePreset] = useState<{
    gradeName?: string;
    thickness?: number;
  }>({});

  // Support browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath());
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  // Track unique visitors across the entire website after initial paint
  useEffect(() => {
    return scheduleVisitTracking();
  }, []);

  // Global keyboard shortcut (Ctrl+K / Cmd+K) focuses the inline navbar search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchFocusSignal((prev) => prev + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (path: RoutePath) => {
    const [basePath, hashFragment] = path.split('#');
    const targetPath = basePath || '/';
    if (targetPath !== currentPath) {
      window.history.pushState(null, '', path);
      setCurrentPath(targetPath);
    } else if (hashFragment) {
      window.history.pushState(null, '', path);
    }
    const productMatch = targetPath.match(/^\/products\/([a-z0-9-]+)$/i);
    if (productMatch) {
      setSelectedGradeId(productMatch[1]);
    }
    if (hashFragment) {
      window.setTimeout(() => {
        const el = document.getElementById(hashFragment);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Determine matched page
  const productMatch = currentPath.match(/^\/products\/([a-z0-9-]+)$/i);
  const matchedProduct = productMatch
    ? BOARD_GRADES.find((g) => g.id === productMatch[1]) ?? null
    : null;

  const blogMatch = currentPath.match(/^\/blog\/([a-z0-9-]+)$/i);
  const matchedPost = blogMatch
    ? BLOG_POSTS.find((p) => p.id === blogMatch[1]) ?? null
    : null;

  // Dynamic SEO metadata + Schema.org JSON-LD per page
  useEffect(() => {
    const origin = window.location.origin;

    if (matchedPost) {
      applyRouteSeo({
        title: `${matchedPost.title} | Accurate Multilayer Blog`,
        description: matchedPost.excerpt,
        path: `/blog/${matchedPost.id}`,
        ogImage: matchedPost.image,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: matchedPost.title,
          description: matchedPost.excerpt,
          image: `${origin}${matchedPost.image}`,
          author: { '@type': 'Organization', name: matchedPost.author },
          publisher: { '@type': 'Organization', name: COMPANY_INFO.legalName },
        },
      });
      return;
    }

    if (matchedProduct) {
      applyRouteSeo({
        title: `${matchedProduct.name} (${matchedProduct.thicknessRange}) | Accurate Multilayer`,
        description: `${matchedProduct.name} — ${matchedProduct.tagline}. Caliper ${matchedProduct.thicknessRange}, ${matchedProduct.gsmRange}. FSC certified, Greater Noida mill supply.`,
        path: `/products/${matchedProduct.id}`,
        ogImage: matchedProduct.image,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: matchedProduct.name,
                  item: `${origin}/products/${matchedProduct.id}`,
                },
              ],
            },
            {
              '@type': 'Product',
              name: matchedProduct.name,
              description: matchedProduct.description,
              image: `${origin}${matchedProduct.image}`,
              brand: { '@type': 'Brand', name: COMPANY_INFO.legalName },
              category: matchedProduct.categoryLabel,
            },
          ],
        },
      });
      return;
    }

    if (currentPath === '/products') {
      applyRouteSeo({
        title: 'Rigid Board Products & Specs | Accurate Multilayer Papers',
        description:
          'Compare all 8 FSC-certified multilayer rigid board grades: Grey/Grey, White/Grey, PE Food Grade, Black/Grey, Duplex, Kraft, and Rigid Coasters.',
        path: '/products',
        ogImage: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Accurate Multilayer Rigid Board Catalog',
          url: `${origin}/products`,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: BOARD_GRADES.map((g, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: g.name,
              url: `${origin}/products/${g.id}`,
            })),
          },
        },
      });
      return;
    }

    if (currentPath === '/industries') {
      applyRouteSeo({
        title: 'Industries We Serve | Accurate Multilayer Papers LLP',
        description:
          'FSC-certified rigid paperboards for luxury packaging, mobile boxes, food-grade confectionery, bookbinding, board games, and hospitality coasters.',
        path: '/industries',
        ogImage: '/src/assets/images/banner_hero_luxury_packaging_1797837276838.jpg',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Industries Served by Accurate Multilayer Papers LLP',
          url: `${origin}/industries`,
        },
      });
      return;
    }

    if (currentPath === '/capabilities') {
      applyRouteSeo({
        title: 'Manufacturing Plant & Quality Lab | Accurate Multilayer',
        description:
          '1,500–2,000 MT monthly capacity in Greater Noida. Automated lamination, ±0.05 mm thickness tolerance, custom rotary sheeting & shrink-wrap dispatch.',
        path: '/capabilities',
        ogImage: '/src/assets/images/quality_testing_lab_1797675860266.jpg',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: BUYER_FAQS.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      });
      return;
    }

    if (currentPath === '/gsm-chart') {
      applyRouteSeo({
        title: 'Rigid Board GSM Chart & Bundle Packaging | Accurate Multilayer',
        description:
          'Official thickness-to-GSM chart (1.0 mm to 4.0 mm) for Grey/Grey, Grey/White, Grey/PE, and Grey/Black rigid boards with shrink-wrap bundle sheet counts and ±3% tolerance.',
        path: '/gsm-chart',
        ogImage: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: 'Accurate Multilayer Rigid Board GSM Chart',
          url: `${origin}/gsm-chart`,
        },
      });
      return;
    }

    if (currentPath === '/exhibitions') {
      applyRouteSeo({
        title: 'Exhibitions & Events | Accurate Multilayer Papers LLP',
        description:
          'Meet Accurate Multilayer Papers at Paperex, PrintPack India, PackPlus, and private Greater Noida plant briefings.',
        path: '/exhibitions',
        ogImage: '/src/assets/images/banner_hero_kappa_showcase_1797837279104.jpg',
      });
      return;
    }

    if (currentPath === '/certifications') {
      applyRouteSeo({
        title: 'Certifications & FSC™ Certificate | Accurate Multilayer Papers LLP',
        description:
          'View Accurate Multilayer Papers LLP official FSC Chain of Custody certificate (SCS-COC-006596, FSC-C145729), ISO 9001:2015, and RoHS compliance standards.',
        path: '/certifications',
        ogImage: '/assets/certifications/fsc-certificate.jpg',
      });
      return;
    }

    if (currentPath === '/blog') {
      applyRouteSeo({
        title: 'Blog & Packaging Insights | Accurate Multilayer Papers LLP',
        description:
          'Technical guides on rigid kappa board thickness, moisture balance, PE food-grade barriers, and FSC-certified recycling.',
        path: '/blog',
        ogImage: '/src/assets/images/banner_hero_eco_sustainability_1797837278482.jpg',
      });
      return;
    }

    if (currentPath === '/careers') {
      applyRouteSeo({
        title: 'Careers | Accurate Multilayer Papers LLP',
        description:
          'Join our automated rigid board manufacturing, quality engineering, logistics, and B2B sales teams in Greater Noida and Delhi NCR.',
        path: '/careers',
        ogImage: '/src/assets/images/manufacturing_plant_facility_1797426874296.jpg',
      });
      return;
    }

    if (currentPath === '/about') {
      applyRouteSeo({
        title: 'About & Sustainability (Est. 2015) | Accurate Multilayer',
        description:
          "North India's first rigid board plant operating on a zero-pollution Waste to Wealth model. Explore our vision, mission, and FSC-certified recycling.",
        path: '/about',
        ogImage: '/src/assets/images/recycled_pulp_sustainability_1797675860012.jpg',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Accurate Multilayer Papers LLP',
          url: `${origin}/about`,
        },
      });
      return;
    }

    if (currentPath === '/contact') {
      applyRouteSeo({
        title: 'Contact & Request Quote | Accurate Multilayer Papers LLP',
        description:
          'Request rigid board quotes, custom sizes, or swatch sample kits from our Greater Noida plant and New Delhi office. Fast B2B mill pricing.',
        path: '/contact',
        ogImage: '/src/assets/images/palletized_shrink_dispatch_1797675861953.jpg',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: COMPANY_INFO.legalName,
          telephone: '+91-8010966939',
          email: 'info@accuratemultilayer.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Plot No. 47, Ecotech Extension-1',
            addressLocality: 'Greater Noida',
            addressRegion: 'Uttar Pradesh',
            postalCode: '201308',
            addressCountry: 'IN',
          },
        },
      });
      return;
    }

    // Home Page SEO
    applyRouteSeo({
      title: 'Accurate Multilayer Papers LLP – Eco-Friendly Rigid Boards',
      description:
        "North India's pioneer manufacturer of 100% recycled rigid boards, kappa boards, PE food-grade boards, and rigid coasters. Explore 3D specs & request quotes.",
      path: '/',
      ogImage: '/src/assets/images/banner_hero_kappa_showcase_1797837279104.jpg',
    });
  }, [currentPath, matchedProduct, matchedPost]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInspectIn3D = (gradeId: string) => {
    setSelectedGradeId(gradeId);
    scrollToSection('visualizer');
  };

  const openQuoteModal = (gradeName?: string, thicknessMm?: number) => {
    if (gradeName || thicknessMm) {
      setQuotePreset({ gradeName, thickness: thicknessMm });
    }
    setQuoteModalOpen(true);
  };

  const handleRequestSampleQuote = (gradeName: string, thicknessMm: number) => {
    openQuoteModal(gradeName, thicknessMm);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#1A1D1B]">
      <SitePreloader />
      <PageLoadingBar routeKey={currentPath} />
      <ScrollProgressBar />
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenQuoteModal={() => openQuoteModal()}
        searchFocusSignal={searchFocusSignal}
      />

      <main
        className={`flex-1 ${
          currentPath === '/' ||
          currentPath === '/industries' ||
          currentPath === '/capabilities' ||
          currentPath === '/contact' ||
          currentPath === '/gsm-chart' ||
          currentPath === '/exhibitions' ||
          currentPath === '/certifications' ||
          currentPath === '/blog' ||
          currentPath.startsWith('/blog/') ||
          currentPath === '/careers'
            ? ''
            : 'pt-[80px] lg:pt-[98px]'
        }`}
      >
        {matchedProduct ? (
          <ProductDetailPage
            grade={matchedProduct}
            onBackHome={() => navigate('/')}
            onOpenProductsDirectory={() => navigate('/products')}
            onSelectProductPage={(id) => navigate(`/products/${id}`)}
            onRequestQuote={openQuoteModal}
          />
        ) : currentPath === '/products' ? (
          <ProductsDirectoryPage
            onBackHome={() => navigate('/')}
            onOpenProductPage={(id) => navigate(`/products/${id}`)}
            onOpenContactPage={() => navigate('/contact')}
          />
        ) : currentPath === '/industries' ? (
          <IndustriesPage
            onBackHome={() => navigate('/')}
            onOpenProductPage={(id) => navigate(`/products/${id}`)}
            onRequestQuote={(gradeName) => openQuoteModal(gradeName)}
          />
        ) : currentPath === '/capabilities' ? (
          <CapabilitiesPage
            onBackHome={() => navigate('/')}
            onOpenContactPage={() => navigate('/contact')}
          />
        ) : currentPath === '/gsm-chart' ? (
          <GsmChartPage
            onBackHome={() => navigate('/')}
            onOpenProductsDirectory={() => navigate('/products')}
            onRequestQuote={openQuoteModal}
          />
        ) : currentPath === '/exhibitions' ? (
          <ExhibitionsPage
            onBackHome={() => navigate('/')}
            onRequestQuote={() => openQuoteModal()}
          />
        ) : currentPath === '/certifications' ? (
          <CertificationsPage
            onBackHome={() => navigate('/')}
            onOpenContactPage={() => navigate('/contact')}
            onRequestQuote={() => openQuoteModal()}
          />
        ) : matchedPost ? (
          <BlogDetailPage
            post={matchedPost}
            onBackHome={() => navigate('/')}
            onBackToBlog={() => navigate('/blog')}
            onOpenPost={(postId) => navigate(`/blog/${postId}`)}
            onOpenProduct={(gradeId) => navigate(`/products/${gradeId}`)}
            onNavigateGsm={() => navigate('/gsm-chart')}
            onRequestQuote={(gradeName) => openQuoteModal(gradeName)}
          />
        ) : currentPath === '/blog' ? (
          <BlogPage
            onBackHome={() => navigate('/')}
            onNavigateGsm={() => navigate('/gsm-chart')}
            onOpenPost={(postId) => navigate(`/blog/${postId}`)}
          />
        ) : currentPath === '/careers' ? (
          <CareersPage onBackHome={() => navigate('/')} />
        ) : currentPath === '/about' ? (
          <AboutPage
            onBackHome={() => navigate('/')}
            onOpenProductsDirectory={() => navigate('/products')}
            onOpenContactPage={() => navigate('/contact')}
          />
        ) : currentPath === '/contact' ? (
          <ContactPage
            onBackHome={() => navigate('/')}
            preselectedGradeName={quotePreset.gradeName}
            preselectedThickness={quotePreset.thickness}
          />
        ) : (
          <>
            <HeroSection
              onExplore3D={() => scrollToSection('visualizer')}
              onRequestQuote={() => openQuoteModal()}
              onNavigate={navigate}
            />

            <ProductCatalogSection
              selectedGradeId={selectedGradeId}
              onInspectIn3D={handleInspectIn3D}
              onOpenProductPage={(id) => navigate(`/products/${id}`)}
              onViewAllProducts={() => navigate('/products')}
            />

            <ShowcaseBanners onNavigate={navigate} />

            <BoardVisualizer3D
              selectedGradeId={selectedGradeId}
              onSelectGrade={setSelectedGradeId}
              onRequestSampleQuote={handleRequestSampleQuote}
            />

            <CapabilitiesAndIndustries
              onOpenCapabilitiesPage={() => navigate('/capabilities')}
              onOpenIndustriesPage={() => navigate('/industries')}
              onOpenProductPage={(id) => navigate(`/products/${id}`)}
            />

            <AboutSustainabilitySection onOpenAboutPage={() => navigate('/about')} />

            <GlobalReachVideoSection onRequestQuote={() => openQuoteModal()} />

            <QuoteContactSection
              preselectedGradeName={quotePreset.gradeName}
              preselectedThickness={quotePreset.thickness}
            />
          </>
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenQuoteModal={() => openQuoteModal()}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        preselectedGradeName={quotePreset.gradeName}
        preselectedThickness={quotePreset.thickness}
      />

      <FloatingWhatsApp />
    </div>
  );
}
