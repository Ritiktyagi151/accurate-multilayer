/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AboutSustainabilitySection } from './components/AboutSustainabilitySection';
import { BoardVisualizer3D } from './components/BoardVisualizer3D';
import { CapabilitiesAndIndustries } from './components/CapabilitiesAndIndustries';
import { CapabilitiesPage } from './components/CapabilitiesPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, RoutePath } from './components/Navbar';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ProductsDirectoryPage } from './components/ProductsDirectoryPage';
import { QuoteContactSection } from './components/QuoteContactSection';
import { ShowcaseBanners } from './components/ShowcaseBanners';
import { BOARD_GRADES, BUYER_FAQS, COMPANY_INFO } from './data/companyData';
import { applyRouteSeo } from './utils/seo';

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

  const navigate = (path: RoutePath) => {
    if (path !== currentPath) {
      window.history.pushState(null, '', path);
      setCurrentPath(path);
    }
    const productMatch = path.match(/^\/products\/([a-z0-9-]+)$/i);
    if (productMatch) {
      setSelectedGradeId(productMatch[1]);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Determine matched page
  const productMatch = currentPath.match(/^\/products\/([a-z0-9-]+)$/i);
  const matchedProduct = productMatch
    ? BOARD_GRADES.find((g) => g.id === productMatch[1]) ?? null
    : null;

  // Dynamic SEO metadata + Schema.org JSON-LD per page
  useEffect(() => {
    const origin = window.location.origin;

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
  }, [currentPath, matchedProduct]);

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

  const handleRequestSampleQuote = (gradeName: string, thicknessMm: number) => {
    setQuotePreset({ gradeName, thickness: thicknessMm });
    navigate('/contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#1A1D1B]">
      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {matchedProduct ? (
          <ProductDetailPage
            grade={matchedProduct}
            onBackHome={() => navigate('/')}
            onOpenProductsDirectory={() => navigate('/products')}
            onSelectProductPage={(id) => navigate(`/products/${id}`)}
          />
        ) : currentPath === '/products' ? (
          <ProductsDirectoryPage
            onBackHome={() => navigate('/')}
            onOpenProductPage={(id) => navigate(`/products/${id}`)}
            onOpenContactPage={() => navigate('/contact')}
          />
        ) : currentPath === '/capabilities' ? (
          <CapabilitiesPage
            onBackHome={() => navigate('/')}
            onOpenContactPage={() => navigate('/contact')}
          />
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
              onRequestQuote={() => navigate('/contact')}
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
            />

            <AboutSustainabilitySection onOpenAboutPage={() => navigate('/about')} />

            <QuoteContactSection
              preselectedGradeName={quotePreset.gradeName}
              preselectedThickness={quotePreset.thickness}
            />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
