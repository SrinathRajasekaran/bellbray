import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AssessmentModal } from './components/AssessmentModal';
import { MobileQuickBar } from './components/MobileQuickBar';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { AssetsPage } from './pages/AssetsPage';
import { ServicesPage } from './pages/ServicesPage';
import { ReferralPage } from './pages/ReferralPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';
import { BrochurePage } from './pages/BrochurePage';

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'BELLBRAY | Asset Care Management for Farmland, Rentals & NRI Homes in India',
    description:
      'Owner-first Asset Care Management across India, not property brokerage. Regular site visits, farmland care, NRI home construction checks, and rental property care.',
  },
  '/portfolio': {
    title: 'Our Portfolio | 10+ Active Assets Under Care | BELLBRAY',
    description:
      'Explore real properties currently cared for by Bellbray: coconut and paddy farmland, multi-unit rental homes, and NRI home construction in Tamil Nadu.',
  },
  '/assets': {
    title: 'Assets We Care For | Farmland, Rental, NRI Homes & Commercial | BELLBRAY',
    description:
      'See how Bellbray Asset Care Management looks after farmland, residential villas, rental units, commercial buildings, and industrial sheds across India.',
  },
  '/services': {
    title: 'Services & Care Plans | 6-Step Process & 4 Care Tiers | BELLBRAY',
    description:
      'Explore Bellbray services: GPS-verified site visits, NRI construction checks, repair supervision, rental care, and 4 clear care levels.',
  },
  '/about': {
    title: 'About BELLBRAY | Owner-First Asset Care Management & NRI Solutions',
    description:
      'Headquartered in Tirupur, Tamil Nadu and operating across India. Learn why Bellbray is a dedicated Asset Care Management partner, not a real estate broker.',
  },
  '/referral': {
    title: 'Referral Partner Program | BELLBRAY Asset Care Management',
    description:
      'Refer NRI families or property owners across India to Bellbray Asset Care Management and earn referral appreciation.',
  },
  '/contact': {
    title: 'Contact BELLBRAY | Tirupur HQ & Pan-India Asset Care Desk',
    description:
      'Connect with Bellbray Asset Care Management in Tirupur, Tamil Nadu for property assessments across India.',
  },
  '/insights': {
    title: 'Owner Guides & Checklists | BELLBRAY Asset Care Management',
    description:
      'Practical checklists and guides on farmland protection, NRI property care, and monsoon preparation from Bellbray.',
  },
  '/brochure': {
    title: 'Corporate Brochure (A4) | BELLBRAY Asset Care Management',
    description:
      'Printable 4-page company profile for Bellbray Asset Care Management.',
  },
};

// Scroll to hash anchor if present, update route SEO metadata, otherwise scroll to top
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://bellbray.com${pathname === '/' ? '/' : pathname}`);
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [selectedAssetType, setSelectedAssetType] = useState<string>('');

  const handleOpenAssessment = (assetType?: string) => {
    setSelectedAssetType(assetType || '');
    setIsAssessmentOpen(true);
  };

  // Dedicated Standalone A4 Print View: Does not disturb the core website
  if (location.pathname === '/brochure') {
    return <BrochurePage />;
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans selection:bg-[#F5A623] selection:text-black pb-16 md:pb-0">
      <ScrollToTop />

      {/* Navigation Menu Bar */}
      <Navbar onOpenAssessment={() => handleOpenAssessment()} />

      {/* Streamlined 6 Core Pages + Secondary Resources + Legacy Redirects */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/portfolio" element={<PortfolioPage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/assets" element={<AssetsPage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/services" element={<ServicesPage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/about" element={<AboutPage onOpenAssessment={() => handleOpenAssessment()} />} />
          <Route path="/referral" element={<ReferralPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/insights" element={<InsightsPage onOpenAssessment={() => handleOpenAssessment()} />} />

          {/* Preserve legacy URLs via clean redirects */}
          <Route path="/how-we-care" element={<Navigate to="/services#process" replace />} />
          <Route path="/portfolio-care" element={<Navigate to="/services#levels" replace />} />
          <Route path="/for-owners" element={<Navigate to="/about#owners" replace />} />
          <Route path="*" element={<HomePage onOpenAssessment={handleOpenAssessment} />} />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Dedicated Mobile Quick Action Bar (iPhone & Mobile Optimized) */}
      <MobileQuickBar onOpenAssessment={() => handleOpenAssessment()} />

      {/* Asset Assessment Modal */}
      <AssessmentModal
        isOpen={isAssessmentOpen}
        onClose={() => setIsAssessmentOpen(false)}
        preselectedAssetType={selectedAssetType}
      />
    </div>
  );
}

export function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
