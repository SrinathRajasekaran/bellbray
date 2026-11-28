import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, ArrowUpRight, Mail, MapPin, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

interface NavbarProps {
  onOpenAssessment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAssessment }) => {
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

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const menuItems = [
    { num: '01', name: 'Home', path: '/', desc: 'Overview, care model & live assets' },
    { num: '02', name: 'Our Portfolio', path: '/portfolio', desc: '10+ properties we currently care for' },
    { num: '03', name: 'Assets We Care For', path: '/assets', desc: 'Land, Homes, Commercial, Industrial & Rentals' },
    { num: '04', name: 'Services & Care', path: '/services', desc: '6 services, 6-step process & 4 care plans' },
    { num: '05', name: 'About & For Owners', path: '/about', desc: 'Our standards, Tirupur HQ, NRI care & FAQ' },
    { num: '06', name: 'Referral Program', path: '/referral', desc: 'Refer property owners & earn rewards' },
    { num: '07', name: 'Contact', path: '/contact', desc: 'Tirupur headquarters & India support desk' },
  ];

  return (
    <>
      {/* Top Utility Strip */}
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

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 bg-white ${
          isScrolled
            ? 'shadow-md border-b border-neutral-200/80 py-2.5 sm:py-3'
            : 'border-b border-neutral-200 py-3 sm:py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <BrandLogo variant="full" size="md" />

          {/* Streamlined Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-xs font-subheading font-semibold uppercase tracking-wider text-neutral-700">
            <NavLink
              to="/portfolio"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 ${
                  isActive ? 'text-[#E09618] font-bold' : ''
                }`
              }
            >
              Portfolio
            </NavLink>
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
              to="/services"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 ${
                  isActive ? 'text-[#E09618] font-bold' : ''
                }`
              }
            >
              Services & Care
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 ${
                  isActive ? 'text-[#E09618] font-bold' : ''
                }`
              }
            >
              About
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
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md transition-colors hover:text-black hover:bg-neutral-100 ${
                  isActive ? 'text-[#E09618] font-bold' : ''
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Action CTAs + Menu Drawer Trigger */}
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
              className="hidden sm:flex px-3.5 py-1.5 text-xs font-subheading font-bold text-black bg-[#F5A623] hover:bg-[#E09618] rounded-lg shadow-sm transition-all uppercase tracking-wider items-center gap-1.5 cursor-pointer hover:-translate-y-0.5"
            >
              <span>Assessment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white font-subheading font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X className="w-4 h-4 text-[#F5A623]" /> : <Menu className="w-4 h-4 text-[#F5A623]" />}
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Corporate Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-neutral-200">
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

            <div className="p-5 sm:p-8 space-y-1.5 flex-1">
              <div className="text-[10px] font-mono text-[#E09618] uppercase font-bold tracking-widest mb-3">
                Navigation
              </div>

              {menuItems.map((item) => (
                <NavLink
                  key={item.num}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `group flex items-baseline justify-between p-3 rounded-xl transition-all ${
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
                      <div className="text-base sm:text-lg font-bold font-subheading">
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

              {/* Secondary Resources Row */}
              <div className="pt-5 mt-4 border-t border-neutral-200 flex flex-wrap items-center gap-3 text-xs">
                <Link
                  to="/brochure"
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold transition-colors"
                >
                  Corporate Brochure (A4) →
                </Link>
                <Link
                  to="/insights"
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold transition-colors"
                >
                  Owner Guides →
                </Link>
              </div>
            </div>

            <div className="p-5 sm:p-7 bg-neutral-950 text-white space-y-4">
              <div className="text-xs font-mono uppercase text-[#F5A623] tracking-wider font-bold">
                YOUR ASSET. OUR CARE.
              </div>
              <div className="space-y-1.5 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F5A623]" />
                  <span>HQ: Tirupur, Tamil Nadu | Operating All Over India</span>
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

              <div className="pt-2">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenAssessment();
                  }}
                  className="w-full py-3 rounded-xl bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  Request an Asset Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
