import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Globe,
  Compass,
  Briefcase,
  Home,
  Map,
  Building,
  Shield,
  FileText,
} from 'lucide-react';
import { BELLBRAY_CONFIG, TARGET_OWNERS } from '../data/bellbrayData';

interface AboutPageProps {
  onOpenAssessment: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenAssessment }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Globe': return <Globe className="w-5 h-5 text-[#E09618]" />;
      case 'Compass': return <Compass className="w-5 h-5 text-[#E09618]" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-[#E09618]" />;
      case 'Home': return <Home className="w-5 h-5 text-[#E09618]" />;
      case 'Map': return <Map className="w-5 h-5 text-[#E09618]" />;
      case 'Building': return <Building className="w-5 h-5 text-[#E09618]" />;
      default: return <Shield className="w-5 h-5 text-[#E09618]" />;
    }
  };

  return (
    <div className="pt-14 pb-20 space-y-20 bg-white text-neutral-900">
      {/* 1. Header + Jump Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Corporate Identity & Owner Solutions
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold font-display text-neutral-950">
            About <span className="text-[#F5A623]">BELLBRAY</span>
          </h1>
          <p className="text-base sm:text-lg font-subheading text-neutral-600 leading-relaxed">
            {BELLBRAY_CONFIG.positioning}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-1 text-xs font-subheading font-bold uppercase tracking-wider">
          <a href="#philosophy" className="px-4 py-2 rounded-lg bg-neutral-100 hover:bg-[#F5A623] hover:text-black text-neutral-800 transition-colors">
            Our Philosophy
          </a>
          <a href="#owners" className="px-4 py-2 rounded-lg bg-neutral-100 hover:bg-[#F5A623] hover:text-black text-neutral-800 transition-colors">
            Who We Serve
          </a>
          <a href="#faq" className="px-4 py-2 rounded-lg bg-neutral-100 hover:bg-[#F5A623] hover:text-black text-neutral-800 transition-colors">
            Owner FAQ
          </a>
        </div>
      </section>

      {/* 2. Brand Philosophy & Tirupur HQ */}
      <section id="philosophy" className="bg-neutral-50 border-y border-neutral-200 py-16 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="yellow-rule" />
              <div className="text-xs font-mono text-[#F5A623] uppercase tracking-wider font-bold">
                Core Brand Statement
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display">
                YOUR ASSET. <span className="text-[#F5A623]">OUR CARE.</span>
              </h2>
              <p className="text-base font-subheading text-neutral-900 font-semibold">
                "We don't just manage properties. We care for assets."
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Headquartered in Tirupur, Tamil Nadu and operating across India, Bellbray helps NRI families, out-of-town owners, and business owners keep their properties safe with regular site visits and trusted local supervision.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white border border-neutral-200">
                  <div className="text-[11px] font-mono text-neutral-500">Corporate HQ</div>
                  <div className="text-xs sm:text-sm font-bold font-subheading text-neutral-950 mt-0.5">Tirupur, TN</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-neutral-200">
                  <div className="text-[11px] font-mono text-neutral-500">Reach</div>
                  <div className="text-xs sm:text-sm font-bold font-subheading text-[#E09618] mt-0.5">All Over India</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-neutral-200">
                  <div className="text-[11px] font-mono text-neutral-500">Direct Line</div>
                  <div className="text-xs sm:text-sm font-bold font-mono text-neutral-950 mt-0.5">+91 80723 28211</div>
                </div>
              </div>
            </div>

            {/* 4 Core Pillars */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Owner-Only Focus',
                  desc: 'We work only for the owner: zero sales commissions and zero hidden vendor markups.',
                },
                {
                  title: 'Checklist Discipline',
                  desc: 'Every visit follows a clear 50-point checklist tailored to your property type.',
                },
                {
                  title: 'GPS Photo Proof',
                  desc: 'Dated, high-resolution photo and video updates delivered after every visit.',
                },
                {
                  title: 'Quick Local Response',
                  desc: 'Strong local team in Tamil Nadu with structured site visits across India.',
                },
              ].map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#F5A623]">
                      0{idx + 1}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  </div>
                  <h3 className="text-base font-bold text-neutral-950 font-subheading">{pillar.title}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Asset Care Management vs Traditional Property Management */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                Traditional Property Agents / Brokers
              </div>
              <h3 className="text-lg font-bold text-neutral-800 font-subheading">
                Focused on Rent & Sales Commissions
              </h3>
              <ul className="space-y-2 text-xs text-neutral-600">
                <li>• Mainly focused on finding tenants or buying and selling deals</li>
                <li>• Rarely inspect vacant farmland, boundary stones, or ongoing construction</li>
                <li>• Repairs handled without quote comparison or proper photo proof</li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-950 text-white border border-neutral-800 space-y-3 shadow-md">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#F5A623] font-bold">
                Bellbray Asset Care Management
              </div>
              <h3 className="text-lg font-bold text-white font-subheading">
                100% Dedicated Owner Care
              </h3>
              <ul className="space-y-2 text-xs text-neutral-300">
                <li>• Zero brokerage bias: hired solely to look after your property value</li>
                <li>• Covers farmland, NRI home construction, villas, rentals, and sheds</li>
                <li>• Scheduled 50-point visits with GPS-verified photo and video reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOR PROPERTY OWNERS (MERGED FROM ForOwnersPage) */}
      <section id="owners" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 scroll-mt-24">
        <div className="max-w-3xl space-y-3">
          <div className="yellow-rule" />
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            Who We Help
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display">
            Built for Remote, NRI & Busy Owners
          </h2>
          <p className="text-sm font-subheading text-neutral-600 leading-relaxed">
            Whether you live abroad, in another Indian city, or simply lack time to follow up with local workers, Bellbray acts as your trusted local partner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TARGET_OWNERS.map((owner) => (
            <div
              key={owner.id}
              className="bg-white border border-neutral-200 rounded-3xl p-6 flex flex-col justify-between space-y-4 shadow-sm hover:border-neutral-300 transition-colors"
            >
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-neutral-50 border border-neutral-200 flex items-center justify-center">
                  {getIcon(owner.iconName)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-neutral-950 font-subheading">{owner.title}</h3>
                  <p className="text-xs font-medium text-[#E09618] mt-0.5">{owner.tagline}</p>
                </div>
                <ul className="space-y-1.5 text-xs text-neutral-600 pt-2 border-t border-neutral-100">
                  {owner.painPoints.map((pp) => (
                    <li key={pp} className="flex items-start gap-1.5">
                      <span className="text-red-500 font-bold">•</span>
                      <span>{pp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 leading-relaxed">
                <strong className="text-neutral-950 font-subheading block mb-0.5">Bellbray Solution:</strong>
                {owner.bellbraySolution}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="bg-neutral-50 border-y border-neutral-200 py-16 md:py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center space-y-3">
            <div className="yellow-rule mx-auto" />
            <h2 className="text-3xl font-bold text-neutral-950 font-display">
              Common Owner Questions
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'How do I verify your team actually visited my property?',
                a: 'Every report includes timestamped photos, GPS coordinates matching your site, and walkthrough video logs stored in your digital archive.',
              },
              {
                q: 'What happens if an urgent repair is spotted?',
                a: 'We alert you immediately with photos, gather vetted local quotes for your approval, and supervise the repair from start to finish.',
              },
              {
                q: 'Do you charge sales commissions or brokerage fees?',
                a: 'No. Bellbray is strictly an asset care partner and never a brokerage. Our only accountability is to you as the owner.',
              },
              {
                q: 'How do you handle tenanted properties?',
                a: 'We coordinate scheduled visits with tenants, record move-in/move-out conditions, and manage approved repairs neutrally.',
              },
            ].map((faq) => (
              <div key={faq.q} className="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-neutral-950 font-subheading flex items-center gap-2">
                  <span className="text-[#E09618] font-mono">Q:</span> {faq.q}
                </h3>
                <p className="text-neutral-600 leading-relaxed pl-5 border-l-2 border-neutral-200 text-xs sm:text-sm">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA + Corporate Brochure Link */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h2 className="text-3xl font-bold text-neutral-950 font-display">
          Partner With Accountable Asset Care
        </h2>
        <p className="text-neutral-600 font-subheading text-sm max-w-xl mx-auto">
          Schedule a baseline assessment or download our 4-page executive profile.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenAssessment}
            className="px-7 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
          >
            Request Asset Assessment
          </button>
          <Link
            to="/brochure"
            className="px-6 py-3.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-subheading font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-[#E09618]" />
            <span>View A4 Brochure</span>
          </Link>
          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white font-subheading font-bold text-xs uppercase tracking-wider transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};
