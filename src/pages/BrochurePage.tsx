import React from 'react';
import { Link } from 'react-router-dom';
import {
  Printer,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Globe,
  Home,
  Building,
  Layers,
  Compass,
  Sparkles,
  ShieldCheck,
  Briefcase,
  FileCheck,
  Check,
} from 'lucide-react';
import { BELLBRAY_CONFIG, CARE_LEVELS } from '../data/bellbrayData';

export const BrochurePage: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-neutral-200 text-neutral-900 font-sans print:bg-white print:p-0">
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
              BELLBRAY | Official 4-Page Corporate A4 Brochure
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] text-neutral-400 font-mono hidden md:inline">
              Print Settings: Paper: A4 | Margins: None | Background graphics: Checked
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
      <div className="py-6 sm:py-8 print:py-0 print:m-0 flex flex-col items-center">
        {/* ==================================================================== */}
        {/* PAGE 1: FRONT COVER — HIGH-END INSTITUTIONAL DOSSIER                 */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-8 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-300 print:border-none">
          {/* Top Yellow Rule */}
          <div className="h-2 w-full bg-[#F5A623]" />

          <div className="px-9 py-8 flex-1 flex flex-col justify-between">
            {/* Header: Clean Logo & Executive Badge */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-5">
              <div className="bg-white">
                <img
                  src="/brand/bellbray-logo.png"
                  alt="BELLBRAY Asset Care Management"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
                <span className="px-3 py-1 rounded-md bg-neutral-900 text-[#F5A623] text-[10px] font-mono font-bold tracking-wider uppercase">
                  Operating All Over India
                </span>
              </div>
            </div>

            {/* Central Headline Block */}
            <div className="my-auto py-4 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-50 border border-amber-200 text-amber-900 text-xs font-mono font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#E09618]" />
                Corporate Capability Profile
              </div>

              <div className="space-y-1">
                <h1 className="text-5xl sm:text-6xl font-black font-display tracking-tight text-neutral-950 leading-[1.05]">
                  YOUR ASSET.<br />
                  <span className="text-[#F5A623]">OUR CARE.</span>
                </h1>
                <div className="w-20 h-1.5 bg-[#F5A623] rounded-full" />
              </div>

              <p className="text-xl text-neutral-900 font-bold leading-snug">
                We don’t just manage properties. <span className="text-[#E09618]">We care for assets.</span>
              </p>

              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-xl">
                Bellbray connects property owners, overseas families, and real estate investors with their physical assets through structured inspections, maintenance coordination, vendor management, and uncompromised reporting across India.
              </p>

              {/* Architectural Image Feature Card */}
              <div className="relative aspect-[21/8] rounded-xl overflow-hidden bg-neutral-950 border border-neutral-200 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80"
                  alt="Bellbray Architecture and Asset Oversight"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs">
                  <span className="font-mono text-[#F5A623] text-[10px] uppercase tracking-wider font-bold">
                    Systematic Physical Oversight
                  </span>
                  <span className="text-[10px] text-neutral-300 font-mono">
                    Every Visit Documented with Photos
                  </span>
                </div>
              </div>

              {/* 4 Pillars Card Grid (No empty gaps) */}
              <div className="grid grid-cols-4 gap-2.5 pt-1">
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-center space-y-0.5">
                  <div className="text-[9px] font-mono font-bold text-[#E09618] uppercase">Pillar 01</div>
                  <div className="text-xs font-bold text-neutral-950">Fiduciary Care</div>
                  <div className="text-[9px] text-neutral-500">Zero broker commissions</div>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-center space-y-0.5">
                  <div className="text-[9px] font-mono font-bold text-[#E09618] uppercase">Pillar 02</div>
                  <div className="text-xs font-bold text-neutral-950">Checklist Rigor</div>
                  <div className="text-[9px] text-neutral-500">50-point audit protocol</div>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-center space-y-0.5">
                  <div className="text-[9px] font-mono font-bold text-[#E09618] uppercase">Pillar 03</div>
                  <div className="text-xs font-bold text-neutral-950">Photo Proof</div>
                  <div className="text-[9px] text-neutral-500">GPS & time-stamped logs</div>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 text-center space-y-0.5">
                  <div className="text-[9px] font-mono font-bold text-[#E09618] uppercase">Pillar 04</div>
                  <div className="text-xs font-bold text-neutral-950">Active Presence</div>
                  <div className="text-[9px] text-neutral-500">Local boots on the ground</div>
                </div>
              </div>
            </div>

            {/* Bottom Strip */}
            <div className="border-t border-neutral-200 pt-3 flex items-center justify-between text-[11px] text-neutral-600 font-mono">
              <div>HQ: <strong className="text-neutral-950">Tirupur, Tamil Nadu</strong></div>
              <div>Tel: <strong className="text-neutral-950 font-bold">+91 80723 28211</strong></div>
              <div>Web: <strong className="text-neutral-950">bellbray.com</strong></div>
              <div className="text-neutral-400">Page 01 of 04</div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* PAGE 2: WHY OWNERS NEED BELLBRAY & THE 4 ASSET VERTICALS             */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-8 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-300 print:border-none">
          <div className="h-2 w-full bg-neutral-950" />

          <div className="px-9 py-8 flex-1 flex flex-col justify-between space-y-3.5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Section 01 · Assets Under Care
              </span>
            </div>

            {/* The Real Problem */}
            <div className="space-y-1">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                The Remote Ownership Dilemma
              </div>
              <h2 className="text-xl font-black font-display text-neutral-950 leading-tight">
                Who looks after your property when you are not around?
              </h2>
              <p className="text-xs text-neutral-600 leading-relaxed">
                When property owners reside in other cities or overseas, assets face boundary encroachment, wild weed overgrowth, unauthorized waste dumping, or unaddressed rainwater seepage. Relying on casual favors from relatives causes awkward delays. Bellbray replaces uncertainty with scheduled, documented physical vigilance.
              </p>
            </div>

            {/* 3-Way Problem vs Solution Bar */}
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-red-50/60 border border-red-200/80 space-y-0.5">
                <div className="font-bold text-red-900 text-[11px]">❌ Casual Favors Fail</div>
                <div className="text-[10px] text-red-700 leading-snug">
                  Friends & relatives are busy. Unchecked issues compound into costly capital losses.
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-amber-50/60 border border-amber-200/80 space-y-0.5">
                <div className="font-bold text-amber-900 text-[11px]">⚠️ Unseen Deterioration</div>
                <div className="text-[10px] text-amber-700 leading-snug">
                  Monsoon roof leaks, clogged drains, and weed infestation happen in complete silence.
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-200/80 space-y-0.5">
                <div className="font-bold text-emerald-900 text-[11px]">✓ The Bellbray Remedy</div>
                <div className="text-[10px] text-emerald-800 leading-snug">
                  Scheduled physical visits, verified contractor oversight, and GPS-stamped photo dossiers.
                </div>
              </div>
            </div>

            {/* 4 Asset Verticals Grid */}
            <div className="space-y-2">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Asset Verticals
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                {/* Land */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-950 flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-[#E09618]" />
                      <span>Land & Plot Assets</span>
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase">Plots & Farms</span>
                  </div>
                  <p className="text-[11px] text-neutral-600">
                    Residential layouts, agricultural acreage, highway parcels, and investment plots.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Boundary stone demarcation & fence condition check</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Anti-encroachment & illegal dumping deterrence</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Periodic brush clearing & property signboards</span>
                    </li>
                  </ul>
                </div>

                {/* Residential */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-950 flex items-center gap-1.5">
                      <Home className="w-4 h-4 text-[#E09618]" />
                      <span>Residential Assets</span>
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase">Homes & Villas</span>
                  </div>
                  <p className="text-[11px] text-neutral-600">
                    Unoccupied villas, ancestral bungalows, independent houses, and locked flats.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Interior airing, ventilation & plumbing line flush</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Roof water leakage, terrace drainage & damp checks</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Deep cleaning & pest management coordination</span>
                    </li>
                  </ul>
                </div>

                {/* Commercial */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-950 flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-[#E09618]" />
                      <span>Commercial Premises</span>
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase">Shops & Offices</span>
                  </div>
                  <p className="text-[11px] text-neutral-600">
                    Office buildings, retail shops, showrooms, and commercial complexes.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Common area maintenance & safety audits</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Tenant entry/exit condition inspection dossiers</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>EB bills, water meters & municipal compliance</span>
                    </li>
                  </ul>
                </div>

                {/* Industrial */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-neutral-950 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-[#E09618]" />
                      <span>Industrial & Sheds</span>
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase">Units & Sheds</span>
                  </div>
                  <p className="text-[11px] text-neutral-600">
                    Textile factories, logistics warehouses, and industrial compound plots.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Tin roof sheeting, gutter clearing & downpipe checks</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Compound security, main gates & fence auditing</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Rapid emergency presence following seasonal storms</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Corporate Guarantee Bar */}
            <div className="p-3 rounded-xl bg-neutral-950 text-white flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[9px] font-mono text-[#F5A623] uppercase font-bold tracking-wider">
                  The Bellbray Promise
                </div>
                <div className="text-[11px] font-medium text-neutral-200">
                  We work only for you. We do not sell properties and take zero broker commissions.
                </div>
              </div>
              <ShieldCheck className="w-5 h-5 text-[#F5A623] flex-shrink-0 ml-3" />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-200">
              <span>BELLBRAY Asset Care Management</span>
              <span>Headquarters: Tirupur, Tamil Nadu</span>
              <span>Page 02 of 04</span>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* PAGE 3: 6 CAPABILITIES & 4 LEVELS OF CARE                            */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-8 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-300 print:border-none">
          <div className="h-2 w-full bg-[#F5A623]" />

          <div className="px-9 py-8 flex-1 flex flex-col justify-between space-y-3.5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Section 02 · Service Capabilities
              </span>
            </div>

            {/* 6 Capabilities Grid */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Service Architecture
              </div>
              <h2 className="text-xl font-black font-display text-neutral-950">
                The 6 Specialized Asset Capabilities
              </h2>

              <div className="grid grid-cols-3 gap-2 pt-0.5">
                {[
                  {
                    code: 'SVC-01',
                    title: 'Asset Inspection',
                    desc: 'Scheduled visits, 50-point condition check, GPS photos & video documentation.',
                  },
                  {
                    code: 'SVC-02',
                    title: 'Maintenance Care',
                    desc: 'Plumbing, electrical, structural upkeep, and preventive property servicing.',
                  },
                  {
                    code: 'SVC-03',
                    title: 'Property Oversight',
                    desc: 'Boundary checking, fence auditing, trespass deterrence, and municipal notices.',
                  },
                  {
                    code: 'SVC-04',
                    title: 'Vendor Coordination',
                    desc: 'Contractor quotation vetting, on-site supervision, and milestone quality checks.',
                  },
                  {
                    code: 'SVC-05',
                    title: 'Rental Monitoring',
                    desc: 'Objective condition logs at tenant move-in and exit, lease maintenance audits.',
                  },
                  {
                    code: 'SVC-06',
                    title: 'Portfolio Governance',
                    desc: 'Consolidated records, tax tracking, and executive reports for multiple holdings.',
                  },
                ].map((s) => (
                  <div key={s.code} className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 space-y-0.5">
                    <div className="text-[9px] font-mono font-bold text-[#E09618]">{s.code}</div>
                    <div className="text-xs font-bold text-neutral-950 font-display">{s.title}</div>
                    <div className="text-[9.5px] text-neutral-600 leading-tight">{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 Levels of Care */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Engagement Tiers
              </div>
              <h3 className="text-lg font-bold font-display text-neutral-950">
                4 Progressive Levels of Care
              </h3>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {CARE_LEVELS.map((lvl) => (
                  <div
                    key={lvl.code}
                    className={`p-3 rounded-xl border ${
                      lvl.code === 'AC' ? 'border-[#F5A623] bg-amber-50/20 shadow-xs' : 'border-neutral-200 bg-white'
                    } space-y-1`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                        {lvl.level}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-neutral-400">
                        {lvl.badge || lvl.code}
                      </span>
                    </div>
                    <h4 className="text-xs font-black text-neutral-950 font-display">{lvl.name}</h4>
                    <p className="text-[10px] text-neutral-600 leading-snug">{lvl.tagline}</p>
                    <div className="text-[9px] font-mono text-neutral-500 pt-1 border-t border-neutral-100 truncate">
                      Best for: {lvl.recommendedFor}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6-Stage Operating Discipline */}
            <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
              <div className="text-[9px] font-mono uppercase tracking-wider font-bold text-neutral-700">
                Standard Operating Discipline (6 Steps)
              </div>
              <div className="grid grid-cols-6 gap-1.5 text-center">
                {[
                  { n: '01', t: 'UNDERSTAND', d: 'Owner goals' },
                  { n: '02', t: 'ASSESS', d: 'Baseline visit' },
                  { n: '03', t: 'PLAN', d: 'Care calendar' },
                  { n: '04', t: 'COORDINATE', d: 'Vendor work' },
                  { n: '05', t: 'MONITOR', d: 'Follow-ups' },
                  { n: '06', t: 'REPORT', d: 'Photo dossier' },
                ].map((st) => (
                  <div key={st.n} className="p-1 rounded bg-white border border-neutral-200">
                    <div className="text-[8px] font-mono font-bold text-[#E09618]">{st.n}</div>
                    <div className="text-[9.5px] font-bold text-neutral-950">{st.t}</div>
                    <div className="text-[7.5px] text-neutral-500">{st.d}</div>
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
        {/* PAGE 4: TARGET CLIENTELE, REFERRAL PROGRAM & CONTACT DOSSIER         */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-8 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-300 print:border-none">
          <div className="h-2 w-full bg-[#F5A623]" />

          <div className="px-9 py-8 flex-1 flex flex-col justify-between space-y-3.5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Section 03 · Engagement & Hub
              </span>
            </div>

            {/* Who We Serve */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Target Clientele
              </div>
              <h2 className="text-xl font-black font-display text-neutral-950">
                Designed for Responsible Asset Owners
              </h2>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 space-y-0.5">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5 text-[11px]">
                    <Globe className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>NRI & Overseas Property Owners</span>
                  </div>
                  <p className="text-[10px] text-neutral-600 leading-snug">
                    Living in UAE, USA, UK, Singapore, Australia, needing trusted boots on the ground.
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 space-y-0.5">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Out-of-Station Owners</span>
                  </div>
                  <p className="text-[10px] text-neutral-600 leading-snug">
                    Residing in Bengaluru, Mumbai, Chennai, or Delhi NCR, unable to make tiring weekend trips.
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 space-y-0.5">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5 text-[11px]">
                    <Briefcase className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Busy Executives & Investors</span>
                  </div>
                  <p className="text-[10px] text-neutral-600 leading-snug">
                    Professionals with zero time to haggle with local labor or inspect empty sites.
                  </p>
                </div>
                <div className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-200 space-y-0.5">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5 text-[11px]">
                    <FileCheck className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Inherited Estate Trustees</span>
                  </div>
                  <p className="text-[10px] text-neutral-600 leading-snug">
                    Families requiring shared, objective third-party proof to preserve ancestral assets peacefully.
                  </p>
                </div>
              </div>
            </div>

            {/* Referral Partner Program */}
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E09618]" />
                  <span className="text-xs font-bold font-display uppercase tracking-wider text-amber-950">
                    Referral Partner Program
                  </span>
                </div>
                <span className="text-[9px] font-mono text-amber-900 bg-white px-2 py-0.5 rounded border border-amber-200 font-bold">
                  Earn Up to ₹25,000 / Referral
                </span>
              </div>
              <p className="text-[10px] text-neutral-700 leading-relaxed">
                We collaborate with Chartered Accountants, Real Estate Legal Counsel, Architects, and NRI community leaders. Refer property owners in need of institutional asset care and receive a formal referral honorarium upon agreement onboarding.
              </p>
            </div>

            {/* Official Executive Contact Dossier */}
            <div className="p-4 rounded-xl bg-neutral-950 text-white space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                <div>
                  <div className="text-[9px] font-mono text-[#F5A623] uppercase font-bold tracking-wider">
                    Corporate Headquarters
                  </div>
                  <div className="text-sm font-bold text-white font-display">
                    Tirupur, Tamil Nadu, India
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-mono text-neutral-400 uppercase">Operating Reach</div>
                  <div className="text-xs font-bold text-[#F5A623] font-mono">ALL OVER INDIA</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="space-y-0.5">
                  <div className="text-[8.5px] text-neutral-400 uppercase">Direct Phone</div>
                  <div className="text-white font-bold flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-[#F5A623]" />
                    <span>{BELLBRAY_CONFIG.contact.phoneDisplay}</span>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-[8.5px] text-neutral-400 uppercase">WhatsApp Coordination</div>
                  <div className="text-emerald-400 font-bold">
                    +91 80723 28211 (24/7 for NRIs)
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-[8.5px] text-neutral-400 uppercase">Official Email</div>
                  <div className="text-white font-bold flex items-center gap-1.5 truncate">
                    <Mail className="w-3 h-3 text-[#F5A623]" />
                    <span className="truncate">{BELLBRAY_CONFIG.contact.email}</span>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-[8.5px] text-neutral-400 uppercase">Official Web Portal</div>
                  <div className="text-[#F5A623] font-bold">bellbray.com</div>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-800 text-[8px] text-neutral-400 leading-tight">
                <strong>Corporate Notice:</strong> Bellbray Asset Care Management provides independent property inspection, maintenance coordination, and asset oversight services. Bellbray is not a property brokerage or financial advisory.
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-1.5 border-t border-neutral-200">
              <span>© {new Date().getFullYear()} BELLBRAY Asset Care Management</span>
              <span>Headquarters: Tirupur, Tamil Nadu | All Over India</span>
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
            max-height: 297mm;
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default BrochurePage;
