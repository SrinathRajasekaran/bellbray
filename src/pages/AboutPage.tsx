import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

interface AboutPageProps {
  onOpenAssessment: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenAssessment }) => {
  return (
    <div className="pt-16 pb-20 space-y-20 bg-white text-neutral-900">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Corporate Identity & Mission
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-neutral-950">
            About <span className="text-[#F5A623]">BELLBRAY</span>
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed font-normal">
            Bellbray is an asset care management company established to help property owners, investors, families, and asset holders manage, protect, maintain, and coordinate their assets through a reliable local management partner.
          </p>
        </div>
      </section>

      {/* 2. Brand Philosophy & Positioning */}
      <section className="bg-neutral-50 border-y border-neutral-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="yellow-rule" />
            <div className="text-xs font-mono text-[#F5A623] uppercase tracking-wider font-bold">
              Core Brand Statement
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 font-display tracking-tight">
              YOUR ASSET. <span className="text-[#F5A623]">OUR CARE.</span>
            </h2>
            <div className="text-base text-neutral-900 font-bold">
              "We don't just manage properties. We care for assets."
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Bellbray connects property owners with their assets, especially when owners cannot be physically present to monitor or manage them. We focus on building enduring relationships through systematic inspections, maintenance coordination, vendor management, project oversight, documentation, and transparent reporting.
            </p>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Modeled after the institutional credibility, corporate maturity, and standard operating discipline of international property institutions — adapted to the local realities of Tamil Nadu.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-2xl p-8 space-y-6 shadow-sm">
            <h3 className="text-lg font-bold text-neutral-950 font-display border-b border-neutral-200 pb-3">
              Institutional Positioning Statement
            </h3>
            <p className="text-sm text-neutral-700 leading-relaxed italic border-l-3 border-[#F5A623] pl-4">
              "{BELLBRAY_CONFIG.positioning}"
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs">
              {[
                'Trust',
                'Responsibility',
                'Professionalism',
                'Transparency',
                'Reliability',
                'Accountability',
                'Asset Protection',
                'Systematic Mgmt',
                'Long-term Bonds',
              ].map((val) => (
                <div key={val} className="p-2.5 rounded bg-neutral-50 border border-neutral-200 text-neutral-800 flex items-center gap-1.5 font-mono text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Regional Operating Anchor: Tirupur & Coimbatore */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative aspect-square rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800&auto=format&fit=crop&q=80"
              alt="Tirupur Coimbatore Regional Landscape"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-xs font-mono text-[#F5A623]">OPERATIONAL HEADQUARTERS</div>
              <div className="text-xl font-bold text-white font-display mt-1">
                Tirupur & Coimbatore
              </div>
              <div className="text-xs text-neutral-300 mt-1">Tamil Nadu, India</div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Local Ground Anchor
            </div>
            <h2 className="text-3xl font-extrabold text-neutral-950 font-display tracking-tight">
              Headquartered in Tirupur & Coimbatore — Serving Tamil Nadu & Pan-India
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              While our core administrative and executive headquarters is anchored in Tirupur & Coimbatore, Bellbray conducts structured asset care, routine inspections, and contractor oversight across all districts of Tamil Nadu and major asset corridors throughout India (including Bengaluru, Mumbai, Delhi NCR, and Hyderabad).
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Thousands of NRI and overseas families hold valuable agricultural land, residential plots, commercial buildings, and industrial sheds across India, yet cannot be physically present. Bellbray bridges this distance with physical vigilance, vetted contractor networks, and uncompromised oversight.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                <div className="text-xs font-mono text-neutral-500">Corporate HQ</div>
                <div className="text-sm font-bold text-neutral-950 mt-1">Tirupur & Coimbatore</div>
                <div className="text-[11px] text-neutral-500">All Tamil Nadu & Pan-India</div>
              </div>
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                <div className="text-xs font-mono text-neutral-500">Direct Contact</div>
                <div className="text-sm font-bold text-neutral-950 mt-1 font-mono">+91 95004 58882</div>
                <div className="text-[11px] text-neutral-500">Mon–Sat: 9AM – 7PM IST</div>
              </div>
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200">
                <div className="text-xs font-mono text-neutral-500">Official Email</div>
                <div className="text-sm font-bold text-neutral-950 mt-1 font-mono text-xs truncate">
                  bellbraygroup@gmail.com
                </div>
                <div className="text-[11px] text-neutral-500">Owner Inquiries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Institutional Standards & Operating Principles */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="yellow-rule" />
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Operating Discipline
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 font-display tracking-tight">
              Our 4 Institutional Pillars
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Bellbray is built upon non-negotiable principles of asset protection, client confidentiality, and professional ground execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Fiduciary Alignment',
                desc: 'We represent only the asset owner. Zero brokerages, zero property sales commissions, and zero vendor markups.',
              },
              {
                title: 'Checklist Rigor',
                desc: 'Every site visit follows customized 50-point inspection protocols tailored specifically to your asset type.',
              },
              {
                title: 'Photographic Proof',
                desc: 'Unvarnished, high-resolution photographs and videos with verifiable GPS coordinates and timestamps.',
              },
              {
                title: 'Responsive Presence',
                desc: 'Direct physical proximity in Tirupur and Coimbatore allows fast response following weather events or emergencies.',
              },
            ].map((pillar, idx) => (
              <div
                key={pillar.title}
                className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#F5A623]">
                    PILLAR 0{idx + 1}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                <h3 className="text-base font-bold text-neutral-950 font-display">{pillar.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h2 className="text-3xl font-extrabold text-neutral-950 font-display">
          Partner With a Responsible Asset Care Partner
        </h2>
        <p className="text-neutral-600 text-sm max-w-xl mx-auto">
          Contact our Tirupur & Coimbatore management team for an introductory discussion or request a baseline property assessment.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenAssessment}
            className="px-7 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
          >
            Request Asset Assessment
          </button>
          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider transition-colors"
          >
            Contact Information & Hub
          </Link>
        </div>
      </section>
    </div>
  );
};
