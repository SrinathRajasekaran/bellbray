import React from 'react';
import {
  FileCheck2,
  Wrench,
  Shield,
  Briefcase,
  Users,
  Layers,
  CheckCircle2,
  Camera,
  MapPin,
  ClipboardList,
  AlertCircle,
} from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  HOW_WE_WORK_STEPS,
  CARE_LEVELS,
} from '../data/bellbrayData';

interface ServicesPageProps {
  onOpenAssessment: (serviceOrLevelName?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenAssessment }) => {
  const getIcon = (code: string) => {
    switch (code) {
      case 'SVC-01': return <FileCheck2 className="w-5 h-5 text-[#E09618]" />;
      case 'SVC-02': return <Wrench className="w-5 h-5 text-[#E09618]" />;
      case 'SVC-03': return <Shield className="w-5 h-5 text-[#E09618]" />;
      case 'SVC-04': return <Briefcase className="w-5 h-5 text-[#E09618]" />;
      case 'SVC-05': return <Users className="w-5 h-5 text-[#E09618]" />;
      case 'SVC-06': return <Layers className="w-5 h-5 text-[#E09618]" />;
      default: return <FileCheck2 className="w-5 h-5 text-[#E09618]" />;
    }
  };

  return (
    <div className="pt-14 pb-20 space-y-20 bg-white text-neutral-900">
      {/* Header + Quick Section Jump Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Services, 6-Step Process & Care Plans
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold font-display text-neutral-950">
            Services & <span className="text-[#F5A623]">Care Plans</span>
          </h1>
          <p className="text-base sm:text-lg font-subheading text-neutral-600 leading-relaxed">
            Six core services delivered through a clear six-step process and four flexible care levels tailored to your property.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-1 text-xs font-subheading font-bold uppercase tracking-wider">
          <a href="#services-list" className="px-4 py-2 rounded-lg bg-neutral-100 hover:bg-[#F5A623] hover:text-black text-neutral-800 transition-colors">
            01 · Services
          </a>
          <a href="#process" className="px-4 py-2 rounded-lg bg-neutral-100 hover:bg-[#F5A623] hover:text-black text-neutral-800 transition-colors">
            02 · How We Care
          </a>
          <a href="#levels" className="px-4 py-2 rounded-lg bg-neutral-100 hover:bg-[#F5A623] hover:text-black text-neutral-800 transition-colors">
            03 · Care Levels
          </a>
        </div>
      </section>

      {/* 1. 6 Specialized Services */}
      <section id="services-list" className="max-w-7xl mx-auto px-4 sm:px-6 scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_CATEGORIES.map((svc) => (
            <div
              key={svc.id}
              id={svc.id}
              className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-sm hover:border-neutral-300 transition-colors scroll-mt-28"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-neutral-100 pb-4">
                  <div className="w-11 h-11 rounded-2xl bg-neutral-50 border border-neutral-200 flex items-center justify-center flex-shrink-0">
                    {getIcon(svc.code)}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#E09618] uppercase font-bold">
                      {svc.code} · {svc.category}
                    </span>
                    <h2 className="text-xl font-bold text-neutral-950 font-display">
                      {svc.title}
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-neutral-600 leading-relaxed">
                  {svc.longDesc}
                </p>

                <ul className="space-y-2 text-xs text-neutral-700 pt-1">
                  {svc.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E09618] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-neutral-100 space-y-3">
                <div className="text-xs text-neutral-600">
                  <strong className="text-neutral-900 font-subheading">Ideal For:</strong> {svc.idealFor}
                </div>
                <button
                  onClick={() => onOpenAssessment(svc.title)}
                  className="px-4 py-2 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  Inquire About {svc.title}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. HOW WE CARE (6-STAGE OPERATING CYCLE + REPORT STRUCTURE) */}
      <section id="process" className="bg-neutral-50 border-y border-neutral-200 py-16 md:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <div className="yellow-rule" />
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
              Operating Discipline
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display">
              How We Care: 6-Stage Cycle
            </h2>
            <p className="text-sm font-subheading text-neutral-600 leading-relaxed">
              Every inspection and repair follows a documented cycle: WE WATCH. WE CARE. WE COORDINATE. WE REPORT.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HOW_WE_WORK_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-white border border-neutral-200 rounded-2xl p-6 space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold font-display text-[#E09618]">
                    {step.step}
                  </span>
                  <span className="text-[10px] font-mono uppercase text-neutral-500 font-bold">
                    Stage {step.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-neutral-950 font-subheading">{step.title}</h3>
                <p className="text-xs font-medium text-[#E09618]">{step.lead}</p>
                <p className="text-xs text-neutral-600 leading-relaxed">{step.description}</p>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-100">
                  {step.focusPoints.map((fp) => (
                    <span
                      key={fp}
                      className="text-[11px] px-2 py-0.5 rounded bg-neutral-50 text-neutral-700 border border-neutral-200"
                    >
                      {fp}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Inspection Report Standard */}
          <div className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                Verification Standard
              </div>
              <h3 className="text-2xl font-bold text-neutral-950 font-subheading">
                What Goes Into Every Inspection Report
              </h3>
              <div className="space-y-3 text-xs text-neutral-700">
                <div className="flex items-start gap-2.5">
                  <Camera className="w-4 h-4 text-[#E09618] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-neutral-950">Timestamped Photos & Video:</strong> Clear visual proof of boundaries, walls, and interiors.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E09618] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-neutral-950">GPS Coordinates:</strong> Verifying on-site coordinator presence at your asset.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ClipboardList className="w-4 h-4 text-[#E09618] flex-shrink-0 mt-0.5" />
                  <span><strong className="text-neutral-950">Actionable Notes:</strong> Clear status flags (Pass / Attention Needed / Urgent).</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                { section: '1. Boundary & Fence', desc: 'Survey stones, compound walls, gate locks, and clearing status.' },
                { section: '2. Civil & Structural', desc: 'Terrace waterproofing, plaster cracks, and rainwater drainage.' },
                { section: '3. Utilities & Power', desc: 'Meter readings, sump/borewell operation, and breakers.' },
                { section: '4. Interior & Health', desc: 'Moisture patches, window seals, pest signs, and airing.' },
                { section: '5. Tenant Compliance', desc: 'Cleanliness audit and unauthorized alteration checks.' },
                { section: '6. Vendor Works Audit', desc: 'Material verification and milestone sign-offs.' },
              ].map((sec) => (
                <div key={sec.section} className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/80 space-y-1">
                  <div className="font-semibold font-subheading text-neutral-950">{sec.section}</div>
                  <div className="text-[11px] text-neutral-600">{sec.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. LEVELS OF ASSET CARE */}
      <section id="levels" className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12 scroll-mt-24">
        <div className="max-w-3xl space-y-3">
          <div className="yellow-rule" />
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            Care Plans
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-950 font-display">
            4 Levels of Asset Care
          </h2>
          <p className="text-sm font-subheading text-neutral-600 leading-relaxed">
            Pick the care plan that matches your property type, visit schedule, and repair supervision needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARE_LEVELS.map((level) => (
            <div
              key={level.level}
              className="bg-white border border-neutral-200 rounded-3xl p-6 flex flex-col justify-between space-y-5 shadow-sm hover:border-neutral-300 transition-all relative"
            >
              {level.badge && (
                <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#F5A623] text-black text-[10px] font-bold uppercase tracking-wider shadow-sm">
                  {level.badge}
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                  <span className="text-xs font-mono font-bold text-[#E09618] tracking-widest">
                    {level.level}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200 text-neutral-700 font-bold">
                    {level.code}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-neutral-950 font-subheading">{level.name}</h3>
                  <p className="text-xs text-[#E09618] font-medium mt-0.5">{level.tagline}</p>
                </div>

                <p className="text-xs text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
                  {level.scopeSummary}
                </p>

                <ul className="space-y-2 text-xs text-neutral-700 pt-1">
                  {level.keyFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E09618] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-neutral-100 space-y-3">
                <div className="text-[11px] text-neutral-600">
                  <strong className="text-neutral-950">Best for:</strong> {level.recommendedFor}
                </div>
                <button
                  onClick={() => onOpenAssessment(level.name)}
                  className="w-full py-2.5 rounded-xl bg-neutral-950 hover:bg-[#F5A623] hover:text-black text-white font-subheading font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                >
                  Select {level.name}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Scope Pricing Note */}
        <div className="bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#E09618]">
              <AlertCircle className="w-4 h-4 text-[#E09618]" />
              Transparent Custom Scoping
            </div>
            <h3 className="text-xl font-bold text-neutral-950 font-subheading">
              Tailored Quotes Based on Asset Type, Size & Visit Frequency
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              We quote transparently after reviewing your property location, area, and care scope, with no inflated flat rates or hidden commissions.
            </p>
          </div>
          <button
            onClick={() => onOpenAssessment('Price Scope Evaluation')}
            className="px-6 py-3 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm flex-shrink-0"
          >
            Request Custom Quote
          </button>
        </div>
      </section>
    </div>
  );
};
