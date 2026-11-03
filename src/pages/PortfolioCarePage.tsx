import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { CARE_LEVELS } from '../data/bellbrayData';

interface PortfolioCarePageProps {
  onOpenAssessment: (levelName?: string) => void;
}

export const PortfolioCarePage: React.FC<PortfolioCarePageProps> = ({ onOpenAssessment }) => {
  return (
    <div className="pt-24 pb-20 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Tiered Stewardship Architecture
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-white">
            Levels of <span className="text-[#F5A623]">Asset Care</span>
          </h1>
          <p className="text-lg text-neutral-300 leading-relaxed font-normal">
            Bellbray structures its management scope into four progressively comprehensive tiers. Each level represents increasing responsibility, physical oversight, and management involvement.
          </p>
        </div>
      </section>

      {/* 4 Levels Detailed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARE_LEVELS.map((level) => (
            <div
              key={level.level}
              className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-neutral-700 transition-all relative group"
            >
              {level.badge && (
                <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-[#F5A623] text-black text-[10px] font-extrabold uppercase tracking-wider shadow">
                  {level.badge}
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <span className="text-xs font-mono font-bold text-[#F5A623] tracking-widest">
                    {level.level}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                    CODE: {level.code}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white font-display">
                    {level.name}
                  </h2>
                  <p className="text-xs text-[#F5A623] font-medium mt-1">
                    {level.tagline}
                  </p>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed border-t border-neutral-800/80 pt-3">
                  {level.scopeSummary}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-300 font-bold">
                    Key Features & Inclusions:
                  </div>
                  <ul className="space-y-2 text-xs text-neutral-300">
                    {level.keyFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800 space-y-3">
                <div className="text-[11px] text-neutral-400">
                  <strong className="text-neutral-300">Recommended for:</strong> {level.recommendedFor}
                </div>
                <button
                  onClick={() => onOpenAssessment(level.name)}
                  className="w-full py-3 rounded-lg bg-neutral-900 hover:bg-[#F5A623] hover:text-black text-white border border-neutral-700 hover:border-[#F5A623] font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Select {level.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Policy Statement */}
      <section className="bg-[#0E0E0E] border-t border-neutral-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              <AlertCircle className="w-4 h-4 text-[#F5A623]" />
              Institutional Pricing Policy
            </div>
            <h3 className="text-xl font-bold text-white font-display">
              Transparent, Customized Service Scopes Without Invented Flat Rates
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Bellbray does not publish generic or artificial pricing tables. Every asset in Tamil Nadu is unique in terms of geographic accessibility, perimeter scale, structural condition, utility complexity, and owner requirements.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-neutral-400">
              <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800">
                <strong className="text-white block mb-1">Pricing Factors:</strong>
                Asset classification (Land, Villa, Commercial, Industrial), location accessibility from Avinashi, and physical plot acreage / building sq. ft.
              </div>
              <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800">
                <strong className="text-white block mb-1">Scope & Frequency:</strong>
                Inspection frequency (monthly, bi-weekly, quarterly) and level of hands-on vendor / contractor supervision requested.
              </div>
            </div>
            <div className="pt-2 text-center sm:text-left">
              <button
                onClick={() => onOpenAssessment('Price Scope Evaluation')}
                className="px-6 py-2.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request a Custom Scope & Fee Quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
