import React from 'react';
import {
  Globe,
  Compass,
  Briefcase,
  Home,
  Map,
  Building,
  Shield,
} from 'lucide-react';
import { TARGET_OWNERS } from '../data/bellbrayData';

interface ForOwnersPageProps {
  onOpenAssessment: () => void;
}

export const ForOwnersPage: React.FC<ForOwnersPageProps> = ({ onOpenAssessment }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Globe': return <Globe className="w-5 h-5 text-[#E09618]" />;
      case 'Compass': return <Compass className="w-5 h-5 text-[#E09618]" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-[#E09618]" />;
      case 'Home': return <Home className="w-5 h-5 text-[#E09618]" />;
      case 'Map': return <Map className="w-5 h-5 text-[#E09618]" />;
      case 'Building': return <Building className="w-5 h-5 text-[#E09618]" />;
      default: return <Shield className="w-5 h-5 text-[#E09618]" />;
    }
  };

  return (
    <div className="pt-16 pb-20 space-y-20 bg-white text-neutral-900">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F5A623]">
            <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
            Owner Solutions
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight text-neutral-950">
            For Property <span className="text-[#F5A623]">Owners</span>
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed font-normal">
            Whether you are an NRI living across the globe, a professional based in another Indian city, or managing inherited family land in Tamil Nadu, Bellbray acts as your dedicated local custodian.
          </p>
        </div>
      </section>

      {/* Owner Segments Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TARGET_OWNERS.map((owner) => (
            <div
              key={owner.id}
              className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm hover:border-neutral-300 transition-colors"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-neutral-50 border border-neutral-200 flex items-center justify-center">
                  {getIcon(owner.iconName)}
                </div>

                <div>
                  <h2 className="text-xl font-bold text-neutral-950 font-display">
                    {owner.title}
                  </h2>
                  <p className="text-xs font-semibold text-[#E09618] mt-1">
                    {owner.tagline}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-neutral-100">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-bold">
                    Real Challenges You Encounter:
                  </div>
                  <ul className="space-y-1.5 text-xs text-neutral-600">
                    {owner.painPoints.map((pp, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-red-500 font-bold">•</span>
                        <span>{pp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 space-y-3">
                <div className="p-3.5 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs text-neutral-700 leading-relaxed">
                  <strong className="text-neutral-950 block mb-1">Bellbray Solution:</strong>
                  {owner.bellbraySolution}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Real Owner Questions Answered */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center space-y-3">
            <div className="yellow-rule mx-auto" />
            <h2 className="text-3xl font-extrabold text-neutral-950 font-display">
              Questions Property Owners Regularly Ask Us
            </h2>
            <p className="text-neutral-600 text-sm max-w-xl mx-auto">
              Straightforward answers regarding how we protect, visit, and report on your property in Tamil Nadu.
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm">
            {[
              {
                q: 'How do I know your team actually visited my property?',
                a: 'Every inspection report includes timestamped photographs, GPS coordinates matching your property boundary, and date-stamped video walkthroughs hosted on a secure digital drive. You receive undeniable physical proof of inspection.',
              },
              {
                q: 'What if a repair or urgent maintenance issue is detected?',
                a: 'If our inspector spots an urgent issue (such as a water leak, damaged gate, or broken fence), we notify you immediately with photographs. We gather verified local vendor quotes, submit them for your authorization, and supervise the work to completion.',
              },
              {
                q: 'Do you take any commissions if I decide to sell or rent in the future?',
                a: 'No. Bellbray is strictly an Asset Care Management company, not a brokerage. We do not solicit sales or charge transaction brokerages. Our only loyalty is to you as the asset owner.',
              },
              {
                q: 'How do you coordinate with tenants if the property is rented?',
                a: 'We act as a formal third-party inspector. We schedule visits with tenant agreement, document move-in condition, conduct mid-tenancy maintenance checks, and log wear-and-tear so there are never deposit disputes upon lease termination.',
              },
            ].map((faq, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm space-y-2">
                <div className="text-sm sm:text-base font-bold text-neutral-950 font-display flex items-center gap-2">
                  <span className="text-[#E09618] font-mono">Q:</span> {faq.q}
                </div>
                <div className="text-neutral-600 leading-relaxed pl-5 border-l-2 border-neutral-200 text-xs sm:text-sm">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={onOpenAssessment}
              className="px-8 py-3.5 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider cursor-pointer shadow-sm"
            >
              Request an Asset Assessment for Your Property
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
