import React from 'react';
import { Link } from 'react-router-dom';
import {
  Printer,
  ArrowLeft,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Globe,
  Building,
  Home,
  Layers,
  Sparkles,
  Clock,
  Compass,
} from 'lucide-react';
import { BELLBRAY_CONFIG, CARE_LEVELS } from '../data/bellbrayData';

export const BrochurePage: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 font-sans print:bg-white print:p-0">
      {/* Top Floating Control Bar (Hidden during Print) */}
      <div className="sticky top-0 z-50 bg-neutral-950 text-white px-4 py-3 shadow-xl border-b border-neutral-800 print:hidden">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </Link>
            <div className="h-4 w-px bg-neutral-700 hidden sm:block" />
            <div className="text-xs text-neutral-300 font-mono hidden sm:block">
              BELLBRAY — Official 4-Page Corporate A4 Brochure
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] text-neutral-400 font-mono hidden md:inline">
              Tip: Set Margins to "None" & enable "Background graphics"
            </span>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#F5A623] hover:bg-[#E09618] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Printable Document Container */}
      <div className="py-6 sm:py-10 print:py-0 print:m-0 flex flex-col items-center">
        {/* ==================================================================== */}
        {/* PAGE 1: FRONT COVER — EXECUTIVE & INSTITUTIONAL                      */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-10 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-200 print:border-none">
          {/* Top Yellow Accent Bar */}
          <div className="h-2.5 w-full bg-[#F5A623]" />

          <div className="p-10 sm:p-14 flex-1 flex flex-col justify-between">
            {/* Header: Logo & Badge */}
            <div className="flex items-start justify-between border-b border-neutral-200 pb-8">
              <div>
                <img
                  src="/brand/bellbray-logo.png"
                  alt="BELLBRAY Asset Care Management"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
                <div className="text-[11px] font-mono tracking-widest uppercase text-neutral-500 mt-2">
                  Asset Care Management Division
                </div>
              </div>
              <div className="text-right">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-neutral-900 text-[#F5A623] text-[10px] font-mono font-bold uppercase tracking-wider">
                  Official Corporate Profile
                </div>
                <div className="text-[10px] font-mono text-neutral-500 mt-1">
                  Operating All Over India
                </div>
              </div>
            </div>

            {/* Central Hero Block */}
            <div className="my-auto py-8 space-y-6">
              <div className="space-y-2">
                <div className="inline-block px-3 py-1 bg-amber-50 border border-amber-200 rounded text-amber-800 text-[11px] font-mono font-bold tracking-widest uppercase">
                  Institutional Asset Stewardship
                </div>
                <h1 className="text-5xl sm:text-6xl font-black font-display tracking-tight text-neutral-950 leading-none">
                  YOUR ASSET.<br />
                  <span className="text-[#F5A623]">OUR CARE.</span>
                </h1>
              </div>

              <div className="w-16 h-1.5 bg-[#F5A623]" />

              <p className="text-lg sm:text-xl text-neutral-800 font-medium leading-relaxed max-w-xl">
                We don’t just manage properties. <br />
                <strong className="text-neutral-950 font-extrabold">We care for assets.</strong>
              </p>

              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-xl">
                Bellbray connects property owners, overseas families, and real estate investors with their physical assets through structured inspections, maintenance coordination, vendor management, and unvarnished, transparent reporting across India.
              </p>

              {/* Cover Image Feature */}
              <div className="relative aspect-[21/9] rounded-xl overflow-hidden bg-neutral-950 border border-neutral-200 shadow-sm mt-4">
                <img
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80"
                  alt="Bellbray Architecture and Asset Oversight"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white text-xs">
                  <span className="font-mono text-[#F5A623] text-[11px] uppercase tracking-wider">
                    Vigilant Ground Management
                  </span>
                  <span className="text-[11px] text-neutral-300 font-mono">
                    Every Visit Documented
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Strip: 4 Pillars of Trust */}
            <div className="border-t border-neutral-200 pt-6">
              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200">
                  <div className="text-[10px] font-mono text-[#E09618] uppercase font-bold">Pillar 01</div>
                  <div className="text-xs font-bold text-neutral-900 mt-0.5">Fiduciary Alignment</div>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200">
                  <div className="text-[10px] font-mono text-[#E09618] uppercase font-bold">Pillar 02</div>
                  <div className="text-xs font-bold text-neutral-900 mt-0.5">Checklist Rigor</div>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200">
                  <div className="text-[10px] font-mono text-[#E09618] uppercase font-bold">Pillar 03</div>
                  <div className="text-xs font-bold text-neutral-900 mt-0.5">Photographic Proof</div>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200">
                  <div className="text-[10px] font-mono text-[#E09618] uppercase font-bold">Pillar 04</div>
                  <div className="text-xs font-bold text-neutral-900 mt-0.5">Responsive Presence</div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-100">
                <span>Headquarters: Tirupur, Tamil Nadu</span>
                <span>Operating All Over India</span>
                <span>Page 01 of 04</span>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* PAGE 2: BRAND PHILOSOPHY & ASSETS WE CARE FOR                        */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-10 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-200 print:border-none">
          <div className="h-2.5 w-full bg-neutral-900" />

          <div className="p-10 sm:p-14 flex-1 flex flex-col justify-between space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
                Section 01 · Scope of Care
              </span>
            </div>

            {/* Section 1: The Absentee Owner Challenge */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                The Absentee Owner Dilemma
              </div>
              <h2 className="text-2xl font-black font-display text-neutral-950">
                Why Distance Erodes Asset Value
              </h2>
              <p className="text-xs text-neutral-600 leading-relaxed">
                When property owners reside in other states or overseas, assets quickly become vulnerable to boundary disputes, neglected monsoon damage, wild weed overgrowth, unpaid utilities, or unauthorized dumping. Relying on casual favors from acquaintances creates delays and awkwardness. Bellbray replaces uncertainty with contractual, institutional diligence.
              </p>
            </div>

            {/* Section 2: 4 Core Asset Verticals */}
            <div className="space-y-3">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Asset Verticals
              </div>
              <h3 className="text-xl font-bold font-display text-neutral-950">
                Assets Entrusted to Bellbray
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {/* Vertical 1: Land */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                  <div className="flex items-center gap-2 text-neutral-950 font-bold text-xs uppercase font-display">
                    <Compass className="w-4 h-4 text-[#E09618]" />
                    <span>01. Land & Plot Assets</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    Residential layouts, agricultural acreage, highway parcels, and investment land.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Boundary stone & perimeter verification</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Encroachment & illegal dumping deterrence</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Periodic brush clearance & signposting</span>
                    </li>
                  </ul>
                </div>

                {/* Vertical 2: Residential */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                  <div className="flex items-center gap-2 text-neutral-950 font-bold text-xs uppercase font-display">
                    <Home className="w-4 h-4 text-[#E09618]" />
                    <span>02. Residential Assets</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    Unoccupied villas, ancestral bungalows, independent houses, and locked apartments.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Interior airing, ventilation & plumbing flush</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Roof seepage & monsoon dampness checks</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Deep cleaning & pest management coordination</span>
                    </li>
                  </ul>
                </div>

                {/* Vertical 3: Commercial */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                  <div className="flex items-center gap-2 text-neutral-950 font-bold text-xs uppercase font-display">
                    <Building className="w-4 h-4 text-[#E09618]" />
                    <span>03. Commercial Premises</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    Office complexes, retail shops, showrooms, and business premises.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Common area infrastructure auditing</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Tenant lease compliance & alteration logs</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Electrical & fire safety system coordination</span>
                    </li>
                  </ul>
                </div>

                {/* Vertical 4: Industrial */}
                <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
                  <div className="flex items-center gap-2 text-neutral-950 font-bold text-xs uppercase font-display">
                    <Layers className="w-4 h-4 text-[#E09618]" />
                    <span>04. Industrial & Sheds</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-relaxed">
                    Factories, textile sheds, logistics warehouses, and industrial plots.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Roof sheeting, gutter & drain clearance</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Security integrity & compound wall auditing</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Rapid emergency dispatch after storms</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Corporate Guarantee Box */}
            <div className="p-4 rounded-xl bg-neutral-950 text-white flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-[#F5A623] uppercase font-bold tracking-wider">
                  Fiduciary Standard
                </div>
                <div className="text-xs font-semibold text-neutral-200">
                  Bellbray represents only the owner. Zero brokerages, zero property sales commissions.
                </div>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#F5A623] flex-shrink-0 ml-4" />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-200">
              <span>BELLBRAY Asset Care Management</span>
              <span>Scope of Assets</span>
              <span>Page 02 of 04</span>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* PAGE 3: SERVICE ARCHITECTURE & LEVELS OF CARE                        */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-10 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-200 print:border-none">
          <div className="h-2.5 w-full bg-[#F5A623]" />

          <div className="p-10 sm:p-14 flex-1 flex flex-col justify-between space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
                Section 02 · Service Capabilities
              </span>
            </div>

            {/* Section 1: The 6 Service Capabilities */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Service Architecture
              </div>
              <h2 className="text-2xl font-black font-display text-neutral-950">
                The 6 Specialized Capabilities
              </h2>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {[
                  {
                    code: 'SVC-01',
                    title: 'Asset Inspection',
                    desc: 'Scheduled visits, 50-point physical condition check, timestamped photos.',
                  },
                  {
                    code: 'SVC-02',
                    title: 'Maintenance Care',
                    desc: 'Plumbing, electrical, structural upkeep, and routine preventive repairs.',
                  },
                  {
                    code: 'SVC-03',
                    title: 'Property Oversight',
                    desc: 'Boundary fence audits, trespass deterrence, and municipal notice tracking.',
                  },
                  {
                    code: 'SVC-04',
                    title: 'Vendor Coordination',
                    desc: 'Contractor quotation vetting, on-site supervision, and milestone validation.',
                  },
                  {
                    code: 'SVC-05',
                    title: 'Rental Monitoring',
                    desc: 'Objective condition documentation at tenant entry/exit and lease audits.',
                  },
                  {
                    code: 'SVC-06',
                    title: 'Portfolio Governance',
                    desc: 'Consolidated executive reports and unified record keeping for multiple holdings.',
                  },
                ].map((s) => (
                  <div key={s.code} className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 space-y-1">
                    <div className="text-[10px] font-mono text-[#E09618] font-bold">{s.code}</div>
                    <div className="text-xs font-bold text-neutral-950 font-display">{s.title}</div>
                    <div className="text-[10px] text-neutral-600 leading-tight">{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: The 4 Levels of Care */}
            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Engagement Tiers
              </div>
              <h3 className="text-xl font-bold font-display text-neutral-950">
                4 Progressive Levels of Care
              </h3>

              <div className="grid grid-cols-2 gap-3">
                {CARE_LEVELS.map((lvl) => (
                  <div
                    key={lvl.code}
                    className="p-3.5 rounded-xl border border-neutral-200 bg-white shadow-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        {lvl.level}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-400 font-bold">{lvl.code}</span>
                    </div>
                    <h4 className="text-sm font-extrabold text-neutral-950 font-display">{lvl.name}</h4>
                    <p className="text-[10px] text-neutral-600 leading-snug">{lvl.tagline}</p>
                    <div className="text-[9px] font-mono text-neutral-500 pt-1 border-t border-neutral-100">
                      Best for: {lvl.recommendedFor}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: The 6-Stage Operating Discipline */}
            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-neutral-700">
                Standard Operating Discipline
              </div>
              <div className="grid grid-cols-6 gap-1.5 text-center">
                {[
                  { n: '01', t: 'UNDERSTAND', d: 'Owner goals' },
                  { n: '02', t: 'ASSESS', d: 'Baseline audit' },
                  { n: '03', t: 'PLAN', d: 'Care calendar' },
                  { n: '04', t: 'COORDINATE', d: 'Field execution' },
                  { n: '05', t: 'MONITOR', d: 'Follow-up checks' },
                  { n: '06', t: 'REPORT', d: 'GPS dossier' },
                ].map((st) => (
                  <div key={st.n} className="p-1.5 rounded bg-white border border-neutral-200">
                    <div className="text-[9px] font-mono font-bold text-[#E09618]">{st.n}</div>
                    <div className="text-[10px] font-bold text-neutral-950">{st.t}</div>
                    <div className="text-[8px] text-neutral-500">{st.d}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-200">
              <span>BELLBRAY Asset Care Management</span>
              <span>Capabilities & Tiers</span>
              <span>Page 03 of 04</span>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* PAGE 4: TARGET CLIENTELE, REFERRALS & OFFICIAL CONTACT               */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-10 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-200 print:border-none">
          <div className="h-2.5 w-full bg-[#F5A623]" />

          <div className="p-10 sm:p-14 flex-1 flex flex-col justify-between space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
                Section 03 · Engagement & Hub
              </span>
            </div>

            {/* Section 1: Who We Partner With */}
            <div className="space-y-2">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Target Clientele
              </div>
              <h2 className="text-2xl font-black font-display text-neutral-950">
                Designed for Responsible Asset Owners
              </h2>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>NRI & Overseas Property Owners</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-snug">
                    Living thousands of miles away in USA, UAE, UK, Singapore, Australia, needing trusted local boots on the ground.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Out-of-Station Owners</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-snug">
                    Residing in Bengaluru, Mumbai, Chennai, or Delhi NCR, unable to make exhausting weekend trips for minor repairs.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Busy Executives & Investors</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-snug">
                    Professionals with zero bandwidth to supervise contractors, negotiate laborers, or handle property emergencies.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Inherited Estate Trustees</span>
                  </div>
                  <p className="text-[11px] text-neutral-600 leading-snug">
                    Families requiring shared, objective third-party proof to preserve ancestral assets peacefully.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 2: Referral Partner Program */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E09618]" />
                  <span className="text-xs font-bold font-display uppercase tracking-wider text-amber-950">
                    Referral Partner Program
                  </span>
                </div>
                <span className="text-[10px] font-mono text-amber-800 bg-white px-2 py-0.5 rounded border border-amber-200 font-semibold">
                  Earn Up to ₹25,000 / Referral
                </span>
              </div>
              <p className="text-[11px] text-neutral-700 leading-relaxed">
                We partner with Chartered Accountants, Real Estate Legal Counsel, Architects, and NRI community leaders. Refer property owners in need of institutional asset care and receive a formal referral honorarium upon onboarding.
              </p>
            </div>

            {/* Section 3: Official Executive Contact Dossier */}
            <div className="p-5 rounded-2xl bg-neutral-950 text-white space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                <div>
                  <div className="text-[10px] font-mono text-[#F5A623] uppercase font-bold tracking-widest">
                    Corporate Headquarters
                  </div>
                  <div className="text-base font-bold text-white font-display">
                    Tirupur, Tamil Nadu, India
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-neutral-400 uppercase">Operating Reach</div>
                  <div className="text-xs font-bold text-[#F5A623] font-mono">ALL OVER INDIA</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase">Direct Phone</div>
                  <div className="text-white font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span>{BELLBRAY_CONFIG.contact.phoneDisplay}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase">Official Email</div>
                  <div className="text-white font-bold flex items-center gap-1.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span className="truncate">{BELLBRAY_CONFIG.contact.email}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase">WhatsApp Channel</div>
                  <div className="text-emerald-400 font-bold">Available 24/7 for NRIs</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] text-neutral-400 uppercase">Official Web Portal</div>
                  <div className="text-[#F5A623] font-bold">bellbray.com</div>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-800 text-[9px] text-neutral-400 leading-tight">
                <strong>Corporate Notice:</strong> Bellbray Asset Care Management provides physical property inspection, maintenance coordination, and asset oversight. Bellbray is not a property brokerage or financial sales agency.
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-200">
              <span>© {new Date().getFullYear()} BELLBRAY Asset Care Management</span>
              <span>Official Corporate Brochure</span>
              <span>Page 04 of 04</span>
            </div>
          </div>
        </section>
      </div>

      {/* Global Print Stylesheet Embedded directly */}
      <style>{`
        @page {
          size: 210mm 297mm;
          margin: 0;
        }
        @media print {
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .page-a4 {
            width: 210mm !important;
            height: 297mm !important;
            min-height: 297mm !important;
            max-height: 297mm !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            page-break-after: always !important;
            break-after: page !important;
            box-shadow: none !important;
            overflow: hidden !important;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
        @media screen {
          .page-a4 {
            width: 210mm;
            min-height: 297mm;
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default BrochurePage;
