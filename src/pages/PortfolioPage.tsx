import React from 'react';
import { ShieldCheck, Camera, ClipboardCheck, MapPin } from 'lucide-react';
import { ActivePortfolioSection } from '../components/ActivePortfolioSection';

interface PortfolioPageProps {
  onOpenAssessment: (assetType?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onOpenAssessment }) => {
  return (
    <div className="pt-14 pb-20 space-y-14 bg-white text-neutral-900">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#E09618]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
            Live Field Portfolio · 10+ Properties Under Our Care
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold font-display text-neutral-950">
            Our <span className="text-[#F5A623]">Portfolio</span>
          </h1>
          <p className="text-base sm:text-lg font-subheading text-neutral-600 leading-relaxed">
            Real assets we inspect, maintain, and monitor on the ground, including agricultural farmland, multi-unit rental homes, and new NRI homes under construction.
          </p>
        </div>

        {/* Quick Portfolio Trust Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
          {[
            { label: 'Active Properties', value: '10+ Assets', sub: 'Currently under regular care' },
            { label: 'Asset Categories', value: 'Farmland, Rentals & Builds', sub: 'Across Tamil Nadu & India' },
            { label: 'Visit Updates', value: 'GPS Photo Reports', sub: 'Sent after every site visit' },
            { label: 'Our Commitment', value: 'Owner-Only Focus', sub: 'No brokerage or sales pressure' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-1"
            >
              <div className="text-[11px] font-mono uppercase text-neutral-500">{stat.label}</div>
              <div className="text-base sm:text-lg font-bold font-subheading text-neutral-950">{stat.value}</div>
              <div className="text-xs text-neutral-600">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Field Gallery (All 8 Real Site Photos) */}
      <ActivePortfolioSection onOpenAssessment={onOpenAssessment} />

      {/* What Owners Receive From Every Visit */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-10 space-y-8 shadow-sm">
          <div className="max-w-2xl space-y-2">
            <div className="yellow-rule" />
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-950 font-display">
              What Owners Receive From Every Site Visit
            </h2>
            <p className="text-sm text-neutral-600">
              Whether you are a business owner in another city or an NRI family living abroad, you always stay informed on your property.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <Camera className="w-5 h-5 text-[#E09618]" />,
                title: 'Clear Photos & Videos',
                desc: 'Clean visual updates of boundaries, rooms, meters, or ongoing construction stages.',
              },
              {
                icon: <MapPin className="w-5 h-5 text-[#E09618]" />,
                title: 'GPS Visit Proof',
                desc: 'Every check includes location and date details confirming our team visited in person.',
              },
              {
                icon: <ClipboardCheck className="w-5 h-5 text-[#E09618]" />,
                title: 'Simple Action Notes',
                desc: 'Straightforward summary of what looks good and what repairs or clearing may be needed.',
              },
              {
                icon: <ShieldCheck className="w-5 h-5 text-[#E09618]" />,
                title: 'Fair Repair Quotes',
                desc: 'We check local vendor quotes and supervise the work on-site after your approval.',
              },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2">
                <div className="w-9 h-9 rounded-xl bg-white border border-neutral-200 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-base font-bold text-neutral-950 font-subheading">{item.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-100">
            <span className="text-xs text-neutral-600">
              Want us to inspect and care for your farmland, rental building, or new construction?
            </span>
            <button
              onClick={() => onOpenAssessment('Portfolio Assessment')}
              className="px-6 py-3 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-subheading font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
            >
              Request an Asset Assessment
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
