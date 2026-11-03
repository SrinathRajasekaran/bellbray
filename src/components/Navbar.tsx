import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

interface NavbarProps {
  onOpenAssessment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAssessment }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Assets We Care For', path: '/assets' },
    { name: 'How We Care', path: '/how-we-care' },
    { name: 'Services', path: '/services' },
    { name: 'For Owners', path: '/for-owners' },
    { name: 'Portfolio Care', path: '/portfolio-care' },
    { name: 'Insights', path: '/insights' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Institutional Top Bar */}
      <div className="bg-[#050505] border-b border-neutral-800/80 text-[11px] text-neutral-400 py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-neutral-300 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse"></span>
              REGIONAL OPERATING HUB:
            </span>
            <span className="font-semibold text-white tracking-wide">
              Avinashi · Tirupur · Coimbatore, Tamil Nadu
            </span>
          </div>

          <div className="flex items-center gap-5 ml-auto">
            <a
              href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#F5A623] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#F5A623]" />
              <span className="font-mono">{BELLBRAY_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#25D366] hover:text-white transition-colors"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-neutral-800/90 shadow-xl shadow-black/40 py-3'
            : 'bg-[#0A0A0A] border-b border-neutral-800/50 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <BrandLogo variant="full" />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors rounded-md ${
                    isActive
                      ? 'text-[#F5A623] bg-neutral-900/90 border border-neutral-800'
                      : 'text-neutral-300 hover:text-white hover:bg-neutral-900/50'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              className="px-3.5 py-2 text-xs font-bold text-neutral-200 hover:text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 rounded-md transition-all uppercase tracking-wider flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-[#F5A623]" />
              <span>Talk to Bellbray</span>
            </a>

            <button
              onClick={onOpenAssessment}
              className="px-4 py-2 text-xs font-extrabold text-black bg-[#F5A623] hover:bg-[#E09618] rounded-md shadow-md shadow-[#F5A623]/20 transition-all uppercase tracking-wider flex items-center gap-1.5 cursor-pointer hover:-translate-y-0.5"
            >
              <span>Request Assessment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-neutral-300 hover:text-white hover:bg-neutral-900 rounded-md"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0D0D0D] border-b border-neutral-800 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-4 border-b border-neutral-800">
              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-2 text-xs font-bold tracking-wider uppercase rounded-md transition-colors ${
                      isActive
                        ? 'text-[#F5A623] bg-neutral-900 border border-neutral-800'
                        : 'text-neutral-300 hover:text-white hover:bg-neutral-900/60'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                className="w-full text-center px-4 py-2.5 text-xs font-bold text-white bg-neutral-900 border border-neutral-700 rounded-md uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#F5A623]" />
                <span>Call {BELLBRAY_CONFIG.contact.phoneDisplay}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAssessment();
                }}
                className="w-full px-4 py-2.5 text-xs font-extrabold text-black bg-[#F5A623] hover:bg-[#E09618] rounded-md uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Asset Assessment</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
