import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { ASSET_CATEGORIES } from '../data/bellbrayData';

interface AssetsPageProps {
  onOpenAssessment: (assetType?: string) => void;
}

export const AssetsPage: React.FC<AssetsPageProps> = ({ onOpenAssessment }) => {
  return (
    <div className="pt-16 pb-20 space-y-20 bg-white text-neutral-900">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Multi-Class Asset Stewardship
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-neutral-950">
            Assets We <span className="text-[#F5A623]">Care For</span>
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed font-normal">
            Bellbray serves diverse asset categories across Tamil Nadu. Each property type demands distinct operational checklists, vigilance protocols, and maintenance standards.
          </p>
        </div>
      </section>

      {/* Asset Categories Detailed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
        {ASSET_CATEGORIES.map((asset, idx) => (
          <div
            key={asset.id}
            id={asset.id}
            className="bg-white border border-neutral-200 rounded-3xl overflow-hidden p-6 sm:p-10 shadow-sm scroll-mt-28"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Image & Quick Info */}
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
                    <span className="px-3 py-1 rounded-md bg-[#F5A623] text-black font-extrabold text-xs uppercase tracking-wider font-mono">
                      Category 0{idx + 1}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="font-bold font-display text-lg">{asset.name}</div>
                    <div className="text-xs text-neutral-200">{asset.tagline}</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                  <div className="text-xs font-mono uppercase text-[#E09618] font-bold">
                    Subtypes Managed:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {asset.subtypes.map((sub, i) => (
                      <span
                        key={i}
                        className="text-xs px-2.5 py-1 rounded bg-white border border-neutral-200 text-neutral-700"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Text, Challenges & Care Solutions */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="text-3xl font-extrabold text-neutral-950 font-display tracking-tight">
                    {asset.name}
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed mt-2">
                    {asset.description}
                  </p>
                </div>

                {/* Challenges and Solutions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Risks */}
                  <div className="p-4 rounded-xl bg-red-50/50 border border-red-100 space-y-2">
                    <div className="text-xs font-mono font-bold text-red-700 flex items-center gap-1.5 uppercase tracking-wider">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                      Inherent Risks When Unmonitored
                    </div>
                    <ul className="space-y-1.5 text-xs text-neutral-600">
                      {asset.keyChallenges.map((ch, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-red-500 font-bold">•</span>
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bellbray Care */}
                  <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-100 space-y-2">
                    <div className="text-xs font-mono font-bold text-[#E09618] flex items-center gap-1.5 uppercase tracking-wider">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#E09618]" />
                      Bellbray Care Protocols
                    </div>
                    <ul className="space-y-1.5 text-xs text-neutral-700">
                      {asset.ourCareSolutions.map((sol, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-[#E09618] font-bold">✓</span>
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="pt-2 flex flex-wrap items-center gap-4 border-t border-neutral-200">
                  <button
                    onClick={() => onOpenAssessment(asset.name)}
                    className="px-6 py-3 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                  >
                    Request Assessment for {asset.name}
                  </button>
                  <span className="text-xs text-neutral-500 font-mono">
                    Structured physical visits across Tirupur & Coimbatore
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Bottom CTA */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-neutral-950 font-display">
            Need Care for Multiple Asset Types?
          </h2>
          <p className="text-neutral-600 text-sm max-w-xl mx-auto">
            We provide consolidated portfolio management for owners holding combinations of vacant land, villas, and commercial properties across Tamil Nadu.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenAssessment('Portfolio / Multiple Assets')}
              className="px-8 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-sm"
            >
              Inquire About Multi-Asset Portfolio Care
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
