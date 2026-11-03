import React from 'react';
import {
  CheckCircle2,
  Camera,
  MapPin,
  ClipboardList,
} from 'lucide-react';
import { HOW_WE_WORK_STEPS } from '../data/bellbrayData';

interface HowWeCarePageProps {
  onOpenAssessment: () => void;
}

export const HowWeCarePage: React.FC<HowWeCarePageProps> = ({ onOpenAssessment }) => {
  return (
    <div className="pt-16 pb-20 space-y-20 bg-white text-neutral-900">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Operating Discipline & Methodology
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-neutral-950">
            How We <span className="text-[#F5A623]">Care</span>
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed font-normal">
            Asset care requires a rigorous operating system, not casual favors. We protect your property through an institutional six-stage management cycle backed by verifiable on-site evidence.
          </p>
          <div className="pt-2">
            <span className="px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-mono font-bold text-neutral-900 tracking-widest uppercase">
              WE WATCH. WE CARE. WE COORDINATE. WE REPORT.
            </span>
          </div>
        </div>
      </section>

      {/* 6-Stage Process Detailed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="space-y-8">
          {HOW_WE_WORK_STEPS.map((step) => (
            <div
              key={step.step}
              className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm"
            >
              <div className="lg:col-span-2 flex flex-col items-start lg:items-center justify-center lg:border-r border-neutral-200 lg:pr-6">
                <span className="text-5xl sm:text-6xl font-black font-display text-[#E09618]">
                  {step.step}
                </span>
                <span className="text-[11px] font-mono uppercase text-neutral-500 mt-1 font-bold">
                  STAGE {step.step}
                </span>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <h2 className="text-2xl font-bold text-neutral-950 font-display">
                  {step.title}
                </h2>
                <div className="text-sm font-semibold text-[#E09618]">{step.lead}</div>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="lg:col-span-4 p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="text-[11px] font-mono text-[#E09618] uppercase font-bold tracking-wider">
                  Operational Checklist Focus:
                </div>
                <ul className="space-y-1.5 text-xs text-neutral-700">
                  {step.focusPoints.map((fp, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E09618] flex-shrink-0" />
                      <span>{fp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Bellbray Inspection Report Protocol */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="yellow-rule" />
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
                Verification Protocol
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 font-display tracking-tight">
                What Goes Into Every Inspection Report
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                When our care coordinators visit your asset, they do not just take a quick snapshot. They execute a 50-point physical audit cataloging the property's health and perimeter security.
              </p>
              <div className="space-y-3 pt-2 text-xs text-neutral-700">
                <div className="flex items-start gap-2.5">
                  <Camera className="w-4 h-4 text-[#E09618] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-neutral-950">Timestamped Visual Evidence:</strong> High-resolution photos showing boundaries, entrance gates, walls, and interior rooms.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E09618] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-neutral-950">GPS Coordinate Tagging:</strong> Verifying the physical presence of the field coordinator at the exact location.
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ClipboardList className="w-4 h-4 text-[#E09618] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-neutral-950">Actionable Engineering Notes:</strong> Clear status for each item (Pass / Needs Attention / Urgent Action Required).
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                <div className="text-xs font-mono text-[#E09618] uppercase font-bold">
                  Document Architecture
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-100 text-neutral-700 font-bold">
                  STANDARD FIELD DOSSIER
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { section: 'Section 1: Boundary & Fence', desc: 'Survey stones, compound walls, gate locks, weed growth, encroaching foliage.' },
                  { section: 'Section 2: Civil & Structural', desc: 'Terrace waterproofing, wall plaster cracks, rainwater gutter flow, drainage.' },
                  { section: 'Section 3: Utilities & Mechanical', desc: 'Electricity meter reading, water sump/borewell functioning, electrical breakers.' },
                  { section: 'Section 4: Interior & Health', desc: 'Moisture patches, window seals, termite or pest indicators, air quality check.' },
                  { section: 'Section 5: Tenant Compliance', desc: 'Cleanliness audit, unauthorized structural modifications, subletting check.' },
                  { section: 'Section 6: Vendor Works Audit', desc: 'Verification of contractor progress, materials delivered, milestone sign-offs.' },
                ].map((sec, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/80 space-y-1">
                    <div className="font-semibold text-neutral-950">{sec.section}</div>
                    <div className="text-[11px] text-neutral-600 leading-relaxed">{sec.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <h2 className="text-3xl font-extrabold text-neutral-950 font-display">
          Experience Structured Asset Care
        </h2>
        <p className="text-neutral-600 text-sm max-w-xl mx-auto">
          Start by scheduling an initial baseline assessment with our team in Tirupur & Coimbatore. We will review your property and define a customized care scope.
        </p>
        <div className="pt-2">
          <button
            onClick={onOpenAssessment}
            className="px-8 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-sm"
          >
            Request a Baseline Assessment
          </button>
        </div>
      </section>
    </div>
  );
};
