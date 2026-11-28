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
} from 'lucide-react';
import {
  BELLBRAY_CONFIG,
  ASSET_CATEGORIES,
  CARE_LEVELS,
  HOW_WE_WORK_STEPS,
  TARGET_OWNERS,
} from '../data/bellbrayData';
import { ActivePortfolioSection } from '../components/ActivePortfolioSection';

interface HomePageProps {
  onOpenAssessment: (assetType?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenAssessment }) => {
  const [selectedAssetIdx, setSelectedAssetIdx] = useState(0);
  const activeAsset = ASSET_CATEGORIES[selectedAssetIdx];

  return (
    <div className="space-y-0 bg-white text-neutral-900">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[82vh] flex items-center justify-center pt-16 pb-16 px-4 sm:px-6 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[520px] h-[520px] bg-[#F5A623]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-neutral-100 border border-neutral-200 text-xs font-mono text-neutral-700">
              <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
              <span className="font-semibold text-neutral-900 tracking-wider uppercase">
                HQ: TIRUPUR, TAMIL NADU
              </span>
              <span className="text-neutral-400">|</span>
              <span className="text-[#E09618] font-bold">ALL OVER INDIA</span>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#F5A623]">
                Asset Care Management · 10+ Assets Under Care
              </div>
              <h1 className="text-5xl sm:text-7xl font-bold font-display tracking-tight text-neutral-950 leading-[1.03]">
                YOUR ASSET.<br />
                <span className="text-[#F5A623]">OUR CARE.</span>
              </h1>
            </div>

            <p className="text-base sm:text-lg font-subheading text-neutral-600 leading-relaxed max-w-xl">
              Dedicated asset care management, not property brokerage. We protect farmlands, monitor NRI home construction, and look after rental and commercial properties with regular ground visits.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl text-xs font-medium text-neutral-700 border-y border-neutral-200 py-3.5">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                <span>10+ assets actively cared for</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                <span>Zero brokerage conflict</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F5A623] flex-shrink-0" />
                <span>GPS-verified field reports</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
                className="px-6 py-3.5 rounded-lg bg-neutral-950 hover:bg-neutral-800 text-white font-subheading font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#F5A623]" />
                <span>Talk to Bellbray</span>
              </a>

              <button
                onClick={() => onOpenAssessment()}
                className="px-7 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-md shadow-[#F5A623]/20 cursor-pointer hover:-translate-y-0.5"
              >
                <span>Request an Asset Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Live Site Update Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md bg-white border border-neutral-200 rounded-3xl overflow-hidden p-6 space-y-5 shadow-xl shadow-neutral-200/50">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#F5A623] tracking-wider font-bold">
                    On-Site Asset Care Report
                  </div>
                  <div className="text-base font-bold text-neutral-950 font-subheading">
                    Live Property Status Update
                  </div>
                </div>
                <img
                  src="/brand/bellbray-icon.jpg"
                  alt="Bellbray Mark"
                  className="w-10 h-10 object-contain"
                />
              </div>

              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-100 border border-neutral-200 group">
                <img
                  src="/assets/portfolio/nri-home-construction-elevation.jpg"
                  alt="Bellbray Asset Care Management on-site NRI home construction inspection"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/95 backdrop-blur-sm border border-neutral-200 text-[10px] font-mono text-neutral-900 font-bold flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse" />
                  GPS VERIFIED · LIVE FIELD LOG
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-xs text-white">
                  <div className="font-bold font-subheading">NRI Home Build & Asset Audit</div>
                  <div className="text-[11px] text-neutral-300">Masonry, Structural & Boundary Progress Logged</div>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-50 border border-neutral-200/80">
                  <span className="text-neutral-600 font-medium">Boundary & Fence Check</span>
                  <span className="text-emerald-700 font-mono font-bold">VERIFIED</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-50 border border-neutral-200/80">
                  <span className="text-neutral-600 font-medium">Site Clearing & Safety</span>
                  <span className="text-emerald-700 font-mono font-bold">CLEARED</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-50 border border-neutral-200/80">
                  <span className="text-neutral-600 font-medium">Owner Photo Report</span>
                  <span className="text-[#E09618] font-mono font-bold">DELIVERED</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-neutral-500 text-center font-mono border-t border-neutral-100">
                WE WATCH. WE CARE. WE COORDINATE. WE REPORT.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY BELLBRAY (OWNER-FIRST FOUNDATION) */}
      <section className="py-16 md:py-20 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="yellow-rule" />
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Asset Care Management · Not Brokerage
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display leading-tight">
              We don't just manage properties. <br />
              <span className="text-[#F5A623]">We care for assets.</span>
            </h2>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Regular property agents focus on rent or property sales. Bellbray works strictly for the owner, taking care of farmlands, new NRI home builds, and rental homes with honest ground updates.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-subheading font-bold text-neutral-950 uppercase tracking-wider hover:text-[#F5A623] transition-colors"
            >
              <span>About our standards & NRI solutions</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                icon: <Shield className="w-5 h-5" />,
                title: '100% Owner-Only Focus',
                desc: 'Zero sales commissions and zero hidden vendor markups. We work only for you.',
              },
              {
                icon: <FileCheck2 className="w-5 h-5" />,
                title: 'GPS-Stamped Photo Proof',
                desc: 'Every visit produces clear dated photos and simple condition notes.',
              },
              {
                icon: <Wrench className="w-5 h-5" />,
                title: 'Supervised Local Workers',
                desc: 'We compare quotes and check plumbers, electricians, and civil teams on-site.',
              },
              {
                icon: <MapPin className="w-5 h-5" />,
                title: 'Tirupur HQ · All Over India',
                desc: 'Strong local team in Tamil Nadu with structured site visits across India.',
              },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#F5A623]/10 border border-[#F5A623]/20 flex items-center justify-center text-[#F5A623]">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-neutral-950 font-subheading">{item.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ASSETS WE CARE FOR */}
      <section className="py-16 md:py-20 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-2 max-w-2xl">
              <div className="yellow-rule" />
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                Asset Classes
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display">
                Assets We Care For
              </h2>
            </div>

            <Link
              to="/assets"
              className="inline-flex items-center gap-2 text-xs font-subheading font-bold text-neutral-950 uppercase tracking-wider hover:text-[#F5A623] transition-colors"
            >
              <span>View Full Asset Guide</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {ASSET_CATEGORIES.map((cat, idx) => (
              <button
                key={cat.id}
                onClick={() => setSelectedAssetIdx(idx)}
                className={`px-4 py-2 rounded-lg text-xs font-subheading font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedAssetIdx === idx
                    ? 'bg-[#F5A623] text-black shadow-sm'
                    : 'bg-neutral-50 text-neutral-600 hover:text-black hover:bg-neutral-100 border border-neutral-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-8">
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100">
              <img
                src={activeAsset.image}
                alt={activeAsset.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-[#F5A623] text-black font-bold">
                  {activeAsset.name}
                </span>
                <div className="text-white text-sm font-subheading font-medium mt-2">{activeAsset.tagline}</div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-neutral-950 font-subheading">{activeAsset.name}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{activeAsset.description}</p>

                <div className="flex flex-wrap gap-2">
                  {activeAsset.subtypes.map((sub) => (
                    <span
                      key={sub}
                      className="text-xs px-2.5 py-1 rounded-md bg-white border border-neutral-200 text-neutral-700"
                    >
                      {sub}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-white border border-red-100 space-y-1.5">
                    <div className="text-[11px] font-bold text-red-700 uppercase tracking-wider">Key Risks</div>
                    <ul className="space-y-1 text-xs text-neutral-600">
                      {activeAsset.keyChallenges.slice(0, 2).map((ch) => (
                        <li key={ch} className="flex items-start gap-1.5">
                          <span className="text-red-500 font-bold">•</span>
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-amber-200 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#E09618] uppercase tracking-wider">Our Care</div>
                    <ul className="space-y-1 text-xs text-neutral-700">
                      {activeAsset.ourCareSolutions.slice(0, 2).map((sol) => (
                        <li key={sol} className="flex items-start gap-1.5">
                          <span className="text-[#E09618] font-bold">✓</span>
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  onClick={() => onOpenAssessment(activeAsset.name)}
                  className="px-5 py-2.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  Assess My {activeAsset.name}
                </button>
                <Link
                  to={`/assets#${activeAsset.id}`}
                  className="text-xs font-subheading font-bold text-neutral-800 hover:text-[#E09618] uppercase tracking-wider"
                >
                  Full Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REAL ASSETS CURRENTLY UNDER CARE (8 FIELD PHOTOS) */}
      <ActivePortfolioSection onOpenAssessment={onOpenAssessment} compact />

      {/* 5. HOW WE CARE & LEVELS OF CARE */}
      <section className="py-16 md:py-20 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          {/* Compact 6-Step Strip */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="space-y-2">
                <div className="yellow-rule" />
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                  6-Stage Operating Cycle
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display">
                  How We Care & Service Tiers
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-subheading font-bold text-neutral-950 uppercase tracking-wider hover:text-[#F5A623]"
              >
                <span>Explore Services & Process</span>
                <ArrowRight className="w-4 h-4 text-[#F5A623]" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {HOW_WE_WORK_STEPS.map((step) => (
                <div key={step.step} className="p-4 rounded-2xl bg-white border border-neutral-200 space-y-1.5">
                  <span className="text-xl font-bold font-display text-[#E09618]">{step.step}</span>
                  <h3 className="text-xs font-bold text-neutral-950 font-subheading uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-[11px] text-neutral-600 leading-snug">{step.lead}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Levels of Care */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARE_LEVELS.map((tier) => (
              <div
                key={tier.level}
                className="bg-white border border-neutral-200 hover:border-neutral-300 rounded-3xl p-6 flex flex-col justify-between transition-all relative"
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#F5A623] text-black text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {tier.badge}
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
                    <span className="text-xs font-mono font-bold text-[#E09618] tracking-widest">
                      {tier.level}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-50 border border-neutral-200 text-neutral-600 font-semibold">
                      {tier.code}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-neutral-950 font-subheading">{tier.name}</h3>
                    <p className="text-xs text-[#E09618] font-medium mt-0.5">{tier.tagline}</p>
                  </div>

                  <p className="text-xs text-neutral-600 leading-relaxed">{tier.scopeSummary}</p>

                  <ul className="space-y-1.5 text-xs text-neutral-700 pt-1">
                    {tier.keyFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E09618] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-5 border-t border-neutral-100">
                  <button
                    onClick={() => onOpenAssessment(tier.name)}
                    className="w-full py-2.5 rounded-lg bg-neutral-950 hover:bg-[#F5A623] hover:text-black text-white font-subheading font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Select {tier.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHO WE SERVE & REFERRAL PARTNER BANNER */}
      <section className="py-16 md:py-20 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="yellow-rule" />
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                Built For Remote & Busy Owners
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display">
                Who We Serve
              </h2>
            </div>

            <Link
              to="/about#owners"
              className="inline-flex items-center gap-2 text-xs font-subheading font-bold text-neutral-950 uppercase tracking-wider hover:text-[#F5A623]"
            >
              <span>See Owner Scenarios & FAQ</span>
              <ArrowRight className="w-4 h-4 text-[#F5A623]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TARGET_OWNERS.map((owner) => (
              <div
                key={owner.id}
                className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2"
              >
                <h3 className="text-base font-bold text-neutral-950 font-subheading">{owner.title}</h3>
                <p className="text-xs font-medium text-[#E09618]">{owner.tagline}</p>
                <p className="text-xs text-neutral-600 leading-relaxed pt-1">{owner.bellbraySolution}</p>
              </div>
            ))}
          </div>

          {/* Referral Partner Card */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <span className="text-xs font-mono font-bold uppercase text-[#E09618] tracking-wider">
                ★ Bellbray Partner Network
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 font-subheading">
                Know a Property Owner Who Needs Care?
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600">
                Refer NRI families or property owners across India and receive formal referral appreciation upon onboarding.
              </p>
            </div>
            <Link
              to="/referral"
              className="px-6 py-3 rounded-xl bg-neutral-950 hover:bg-[#F5A623] hover:text-black text-white font-subheading font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 flex-shrink-0 shadow-sm"
            >
              <span>Explore Referral Program</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. ASSESSMENT & CONTACT CTA */}
      <section className="py-16 md:py-24 bg-neutral-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-800 border border-neutral-700 text-xs font-mono text-[#F5A623]">
            <span>Peace of mind for today. A stronger asset tomorrow.</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold text-white font-display">
            Connect Your Property With <br />
            <span className="text-[#F5A623]">Reliable Asset Care</span>
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Schedule an initial baseline assessment for your plot, villa, commercial, or industrial asset anywhere in India.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenAssessment()}
              className="px-8 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer hover:-translate-y-0.5"
            >
              Request an Asset Assessment
            </button>

            <a
              href={`tel:${BELLBRAY_CONFIG.contact.phone.replace(/\s+/g, '')}`}
              className="px-6 py-3.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 font-mono"
            >
              <Phone className="w-4 h-4 text-[#F5A623]" />
              <span>{BELLBRAY_CONFIG.contact.phoneDisplay}</span>
            </a>

            <a
              href={`https://wa.me/${BELLBRAY_CONFIG.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
