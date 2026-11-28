import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { ASSET_CATEGORIES } from '../data/bellbrayData';
import { ActivePortfolioSection } from '../components/ActivePortfolioSection';

interface AssetsPageProps {
  onOpenAssessment: (assetType?: string) => void;
}

export const AssetsPage: React.FC<AssetsPageProps> = ({ onOpenAssessment }) => {
  return (
    <div className="pt-14 pb-20 space-y-16 bg-white text-neutral-900">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Dedicated Asset Care Across Categories
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold font-display text-neutral-950">
            Assets We <span className="text-[#F5A623]">Care For</span>
          </h1>
          <p className="text-base sm:text-lg font-subheading text-neutral-600 leading-relaxed">
            Tailored site checklists and regular care plans for five property categories across India.
          </p>
        </div>
      </section>

      {/* Asset Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {ASSET_CATEGORIES.map((asset, idx) => (
          <div
            key={asset.id}
            id={asset.id}
            className="bg-white border border-neutral-200 rounded-3xl overflow-hidden p-6 sm:p-8 shadow-sm scroll-mt-28"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200">
                  <img
                    src={asset.image}
                    alt={asset.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-md bg-[#F5A623] text-black font-bold text-xs uppercase tracking-wider font-mono">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="font-bold font-subheading text-lg">{asset.name}</div>
                    <div className="text-xs text-neutral-200">{asset.tagline}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {asset.subtypes.map((sub) => (
                    <span
                      key={sub}
                      className="text-xs px-2.5 py-1 rounded bg-neutral-50 border border-neutral-200 text-neutral-700"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 font-display">
                    {asset.name}
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed mt-2">
                    {asset.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-red-50/50 border border-red-100 space-y-2">
                    <div className="text-xs font-mono font-bold text-red-700 flex items-center gap-1.5 uppercase tracking-wider">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                      Key Risks
                    </div>
                    <ul className="space-y-1.5 text-xs text-neutral-600">
                      {asset.keyChallenges.map((ch) => (
                        <li key={ch} className="flex items-start gap-1.5">
                          <span className="text-red-500 font-bold">•</span>
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-100 space-y-2">
                    <div className="text-xs font-mono font-bold text-[#E09618] flex items-center gap-1.5 uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#E09618]" />
                      Bellbray Care
                    </div>
                    <ul className="space-y-1.5 text-xs text-neutral-700">
                      {asset.ourCareSolutions.map((sol) => (
                        <li key={sol} className="flex items-start gap-1.5">
                          <span className="text-[#E09618] font-bold">✓</span>
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-4 border-t border-neutral-100">
                  <button
                    onClick={() => onOpenAssessment(asset.name)}
                    className="px-6 py-2.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                  >
                    Assess {asset.name}
                  </button>
                  <span className="text-xs text-neutral-500 font-mono">
                    Operating All Over India
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Live Field Portfolio Showcase */}
      <ActivePortfolioSection onOpenAssessment={onOpenAssessment} />

      {/* Bottom CTA */}
      <section className="bg-white border-t border-neutral-200 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h2 className="text-3xl font-bold text-neutral-950 font-display">
            Managing Multiple Asset Types?
          </h2>
          <p className="text-neutral-600 font-subheading text-sm max-w-xl mx-auto">
            Combine your land, homes, and commercial buildings under one unified portfolio care plan.
          </p>
          <button
            onClick={() => onOpenAssessment('Portfolio / Multiple Assets')}
            className="px-8 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider cursor-pointer shadow-sm"
          >
            Inquire About Portfolio Care
          </button>
        </div>
      </section>
    </div>
  );
};
