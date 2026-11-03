import React from 'react';
import { Link } from 'react-router-dom';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

interface AboutPageProps {
  onOpenAssessment: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenAssessment }) => {
  return (
    <div className="pt-24 pb-20 space-y-20">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Corporate Profile & Vision
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-white">
            About <span className="text-[#F5A623]">BELLBRAY</span>
          </h1>
          <p className="text-lg text-neutral-300 leading-relaxed font-normal">
            Bellbray is an asset care management company established to help property owners, investors, families, and asset holders manage, protect, maintain, and coordinate their assets through a reliable local management partner.
          </p>
        </div>
      </section>

      {/* 2. Brand Philosophy & Positioning */}
      <section className="bg-[#0E0E0E] border-y border-neutral-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="yellow-rule" />
            <div className="text-xs font-mono text-[#F5A623] uppercase tracking-wider font-bold">
              Core Brand Statement
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              YOUR ASSET. <span className="text-[#F5A623]">OUR CARE.</span>
            </h2>
            <div className="text-base text-[#F5A623] font-semibold">
              "We don't just manage properties. We care for assets."
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Bellbray connects property owners with their assets, especially when owners cannot be physically present to monitor or manage them. We focus on building enduring relationships through systematic inspections, maintenance coordination, vendor management, project oversight, documentation, and transparent reporting.
            </p>
            <p className="text-xs text-neutral-400 leading-relaxed">
              The brand is modeled with the institutional credibility, corporate maturity, and long-term ambition of premier international property advisory institutions like JLL, CBRE, and Blackstone — adapted to the local realities of Tamil Nadu.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#141414] border border-neutral-800 rounded-2xl p-8 space-y-6">
            <h3 className="text-lg font-bold text-white font-display border-b border-neutral-800 pb-3">
              Institutional Positioning Statement
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed italic border-l-2 border-[#F5A623] pl-4">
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
                <div key={val} className="p-2.5 rounded bg-neutral-900 border border-neutral-800/80 text-neutral-300 flex items-center gap-1.5 font-mono text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
                  <span>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Regional Roots: Avinashi, Tirupur, Coimbatore */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative aspect-square rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800">
            <img
              src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800&auto=format&fit=crop&q=80"
              alt="Avinashi Tirupur Regional Landscape"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-xs font-mono text-[#F5A623]">REGIONAL OPERATING HUB</div>
              <div className="text-xl font-bold text-white font-display mt-1">
                Avinashi, Tirupur & Coimbatore
              </div>
              <div className="text-xs text-neutral-400 mt-1">Tamil Nadu, India</div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Local Operational Grounding
            </div>
            <h2 className="text-3xl font-extrabold text-white font-display tracking-tight">
              A Trusted Local Anchor in the Western Tamil Nadu Industrial Belt
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Western Tamil Nadu — encompassing Avinashi, Tirupur, and the Coimbatore economic corridor — represents one of South India's most dynamic industrial and real estate landscapes. Thousands of families and investors hold valuable agricultural land, residential plots, commercial buildings, and industrial sheds across this region, yet many live in Bengaluru, Chennai, the United States, Europe, or the Gulf.
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Bellbray bridges this gap with physical presence, vetted vendor networks, and systematic oversight. Being headquartered locally in Avinashi gives our field coordinators immediate physical access to assets, enabling responsive routine checks and immediate post-weather inspections.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800">
                <div className="text-xs font-mono text-neutral-400">Headquarters</div>
                <div className="text-sm font-bold text-white mt-1">Avinashi, Tirupur</div>
                <div className="text-[11px] text-neutral-500">Tamil Nadu — 641654</div>
              </div>
              <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800">
                <div className="text-xs font-mono text-neutral-400">Direct Contact</div>
                <div className="text-sm font-bold text-white mt-1 font-mono">+91 95004 58882</div>
                <div className="text-[11px] text-neutral-500">Mon–Sat: 9AM – 7PM IST</div>
              </div>
              <div className="p-4 rounded-xl bg-[#141414] border border-neutral-800">
                <div className="text-xs font-mono text-neutral-400">Core Service</div>
                <div className="text-sm font-bold text-[#F5A623] mt-1">Asset Care Mgmt</div>
                <div className="text-[11px] text-neutral-500">Land, Residential & Comm.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Long-Term Business Vision & Diversified Group Verticals */}
      <section className="bg-[#0E0E0E] border-t border-neutral-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="yellow-rule" />
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Long-Term Corporate Horizon
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              The Bellbray Group Vision
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Bellbray is not positioned as just another local property agency. The long-term vision is to establish Bellbray as a diversified corporate group with multiple business verticals. Our current operating focus is Asset Care Management. Other verticals represent our structured expansion horizon.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BELLBRAY_CONFIG.futureVerticals.map((vert, idx) => (
              <div
                key={vert.name}
                className={`p-6 rounded-2xl border transition-all ${
                  idx === 0
                    ? 'bg-[#181818] border-[#F5A623]/80 shadow-lg shadow-[#F5A623]/5'
                    : 'bg-[#141414] border-neutral-800 opacity-80'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                    Vertical 0{idx + 1}
                  </span>
                  {idx === 0 ? (
                    <span className="text-[10px] font-mono uppercase text-[#F5A623] font-bold">
                      ACTIVE FOCUS
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-neutral-500">
                      EXPANSION VISION
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white font-display">{vert.name}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed mt-2">{vert.desc}</p>
                <div className="mt-4 pt-3 border-t border-neutral-800 text-[11px] font-mono text-neutral-500">
                  {vert.status}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-400 text-center max-w-2xl mx-auto">
            <strong>Disclosure:</strong> The current operational business focus is Asset Care Management. Future business verticals represent planned long-term expansion and will be launched upon formal confirmation.
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h2 className="text-3xl font-extrabold text-white font-display">
          Partner With a Responsible Corporate Care Partner
        </h2>
        <p className="text-neutral-400 text-sm max-w-xl mx-auto">
          Contact our Avinashi management team for an introductory consultation or request an objective initial asset inspection.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onOpenAssessment}
            className="px-7 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Request Asset Assessment
          </button>
          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-bold text-xs uppercase tracking-wider transition-colors"
          >
            Contact Information & Regional Hub
          </Link>
        </div>
      </section>
    </div>
  );
};
