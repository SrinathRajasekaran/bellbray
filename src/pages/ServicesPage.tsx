import React from 'react';
import {
  FileCheck2,
  Wrench,
  Shield,
  Briefcase,
  Users,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/bellbrayData';

interface ServicesPageProps {
  onOpenAssessment: (serviceName?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenAssessment }) => {
  const getIcon = (code: string) => {
    switch (code) {
      case 'SVC-01': return <FileCheck2 className="w-6 h-6 text-[#F5A623]" />;
      case 'SVC-02': return <Wrench className="w-6 h-6 text-[#F5A623]" />;
      case 'SVC-03': return <Shield className="w-6 h-6 text-[#F5A623]" />;
      case 'SVC-04': return <Briefcase className="w-6 h-6 text-[#F5A623]" />;
      case 'SVC-05': return <Users className="w-6 h-6 text-[#F5A623]" />;
      case 'SVC-06': return <Layers className="w-6 h-6 text-[#F5A623]" />;
      default: return <FileCheck2 className="w-6 h-6 text-[#F5A623]" />;
    }
  };

  return (
    <div className="pt-24 pb-20 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Confirmed Operating Capabilities
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-white">
            Service <span className="text-[#F5A623]">Architecture</span>
          </h1>
          <p className="text-lg text-neutral-300 leading-relaxed font-normal">
            Bellbray organizes its operational capabilities into six distinct service categories. Every service is governed by standard operating procedures, independent quality checks, and transparent owner reporting.
          </p>
        </div>
      </section>

      {/* Services List Detailed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICE_CATEGORIES.map((svc) => (
            <div
              key={svc.id}
              id={svc.id}
              className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 hover:border-neutral-700 transition-colors scroll-mt-28"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                      {getIcon(svc.code)}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-[#F5A623] uppercase font-bold">
                        {svc.code} · {svc.category}
                      </span>
                      <h2 className="text-xl font-bold text-white font-display">
                        {svc.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-neutral-300 leading-relaxed">
                  {svc.longDesc}
                </p>

                <div className="space-y-2 pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#F5A623] font-bold">
                    Key Deliverables & Responsibilities:
                  </div>
                  <ul className="space-y-2 text-xs text-neutral-300">
                    {svc.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-800 space-y-3">
                <div className="text-xs text-neutral-400">
                  <strong className="text-neutral-300">Ideal For:</strong> {svc.idealFor}
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => onOpenAssessment(svc.title)}
                    className="px-4 py-2 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Inquire About {svc.title}
                  </button>
                  <span className="text-[11px] font-mono text-neutral-500">
                    Avinashi · Tirupur Hub
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Operational Assurance Note */}
      <section className="bg-[#0E0E0E] border-t border-neutral-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="text-xs font-mono text-[#F5A623] uppercase tracking-wider font-bold">
            Operational Integrity Rule
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
            We Only Deliver What We Have Operationally Confirmed
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Bellbray never exaggerates capabilities or promises services we cannot systematically supervise. Every service listed above is backed by dedicated field personnel, verified vendor networks in Western Tamil Nadu, and documented standard operating procedures.
          </p>
        </div>
      </section>
    </div>
  );
};
