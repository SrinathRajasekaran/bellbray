import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AssessmentModal } from './components/AssessmentModal';
import { MobileQuickBar } from './components/MobileQuickBar';
import { LaunchScreen } from './components/LaunchScreen';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AssetsPage } from './pages/AssetsPage';
import { HowWeCarePage } from './pages/HowWeCarePage';
import { ServicesPage } from './pages/ServicesPage';
import { ForOwnersPage } from './pages/ForOwnersPage';
import { PortfolioCarePage } from './pages/PortfolioCarePage';
import { ReferralPage } from './pages/ReferralPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';
import { BrochurePage } from './pages/BrochurePage';

// Helper to scroll to top whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [selectedAssetType, setSelectedAssetType] = useState<string>('');

  // Ceremonial Launch Screen State:
  // Shows by default on first visit, or when visiting /launch or ?launch=1
  const [isLaunchOpen, setIsLaunchOpen] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      (window.location.search.includes('launch') ||
        window.location.hash.includes('launch') ||
        window.location.pathname === '/launch')
    ) {
      return true;
    }
    return sessionStorage.getItem('bellbray_launched') !== 'true';
  });

  // Watch for /launch route or query change
  useEffect(() => {
    if (location.pathname === '/launch' || location.search.includes('launch')) {
      setIsLaunchOpen(true);
    }
  }, [location.pathname, location.search]);

  const handleCloseLaunch = () => {
    sessionStorage.setItem('bellbray_launched', 'true');
    setIsLaunchOpen(false);
  };

  const handleOpenLaunch = () => {
    setIsLaunchOpen(true);
  };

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
      <Navbar
        onOpenAssessment={() => handleOpenAssessment()}
        onOpenLaunch={handleOpenLaunch}
      />

      {/* Page Routes */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/launch" element={<HomePage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/about" element={<AboutPage onOpenAssessment={() => handleOpenAssessment()} />} />
          <Route path="/assets" element={<AssetsPage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/how-we-care" element={<HowWeCarePage onOpenAssessment={() => handleOpenAssessment()} />} />
          <Route path="/services" element={<ServicesPage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/for-owners" element={<ForOwnersPage onOpenAssessment={() => handleOpenAssessment()} />} />
          <Route path="/portfolio-care" element={<PortfolioCarePage onOpenAssessment={handleOpenAssessment} />} />
          <Route path="/referral" element={<ReferralPage />} />
          <Route path="/insights" element={<InsightsPage onOpenAssessment={() => handleOpenAssessment()} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage onOpenAssessment={handleOpenAssessment} />} />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer onOpenLaunch={handleOpenLaunch} />

      {/* Dedicated Mobile Quick Action Bar (iPhone & Mobile Optimized) */}
      <MobileQuickBar onOpenAssessment={() => handleOpenAssessment()} />

      {/* Asset Assessment Modal */}
      <AssessmentModal
        isOpen={isAssessmentOpen}
        onClose={() => setIsAssessmentOpen(false)}
        preselectedAssetType={selectedAssetType}
      />

      {/* VIP Chief Guest Inauguration Launch Screen */}
      <LaunchScreen isOpen={isLaunchOpen} onClose={handleCloseLaunch} />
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
