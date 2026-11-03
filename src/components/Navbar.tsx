import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, ArrowUpRight, Mail, MapPin, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

interface NavbarProps {
  onOpenAssessment: () => void;
  onOpenLaunch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAssessment, onOpenLaunch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change & prevent body scroll when menu open
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const menuItems = [
    { num: '01', name: 'Home', path: '/', desc: 'Overview, process & asset status' },
    { num: '02', name: 'About Bellbray', path: '/about', desc: 'Philosophy, standards & local anchor' },
    { num: '03', name: 'Assets We Care For', path: '/assets', desc: 'Land, Residential, Commercial, Industrial' },
    { num: '04', name: 'How We Care', path: '/how-we-care', desc: 'The 6-stage operational discipline' },
    { num: '05', name: 'Services', path: '/services', desc: 'The 6 specialized asset management capabilities' },
    { num: '06', name: 'For Owners', path: '/for-owners', desc: 'NRI, overseas, and out-of-station solutions' },
    { num: '07', name: 'Levels of Care', path: '/portfolio-care', desc: 'Asset Watch, Care, Stewardship tiers' },
    { num: '08', name: 'Referral Partner Program', path: '/referral', desc: 'Refer asset owners & receive rewards' },
    { num: '09', name: 'Insights & Guides', path: '/insights', desc: 'Practical checklists & property preservation' },
    { num: '10', name: 'Contact & Hub', path: '/contact', desc: 'Tirupur operational headquarters' },
    { num: '11', name: 'Corporate Brochure (A4)', path: '/brochure', desc: 'Official 4-page print-ready executive profile' },
  ];

  return (
    <>
      {/* Sleek Top Utility Strip: Hidden on Mobile to keep mobile 100% clean and uncluttered */}
      <div className="hidden sm:block bg-neutral-950 text-[11px] text-neutral-300 py-1.5 px-4 sm:px-6 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse"></span>
            <span className="font-mono text-neutral-400 uppercase text-[11px]">HQ: TIRUPUR, TAMIL NADU</span>
            <span className="text-neutral-600">|</span>
            <span className="font-bold text-white text-[11px] tracking-wide">
              ALL OVER INDIA
            </span>
          </div>

          <div className="flex items-center gap-6 ml-auto">
            <a
              href={`mailto:${BELLBRAY_CONFIG.contact.email}`}
              className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#F5A623] transition-colors"
            >
              <Mail className="w-3 h-3 text-[#F5A623]" />
              <span>{BELLBRAY_CONFIG.contact.email}</span>
            </a>
            <a
              href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#F5A623] transition-colors font-mono"
            >
              <Phone className="w-3 h-3 text-[#F5A623]" />
              <span>{BELLBRAY_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-white transition-colors"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Menu Bar Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 bg-white ${
          isScrolled
            ? 'shadow-md border-b border-neutral-200/80 py-2.5 sm:py-3'
            : 'border-b border-neutral-200 py-3 sm:py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Authentic Logo - Proportionate, balanced, not overly big on desktop */}
          <BrandLogo variant="full" size="md" />

          {/* Quick Jump Links on Large Desktop */}
          <div className="hidden lg:flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-neutral-700">
            <NavLink
              to="/assets"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 ${
                  isActive ? 'text-[#E09618] font-bold' : ''
                }`
              }
            >
              Assets
            </NavLink>
            <NavLink
              to="/how-we-care"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 ${
                  isActive ? 'text-[#E09618] font-bold' : ''
                }`
              }
            >
              How We Care
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 ${
                  isActive ? 'text-[#E09618] font-bold' : ''
                }`
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/for-owners"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 ${
                  isActive ? 'text-[#E09618] font-bold' : ''
                }`
              }
            >
              For Owners
            </NavLink>
            <NavLink
              to="/referral"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 flex items-center gap-1 ${
                  isActive ? 'text-[#E09618] font-bold' : 'text-neutral-700'
                }`
              }
            >
              <Sparkles className="w-3 h-3 text-[#E09618]" />
              <span>Referral</span>
            </NavLink>
          </div>

          {/* Action CTAs + Menu Bar Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors uppercase tracking-wider font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>Talk to Us</span>
            </a>

            <button
              onClick={onOpenAssessment}
              className="hidden sm:flex px-3.5 py-1.5 text-xs font-extrabold text-black bg-[#F5A623] hover:bg-[#E09618] rounded-lg shadow-sm transition-all uppercase tracking-wider items-center gap-1.5 cursor-pointer hover:-translate-y-0.5"
            >
              <span>Assessment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Prominent MENU Bar Trigger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="w-4 h-4 text-[#F5A623]" /> : <Menu className="w-4 h-4 text-[#F5A623]" />}
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Modern Slide-out Corporate Menu Drawer Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300 border-l border-neutral-200">
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
              <BrandLogo variant="full" size="sm" />
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-lg bg-neutral-200 hover:bg-neutral-300 text-neutral-900 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>

            {/* Menu Links */}
            <div className="p-5 sm:p-8 space-y-1">
              <div className="text-[10px] font-mono text-[#E09618] uppercase font-bold tracking-widest mb-3">
                Directory & Navigation
              </div>

              {menuItems.map((item) => (
                <NavLink
                  key={item.num}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-baseline justify-between p-2.5 sm:p-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-neutral-100 text-neutral-950 font-bold border-l-4 border-[#F5A623]'
                        : 'text-neutral-700 hover:bg-neutral-50 hover:text-black'
                    }`
                  }
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-mono font-bold text-[#E09618]">
                      {item.num}
                    </span>
                    <div>
                      <div className="text-base sm:text-lg font-bold font-display">
                        {item.name}
                      </div>
                      <div className="text-xs text-neutral-500 font-normal">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-[#F5A623] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </NavLink>
              ))}
            </div>

            {/* Drawer Footer Information */}
            <div className="p-5 sm:p-7 bg-neutral-950 text-white space-y-4">
              <div className="text-xs font-mono uppercase text-[#F5A623] tracking-wider font-bold">
                YOUR ASSET. OUR CARE.
              </div>
              <div className="space-y-1.5 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F5A623]" />
                  <span>HQ: Tirupur, Tamil Nadu — Operating All Over India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#F5A623]" />
                  <a href={`mailto:${BELLBRAY_CONFIG.contact.email}`} className="hover:text-white">
                    {BELLBRAY_CONFIG.contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 font-mono">
                  <Phone className="w-3.5 h-3.5 text-[#F5A623]" />
                  <a href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                    {BELLBRAY_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAssessment();
                  }}
                  className="w-full py-3 rounded-xl bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  Request an Asset Assessment
                </button>

                {onOpenLaunch && (
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenLaunch();
                    }}
                    className="w-full py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-[#F5A623] text-[#F5A623] font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer font-mono"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Launch Ceremony Mode</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
