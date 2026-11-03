import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

interface FooterProps {
  onOpenLaunch?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLaunch }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 text-xs border-t border-neutral-800">
      {/* Top Banner Statement */}
      <div className="bg-neutral-900 border-b border-neutral-800/80 py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-[#F5A623] font-mono text-xs uppercase tracking-widest font-bold">
              Core Brand Statement
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight">
              YOUR ASSET. <span className="text-[#F5A623]">OUR CARE.</span>
            </h3>
            <p className="text-neutral-300 text-sm">
              We don't just manage properties. We care for assets. Trusted local stewardship for property owners, overseas families, and real estate investors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              className="px-5 py-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors font-mono"
            >
              <Phone className="w-4 h-4 text-[#F5A623]" />
              <span>{BELLBRAY_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: Brand Info */}
        <div className="space-y-4">
          <div className="bg-white p-2 rounded-lg inline-block">
            <BrandLogo variant="full" size="sm" />
          </div>
          <p className="text-neutral-400 text-xs leading-relaxed">
            Professional asset care management connecting property owners with their assets through structured inspections, maintenance coordination, and transparent reporting.
          </p>
          <div className="space-y-2 pt-2 text-neutral-300">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#F5A623] flex-shrink-0 mt-0.5" />
              <span>{BELLBRAY_CONFIG.contact.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
              <a href={`mailto:${BELLBRAY_CONFIG.contact.email}`} className="hover:text-white transition-colors">
                {BELLBRAY_CONFIG.contact.email}
              </a>
            </div>
            <div className="flex items-center gap-2 font-mono">
              <Phone className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
              <a href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                {BELLBRAY_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div className="space-y-3">
          <div className="text-white font-bold text-xs uppercase tracking-wider font-display">
            Navigation
          </div>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-[#F5A623] transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-[#F5A623] transition-colors">About Bellbray</Link></li>
            <li><Link to="/assets" className="hover:text-[#F5A623] transition-colors">Assets We Care For</Link></li>
            <li><Link to="/how-we-care" className="hover:text-[#F5A623] transition-colors">How We Care</Link></li>
            <li><Link to="/services" className="hover:text-[#F5A623] transition-colors">Services Architecture</Link></li>
            <li><Link to="/for-owners" className="hover:text-[#F5A623] transition-colors">For Property Owners</Link></li>
            <li><Link to="/portfolio-care" className="hover:text-[#F5A623] transition-colors">Levels of Care</Link></li>
            <li><Link to="/referral" className="hover:text-[#F5A623] transition-colors font-semibold text-[#F5A623]">Referral Partner Program ★</Link></li>
            <li><Link to="/insights" className="hover:text-[#F5A623] transition-colors">Insights & Guides</Link></li>
            <li><Link to="/contact" className="hover:text-[#F5A623] transition-colors">Contact</Link></li>
            <li><Link to="/brochure" className="hover:text-[#F5A623] transition-colors font-mono text-[#F5A623]">Corporate Brochure (A4 PDF) 📄</Link></li>
          </ul>
        </div>

        {/* Col 3: Assets We Care For */}
        <div className="space-y-3">
          <div className="text-white font-bold text-xs uppercase tracking-wider font-display">
            Assets We Care For
          </div>
          <ul className="space-y-2">
            <li><Link to="/assets" className="hover:text-[#F5A623] transition-colors">Land & Plots (Agricultural & Layouts)</Link></li>
            <li><Link to="/assets" className="hover:text-[#F5A623] transition-colors">Residential Villas & Apartments</Link></li>
            <li><Link to="/assets" className="hover:text-[#F5A623] transition-colors">Commercial Complexes & Shops</Link></li>
            <li><Link to="/assets" className="hover:text-[#F5A623] transition-colors">Industrial Sheds & Factories</Link></li>
            <li><Link to="/assets" className="hover:text-[#F5A623] transition-colors">Tenanted & Rental Properties</Link></li>
            <li><Link to="/assets" className="hover:text-[#F5A623] transition-colors">Locked Ancestral Holdings</Link></li>
          </ul>
        </div>

        {/* Col 4: Operational Region */}
        <div className="space-y-3">
          <div className="text-white font-bold text-xs uppercase tracking-wider font-display">
            Operational Coverage
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Headquartered in Tirupur, Tamil Nadu, serving property owners nationwide:
          </p>
          <div className="space-y-1.5 font-mono text-[11px] text-neutral-300">
            <div className="flex items-center gap-1.5 text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
              HQ: Tirupur, Tamil Nadu
            </div>
            <div className="flex items-center gap-1.5 text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
              All Over India Operations
            </div>
            <div className="flex items-center gap-1.5 text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
              Tamil Nadu, Karnataka, Kerala
            </div>
            <div className="flex items-center gap-1.5 text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
              Maharashtra, Delhi NCR & Pan-India
            </div>
          </div>
          <div className="pt-2 text-[11px] text-neutral-400">
            Email: <a href="mailto:bellbraygroup@gmail.com" className="text-[#F5A623] hover:underline font-mono">bellbraygroup@gmail.com</a>
          </div>
        </div>
      </div>

      {/* Institutional Legal & Disclaimer Strip */}
      <div className="border-t border-neutral-800/80 bg-black py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F5A623]" />
            <span>
              © {new Date().getFullYear()} BELLBRAY Asset Care Management. All rights reserved. Headquarters: Tirupur, Tamil Nadu | Operating All Over India.
            </span>
          </div>

          <div className="flex items-center gap-6">
            {onOpenLaunch && (
              <button
                onClick={onOpenLaunch}
                className="inline-flex items-center gap-1.5 text-[#F5A623] hover:text-[#FFD700] transition-colors cursor-pointer font-mono font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Launch Ceremony Screen</span>
              </button>
            )}
            <span>Fiduciary Asset Stewardship</span>
            <button
              onClick={scrollToTop}
              className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-4 text-[10px] text-neutral-500 leading-relaxed border-t border-neutral-900 pt-3">
          <strong>Corporate Notice:</strong> Bellbray Asset Care Management provides independent asset inspection, maintenance coordination, and property oversight services. Bellbray is not a property brokerage, real estate sales agency, or financial advisory.
        </div>
      </div>
    </footer>
  );
};
