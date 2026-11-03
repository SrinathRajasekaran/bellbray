import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  MessageSquare,
  Shield,
  FileCheck2,
  Wrench,
  MapPin,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  BELLBRAY_CONFIG,
  ASSET_CATEGORIES,
  CARE_LEVELS,
  HOW_WE_WORK_STEPS,
  TARGET_OWNERS,
} from '../data/bellbrayData';

interface HomePageProps {
  onOpenAssessment: (assetType?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenAssessment }) => {
  const [selectedAssetIdx, setSelectedAssetIdx] = useState(0);

  return (
    <div className="space-y-0">
      {/* 1. HOMEPAGE HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-20 px-4 sm:px-6 overflow-hidden bg-[#0A0A0A]">
        {/* Architectural Grid & Controlled Lighting */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-[#F5A623]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-white/[0.03] rounded-full blur-[100px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Positioning */}
          <div className="lg:col-span-7 space-y-8">
            {/* Division Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-md bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
              <span className="font-semibold text-white tracking-wider uppercase">
                {BELLBRAY_CONFIG.division}
              </span>
              <span className="text-neutral-500">|</span>
              <span className="text-[#F5A623]">Avinashi · Tirupur · Coimbatore</span>
            </div>

            {/* Main Headline - Matches Brand Flyer */}
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#F5A623]">
                Professional Asset Care
              </div>
              <h1 className="text-5xl sm:text-7xl font-black font-display tracking-tight text-white leading-[1.05]">
                YOUR ASSET.<br />
                <span className="text-[#F5A623]">OUR CARE.</span>
              </h1>
            </div>

            {/* Positioning Statement */}
            <p className="text-lg sm:text-xl text-neutral-300 font-normal leading-relaxed max-w-2xl">
              Professional asset care for owners who can’t be everywhere. We help property owners, overseas families, and investors protect, monitor, and manage their assets through structured inspections, maintenance coordination, and transparent reporting.
            </p>

            {/* Triplet Promise from Flyer */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-xl text-xs font-medium text-neutral-300 border-y border-neutral-800/80 py-4">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                <span>Every visit documented</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                <span>Every report on record</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                <span>Local ground expertise</span>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                className="px-6 py-4 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-[#F5A623] text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
              >
                <Phone className="w-4 h-4 text-[#F5A623]" />
                <span>TALK TO BELLBRAY</span>
              </a>

              <button
                onClick={() => onOpenAssessment()}
                className="px-7 py-4 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-xl shadow-[#F5A623]/25 cursor-pointer hover:-translate-y-0.5"
              >
                <span>REQUEST AN ASSET ASSESSMENT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Authentic Brand Visual Artifact */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Geometric Glow Outline */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-[#F5A623] via-neutral-700 to-transparent rounded-2xl blur-md opacity-30" />
              
              <div className="relative bg-[#141414] border border-neutral-800 rounded-2xl overflow-hidden p-6 space-y-6 shadow-2xl">
                {/* Visual Header */}
                <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#F5A623] tracking-wider">
                      Ground Stewardship Protocol
                    </div>
                    <div className="text-base font-bold text-white font-display">
                      Asset Status Dossier
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-white p-1">
                    <img
                      src="/brand/bellbray-icon.jpg"
                      alt="Bellbray Mark"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                {/* Live Demonstration Image of Land / Building */}
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-neutral-800 group">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80"
                    alt="Asset Inspection Real Estate"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/80 backdrop-blur-sm border border-neutral-700 text-[10px] font-mono text-[#F5A623] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse" />
                    GPS STAMP: 11.1947° N, 77.2694° E
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-xs text-white">
                    <div className="font-bold">Quarterly Physical Inspection #2409</div>
                    <div className="text-[11px] text-neutral-400">Boundary & Structural Audit Completed</div>
                  </div>
                </div>

                {/* Structured Verification List */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-900 border border-neutral-800/80">
                    <span className="text-neutral-400">Boundary Demarcation Check</span>
                    <span className="text-emerald-400 font-mono font-semibold">VERIFIED</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-900 border border-neutral-800/80">
                    <span className="text-neutral-400">Vegetation & Encroachment</span>
                    <span className="text-emerald-400 font-mono font-semibold">CLEARED</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-900 border border-neutral-800/80">
                    <span className="text-neutral-400">Owner Digital Report Archive</span>
                    <span className="text-[#F5A623] font-mono font-semibold">DELIVERED</span>
                  </div>
                </div>

                {/* Footer Callout */}
                <div className="pt-2 text-[11px] text-neutral-400 text-center font-mono border-t border-neutral-800/80">
                  WE WATCH. WE CARE. WE COORDINATE. WE REPORT.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE & PHILOSOPHY */}
      <section className="py-20 md:py-28 bg-[#0E0E0E] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="yellow-rule" />
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                Institutional Foundation
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight leading-tight">
                We don't just manage properties. <br />
                <span className="text-[#F5A623]">We care for assets.</span>
              </h2>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Bellbray is an asset care management company established to help property owners, investors, families, and asset holders manage, protect, maintain, and coordinate their assets through a reliable local management partner.
              </p>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We connect property owners with their assets, especially when owners cannot be physically present to monitor or manage them. We are not real estate brokers or commission agents — we are accountable stewards.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider hover:text-[#F5A623] transition-colors"
                >
                  <span>Learn about our corporate philosophy & vision</span>
                  <ArrowRight className="w-4 h-4 text-[#F5A623]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-xl bg-[#141414] border border-neutral-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center text-[#F5A623]">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-display">Systematic Management</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Rigorous standard operating procedures and inspection checklists for every asset type, leaving zero room for subjective oversight.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#141414] border border-neutral-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center text-[#F5A623]">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-display">Transparent Reporting</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Every visit produces timestamped high-resolution photo evidence and objective engineering commentary delivered directly to your inbox.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#141414] border border-neutral-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center text-[#F5A623]">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-display">Vendor Coordination</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  We vet, supervise, and coordinate local electricians, plumbers, masons, and groundskeepers with zero conflict of interest.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-[#141414] border border-neutral-800 space-y-3">
                <div className="w-10 h-10 rounded-lg bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center text-[#F5A623]">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-display">Local Ground Anchor</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Headquartered in Avinashi and operating across Tirupur, Coimbatore, and Western Tamil Nadu, we provide rapid physical presence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THE ASSET OWNERSHIP CHALLENGE */}
      <section className="py-20 md:py-28 bg-[#0A0A0A] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              The Problem We Solve
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              The Real Questions Every Remote Property Owner Faces
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              When you live thousands of miles away or have a demanding career, managing real estate in Tamil Nadu through informal favors quickly creates anxiety and neglect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                q: 'Who will look after my property?',
                ans: 'Relying on distant relatives or busy neighbors is uncomfortable and unreliable. Bellbray acts as your contracted, formal custodian on the ground.',
              },
              {
                q: 'Who will inspect my land regularly?',
                ans: 'Vacant land easily becomes overgrown, faces boundary stone manipulation, or attracts illegal waste dumping without routine vigilance visits.',
              },
              {
                q: 'Who will coordinate maintenance?',
                ans: 'From terrace waterproofing to motor repairs, we obtain transparent local quotes and supervise the workmanship so you never get overcharged.',
              },
              {
                q: 'Who will handle local vendors?',
                ans: 'Local tradesmen require on-site supervision and clear contracts. We manage the vendors directly and hold them accountable for quality.',
              },
              {
                q: 'How will I know the actual condition?',
                ans: 'We deliver comprehensive photo and video logs showing every corner, room, and boundary with exact timestamps and objective observations.',
              },
              {
                q: 'Can I receive regular structured updates?',
                ans: 'Yes. Our scheduled inspection dossiers provide you with verifiable documentation, giving you total peace of mind wherever you live.',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#141414] border border-neutral-800 hover:border-neutral-700 transition-colors space-y-3"
              >
                <div className="text-xs font-mono text-[#F5A623] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#F5A623]" />
                  <span>Question 0{idx + 1}</span>
                </div>
                <h3 className="text-base font-bold text-white font-display">{item.q}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{item.ans}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 p-4 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-300">
              <span className="font-bold text-[#F5A623]">Bellbray's Answer:</span>
              <span>We bridge the geographical gap between owners and their assets with complete accountability.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ASSETS WE CARE FOR */}
      <section className="py-20 md:py-28 bg-[#0E0E0E] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="yellow-rule" />
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                Asset Specialization
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
                Assets We Care For
              </h2>
              <p className="text-neutral-400 text-sm">
                From raw agricultural acreage to tenanted commercial complexes, our care protocols are tailored to the distinct operational realities of each asset class.
              </p>
            </div>

            <Link
              to="/assets"
              className="inline-flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider hover:text-[#F5A623] transition-colors"
            >
              <span>Explore All Categories In Depth</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>

          {/* Asset Category Selector Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-neutral-800 pb-4">
            {ASSET_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                onClick={() => setSelectedAssetIdx(idx)}
                className={`px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedAssetIdx === idx
                    ? 'bg-[#F5A623] text-black shadow-md'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Active Category Showcase */}
          {(() => {
            const active = ASSET_CATEGORIES[selectedAssetIdx];
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#141414] border border-neutral-800 rounded-2xl overflow-hidden p-6 sm:p-8">
                {/* Visual */}
                <div className="lg:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden bg-neutral-900">
                  <img
                    src={active.image}
                    alt={active.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-[#F5A623] text-black font-bold">
                      {active.name}
                    </span>
                    <div className="text-white text-sm font-semibold mt-2">{active.tagline}</div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white font-display">{active.name}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{active.description}</p>

                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#F5A623] mb-2 font-mono">
                        Subtypes Managed:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {active.subtypes.map((sub, i) => (
                          <span
                            key={i}
                            className="text-xs px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-3.5 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1.5">
                        <div className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider">
                          Key Risk Factors:
                        </div>
                        <ul className="space-y-1 text-xs text-neutral-400">
                          {active.keyChallenges.slice(0, 3).map((ch, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-red-400 font-bold">•</span>
                              <span>{ch}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3.5 rounded-lg bg-neutral-900/60 border border-neutral-800 space-y-1.5">
                        <div className="text-[11px] font-bold text-[#F5A623] uppercase tracking-wider">
                          Bellbray Stewardship:
                        </div>
                        <ul className="space-y-1 text-xs text-neutral-300">
                          {active.ourCareSolutions.slice(0, 3).map((sol, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-[#F5A623] font-bold">✓</span>
                              <span>{sol}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => onOpenAssessment(active.name)}
                      className="px-5 py-2.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Assess My {active.name}
                    </button>
                    <Link
                      to="/assets"
                      className="text-xs font-bold text-neutral-300 hover:text-white uppercase tracking-wider"
                    >
                      View Comprehensive Details →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* 5. LEVELS OF ASSET CARE */}
      <section className="py-20 md:py-28 bg-[#0A0A0A] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Structured Service Tiers
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              Our 4 Levels of Asset Care
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Every level communicates increasing responsibility, physical oversight, and management involvement. Pricing is determined strictly according to asset type, location, condition, scope, and frequency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARE_LEVELS.map((tier) => (
              <div
                key={tier.level}
                className="bg-[#141414] border border-neutral-800 hover:border-neutral-700 rounded-2xl p-6 flex flex-col justify-between transition-all relative group"
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#F5A623] text-black text-[10px] font-extrabold uppercase tracking-wider shadow">
                    {tier.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                    <span className="text-xs font-mono font-bold text-[#F5A623] tracking-widest">
                      {tier.level}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                      {tier.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white font-display">{tier.name}</h3>
                    <p className="text-xs text-[#F5A623] font-medium mt-0.5">{tier.tagline}</p>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed border-t border-neutral-800/80 pt-3">
                    {tier.scopeSummary}
                  </p>

                  <div className="space-y-2 pt-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 font-mono">
                      Care Inclusions:
                    </div>
                    <ul className="space-y-2 text-xs text-neutral-300">
                      {tier.keyFeatures.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-neutral-800/80 mt-6">
                  <button
                    onClick={() => onOpenAssessment(tier.name)}
                    className="w-full py-2.5 rounded-lg bg-neutral-900 hover:bg-[#F5A623] hover:text-black text-white border border-neutral-700 hover:border-[#F5A623] font-bold text-xs uppercase tracking-wider transition-all cursor-pointer text-center"
                  >
                    Select {tier.name}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/portfolio-care"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#F5A623] uppercase tracking-wider hover:underline"
            >
              <span>Compare All 4 Levels of Care in Detail</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. HOW WE WORK (THE 6-STEP CYCLE) */}
      <section className="py-20 md:py-28 bg-[#0E0E0E] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Operating Discipline
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              How We Work
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              We operate through a structured six-stage cycle. No ad-hoc phone calls or unverified reports — every inspection and repair follows rigorous operational protocol.
            </p>
            <div className="text-xs font-mono font-bold text-white bg-neutral-900 border border-neutral-800 inline-block px-4 py-1.5 rounded-full">
              WE WATCH. WE CARE. WE COORDINATE. WE REPORT.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOW_WE_WORK_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-[#141414] border border-neutral-800 rounded-2xl p-6 space-y-4 hover:border-neutral-700 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black font-display text-[#F5A623]">
                    {step.step}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                    Phase {step.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-display">{step.title}</h3>
                <p className="text-xs font-semibold text-[#F5A623]">{step.lead}</p>
                <p className="text-xs text-neutral-400 leading-relaxed">{step.description}</p>

                <div className="pt-2 border-t border-neutral-800/80">
                  <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-2">
                    Key Deliverables:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {step.focusPoints.map((fp, i) => (
                      <span
                        key={i}
                        className="text-[11px] px-2 py-0.5 rounded bg-neutral-900 text-neutral-300 border border-neutral-800"
                      >
                        {fp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/how-we-care"
              className="inline-flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider hover:text-[#F5A623] transition-colors"
            >
              <span>Review our complete standard operating procedures & sample reports</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. SERVICES ARCHITECTURE PREVIEW */}
      <section className="py-20 md:py-28 bg-[#0A0A0A] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="yellow-rule" />
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                Service Architecture
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
                Specialized Asset Management Services
              </h2>
              <p className="text-neutral-400 text-sm">
                Each service is delivered by trained local coordinators using standard inspection checklists and verified vendor rosters.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider hover:text-[#F5A623] transition-colors"
            >
              <span>View All 6 Service Disciplines</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Asset Inspection',
                desc: 'Scheduled property inspections, perimeter checks, photo/video documentation, and digital dossiers.',
                deliverable: '50+ Point Condition Checklist',
              },
              {
                title: 'Maintenance Coordination',
                desc: 'Preventative upkeep, plumbing/electrical oversight, deep cleaning, and groundskeeping coordination.',
                deliverable: 'Supervised Contractor Work',
              },
              {
                title: 'Property Oversight',
                desc: 'Regular site visits, vacant property monitoring, boundary stone verification, and weather impact audits.',
                deliverable: 'Deterrence & Security Presence',
              },
              {
                title: 'Vendor & Project Coordination',
                desc: 'Vetting local trades, quotation benchmarking, milestone verification, and civil works representation.',
                deliverable: 'Zero-Commission Oversight',
              },
              {
                title: 'Rental Property Coordination',
                desc: 'Tenant move-in/move-out audits, periodic condition monitoring, and owner-approved repair coordination.',
                deliverable: 'Neutral Third-Party Logging',
              },
              {
                title: 'Portfolio Management',
                desc: 'Consolidated multi-asset register, synchronized inspection calendars, and executive family reporting.',
                deliverable: 'Single Point of Governance',
              },
            ].map((svc, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#141414] border border-neutral-800 hover:border-neutral-700 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="text-xs font-mono text-[#F5A623]">SERVICE 0{idx + 1}</div>
                  <h3 className="text-lg font-bold text-white font-display">{svc.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{svc.desc}</p>
                </div>
                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs">
                  <span className="text-neutral-500 font-mono text-[11px]">{svc.deliverable}</span>
                  <Link to="/services" className="text-[#F5A623] font-bold hover:underline">
                    Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHO WE SERVE */}
      <section className="py-20 md:py-28 bg-[#0E0E0E] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Target Ownership Profiles
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
              Who We Serve
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Designed specifically for property owners who value transparency, institutional standards, and reliable local representation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TARGET_OWNERS.map((owner) => (
              <div
                key={owner.id}
                className="p-6 rounded-2xl bg-[#141414] border border-neutral-800 hover:border-neutral-700 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-white font-display">{owner.title}</h3>
                  <p className="text-xs font-semibold text-[#F5A623]">{owner.tagline}</p>
                  
                  <div className="pt-2 border-t border-neutral-800/80">
                    <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-2">
                      Typical Problems Faced:
                    </div>
                    <ul className="space-y-1.5 text-xs text-neutral-400">
                      {owner.painPoints.slice(0, 2).map((pp, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-red-400 font-bold">•</span>
                          <span>{pp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-800">
                  <div className="text-[11px] text-neutral-300 leading-relaxed">
                    <strong className="text-white">Bellbray Solution:</strong> {owner.bellbraySolution}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/for-owners"
              className="inline-flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider hover:text-[#F5A623] transition-colors"
            >
              <span>Learn more about how we work with NRI and Out-of-Station Owners</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. WHY BELLBRAY (INSTITUTIONAL CREDIBILITY) */}
      <section className="py-20 md:py-28 bg-[#0A0A0A] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="yellow-rule" />
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                Why Property Owners Choose Bellbray
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight leading-tight">
                A True Asset Care Partner. <br />
                <span className="text-[#F5A623]">Not a Real Estate Broker.</span>
              </h2>
              <p className="text-neutral-300 text-sm leading-relaxed">
                Most property services in India are run by brokers eager to sell your property or contractors trying to maximize repair bills. Bellbray is entirely different.
              </p>
              <p className="text-neutral-400 text-xs leading-relaxed">
                We are contracted solely by the asset owner to protect their equity, preserve their boundaries, and report unvarnished ground truth. We take zero brokerage commissions, maintaining 100% fiduciary alignment with you.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => onOpenAssessment()}
                  className="px-6 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Request Your Initial Asset Assessment
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {[
                {
                  title: '100% Fiduciary Alignment',
                  desc: 'We never solicit buyers or take secret commissions from contractors. You pay a transparent fee for professional management.',
                },
                {
                  title: 'GPS-Stamped Photographic Evidence',
                  desc: 'Every visit report comes with timestamped photographs and video logs so you see exactly what our inspectors see.',
                },
                {
                  title: 'Standard Operating Procedures',
                  desc: 'Built on structured inspection checklists inspired by international facility management institutions.',
                },
                {
                  title: 'Local Operational Anchor in Avinashi & Tirupur',
                  desc: 'Direct physical proximity allows our field coordinators to reach your asset quickly following storms, emergencies, or municipal notices.',
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#141414] border border-neutral-800 flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center text-[#F5A623] font-bold font-mono text-xs flex-shrink-0">
                    0{idx + 1}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white font-display">{item.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. ASSESSMENT & CONTACT ACTION SECTION */}
      <section className="py-20 md:py-28 bg-[#070707] border-t border-neutral-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#F5A623]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-[#F5A623]">
            <span>Peace of mind for today. A stronger asset tomorrow.</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
            Connect Your Property With <br />
            <span className="text-[#F5A623]">Accountable Local Asset Care</span>
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Whether you own a vacant plot near Avinashi, an ancestral home in Tirupur, a villa in Coimbatore, or a commercial complex, our team is ready to conduct a baseline assessment.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onOpenAssessment()}
              className="px-8 py-4 rounded-xl bg-[#F5A623] hover:bg-[#E09618] text-black font-black text-xs uppercase tracking-wider shadow-xl shadow-[#F5A623]/20 transition-all cursor-pointer hover:-translate-y-0.5"
            >
              Request an Asset Assessment
            </button>

            <a
              href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              className="px-7 py-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-extrabold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#F5A623]" />
              <span>Call +91 95004 58882</span>
            </a>

            <a
              href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="px-7 py-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-black font-extrabold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us Directly</span>
            </a>
          </div>

          <div className="pt-6 text-xs text-neutral-400 font-mono">
            Operating Headquarters: Avinashi · Tirupur · Coimbatore, Tamil Nadu
          </div>
        </div>
      </section>
    </div>
  );
};
