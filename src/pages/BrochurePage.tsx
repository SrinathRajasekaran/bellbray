import React from 'react';
import { Link } from 'react-router-dom';
import {
  Printer,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Globe,
  Home,
  Building,
  Layers,
  Compass,
  Sparkles,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { BELLBRAY_CONFIG } from '../data/bellbrayData';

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
              BELLBRAY — Official 4-Page Print-Ready A4 Brochure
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
        {/* PAGE 1: FRONT COVER — GRAPHIC FLYER STYLE (MATCHING MASTER BRAND)    */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-8 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-300 print:border-none">
          {/* Dynamic Graphic Yellow Accent on Top-Right Corner */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-[#F5A623] to-[#FFD700] rounded-bl-[100px] pointer-events-none opacity-90" />
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#F5A623] rounded-bl-[90px] pointer-events-none" />

          <div className="p-10 flex-1 flex flex-col justify-between relative z-10">
            {/* Header: Clean Logo without redundant subtext */}
            <div className="flex items-start justify-between border-b border-neutral-200 pb-5">
              <div>
                <img
                  src="/brand/bellbray-logo.png"
                  alt="BELLBRAY Asset Care Management"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </div>
              <div className="text-right pr-6">
                <span className="inline-block px-3 py-1 rounded-full bg-neutral-900 text-[#F5A623] text-[10px] font-mono font-bold tracking-wider uppercase">
                  All Over India
                </span>
              </div>
            </div>

            {/* Main Headline & Slogan */}
            <div className="my-auto py-4 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-50 border border-amber-200 text-amber-900 text-xs font-mono font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                Professional Property Care
              </div>

              <h1 className="text-5xl sm:text-6xl font-black font-display tracking-tight text-neutral-950 leading-[1.05]">
                YOUR ASSET.<br />
                <span className="text-[#F5A623]">OUR CARE.</span>
              </h1>

              <div className="w-20 h-1.5 bg-[#F5A623] rounded-full" />

              <p className="text-xl text-neutral-900 font-bold leading-snug">
                Professional property care for owners who can't be everywhere.
              </p>

              <div className="space-y-2 py-1 text-sm text-neutral-700">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span><strong>Every visit documented:</strong> Photos and videos sent directly to you.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span><strong>Maintenance taken care of:</strong> Cleaning, repairs, and vendor supervision.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span><strong>Honest local partner:</strong> We represent only you. No broker commission.</span>
                </div>
              </div>

              {/* 4 Asset Types Visual Grid */}
              <div className="grid grid-cols-4 gap-3 pt-3">
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-center space-y-1">
                  <Compass className="w-6 h-6 text-[#E09618] mx-auto" />
                  <div className="text-xs font-bold text-neutral-950">Land & Plots</div>
                  <div className="text-[10px] text-neutral-500">Vacant & Farmland</div>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-center space-y-1">
                  <Home className="w-6 h-6 text-[#E09618] mx-auto" />
                  <div className="text-xs font-bold text-neutral-950">Houses & Villas</div>
                  <div className="text-[10px] text-neutral-500">Locked & Ancestral</div>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-center space-y-1">
                  <Building className="w-6 h-6 text-[#E09618] mx-auto" />
                  <div className="text-xs font-bold text-neutral-950">Commercial</div>
                  <div className="text-[10px] text-neutral-500">Shops & Offices</div>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 text-center space-y-1">
                  <Layers className="w-6 h-6 text-[#E09618] mx-auto" />
                  <div className="text-xs font-bold text-neutral-950">Industrial</div>
                  <div className="text-[10px] text-neutral-500">Sheds & Factories</div>
                </div>
              </div>
            </div>

            {/* Bottom Strip */}
            <div className="border-t border-neutral-200 pt-4">
              <div className="flex items-center justify-between text-xs text-neutral-700 font-medium">
                <div>
                  <span className="font-bold text-neutral-950">Headquarters:</span> Tirupur, Tamil Nadu
                </div>
                <div>
                  <span className="font-bold text-neutral-950">Operating:</span> All Over India
                </div>
                <div className="font-mono text-neutral-950 font-bold">
                  +91 95004 58882
                </div>
              </div>
              <div className="mt-2 text-center text-[10px] font-mono text-neutral-400">
                Page 01 of 04 · Official Bellbray Brochure
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* PAGE 2: WHY OWNERS NEED US & WHAT WE DO (SIMPLE WORDS)               */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-8 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-300 print:border-none">
          {/* Top Yellow Bar */}
          <div className="h-2 w-full bg-[#F5A623]" />

          <div className="p-10 flex-1 flex flex-col justify-between space-y-4">
            {/* Page Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-500">Page 02</span>
            </div>

            {/* Core Problem - Simple Words */}
            <div className="space-y-1.5">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Real Problems We Solve
              </div>
              <h2 className="text-2xl font-black font-display text-neutral-950">
                Who looks after your property when you are away?
              </h2>
              <p className="text-xs text-neutral-700 leading-relaxed">
                When you live in another town or abroad, it is hard to check your property. Asking friends or relatives can feel awkward. If left unchecked, vacant land attracts garbage dumping or boundary disputes, and locked houses develop water leaks, dampness, or insect damage. Bellbray solves this with regular scheduled visits and clear updates.
              </p>
            </div>

            {/* What We Care For - 4 Simple Cards */}
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#E09618]">
                What We Take Care Of
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                {/* 1. Vacant Land */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-[#E09618]" />
                    <span>1. Land & Plot Care</span>
                  </div>
                  <p className="text-[11px] text-neutral-600">
                    For residential plots, agricultural land, and investment sites.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Checking boundary stones and fencing</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Preventing illegal waste dumping or trespassing</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Cleaning wild bushes and thorn weeds</span>
                    </li>
                  </ul>
                </div>

                {/* 2. Houses & Villas */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <Home className="w-4 h-4 text-[#E09618]" />
                    <span>2. Locked Houses & Villas</span>
                  </div>
                  <p className="text-[11px] text-neutral-600">
                    For unoccupied independent homes, ancestral houses, and apartments.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Opening doors/windows for air circulation</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Flushing taps/toilets to prevent dry pipe blockage</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Checking roof leaks after heavy rain</span>
                    </li>
                  </ul>
                </div>

                {/* 3. Commercial Buildings */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-[#E09618]" />
                    <span>3. Commercial Buildings</span>
                  </div>
                  <p className="text-[11px] text-neutral-600">
                    For shops, office buildings, complexes, and showrooms.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Common area cleaning and security check</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Tenant entry/exit condition inspection</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>EB bills, water meter, and municipal notices</span>
                    </li>
                  </ul>
                </div>

                {/* 4. Industrial Sheds */}
                <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1.5">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#E09618]" />
                    <span>4. Factories & Sheds</span>
                  </div>
                  <p className="text-[11px] text-neutral-600">
                    For textile units, warehouses, and industrial land plots.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Checking tin roof sheets and rain gutters</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Compound wall and main gate security</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                      <span>Quick inspection after storms or heavy rains</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Our Honest Promise Box */}
            <div className="p-3.5 rounded-xl bg-neutral-950 text-white flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-[#F5A623] uppercase font-bold tracking-wider">
                  Our Honest Promise
                </div>
                <div className="text-xs font-semibold text-neutral-200">
                  We work only for you. Zero property sales commissions. Zero vendor markups.
                </div>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#F5A623] flex-shrink-0 ml-3" />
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
        {/* PAGE 3: SIMPLE CARE PLANS & HOW WE WORK                             */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-8 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-300 print:border-none">
          {/* Top Yellow Bar */}
          <div className="h-2 w-full bg-[#F5A623]" />

          <div className="p-10 flex-1 flex flex-col justify-between space-y-4">
            {/* Page Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-500">Page 03</span>
            </div>

            {/* 4 Simple Plans */}
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Choose Your Level of Care
              </div>
              <h2 className="text-2xl font-black font-display text-neutral-950">
                4 Straightforward Care Plans
              </h2>

              <div className="grid grid-cols-2 gap-3 text-xs">
                {/* Plan 1 */}
                <div className="p-3.5 rounded-xl border border-neutral-200 bg-white shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-[#E09618] font-bold font-mono text-[10px]">
                      LEVEL 01
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">Basic</span>
                  </div>
                  <h4 className="text-sm font-extrabold text-neutral-950 font-display">ASSET WATCH</h4>
                  <p className="text-[11px] text-neutral-600">
                    Best for vacant land, farmland, and investment plots.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-100">
                    <li>• Scheduled site visits</li>
                    <li>• Boundary stones and fence check</li>
                    <li>• Fresh photos and GPS location sent to you</li>
                  </ul>
                </div>

                {/* Plan 2 */}
                <div className="p-3.5 rounded-xl border-2 border-[#F5A623] bg-amber-50/30 shadow-xs space-y-1.5 relative">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-[#F5A623] text-black font-bold font-mono text-[10px]">
                      LEVEL 02
                    </span>
                    <span className="text-[10px] text-[#E09618] font-bold">Most Popular</span>
                  </div>
                  <h4 className="text-sm font-extrabold text-neutral-950 font-display">ASSET CARE</h4>
                  <p className="text-[11px] text-neutral-600">
                    Best for locked houses, villas, and apartments.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-200">
                    <li>• Monthly interior & exterior inspections</li>
                    <li>• Airing rooms, checking taps and power</li>
                    <li>• Cleaning and plumbing repairs arranged</li>
                  </ul>
                </div>

                {/* Plan 3 */}
                <div className="p-3.5 rounded-xl border border-neutral-200 bg-white shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-[#E09618] font-bold font-mono text-[10px]">
                      LEVEL 03
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">Full Care</span>
                  </div>
                  <h4 className="text-sm font-extrabold text-neutral-950 font-display">ASSET STEWARDSHIP</h4>
                  <p className="text-[11px] text-neutral-600">
                    For commercial buildings or active renovations.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-100">
                    <li>• Frequent site visits and checking</li>
                    <li>• Managing local workers and painters</li>
                    <li>• Checking quality before payment</li>
                  </ul>
                </div>

                {/* Plan 4 */}
                <div className="p-3.5 rounded-xl border border-neutral-200 bg-white shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-[#E09618] font-bold font-mono text-[10px]">
                      LEVEL 04
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">Multi-Asset</span>
                  </div>
                  <h4 className="text-sm font-extrabold text-neutral-950 font-display">PORTFOLIO STEWARDSHIP</h4>
                  <p className="text-[11px] text-neutral-600">
                    For families or investors with 2 or more properties.
                  </p>
                  <ul className="text-[10px] text-neutral-700 space-y-1 pt-1 border-t border-neutral-100">
                    <li>• One dedicated manager for all your assets</li>
                    <li>• Combined monthly report for all properties</li>
                    <li>• Priority emergency support</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* How It Works - Simple 4 Steps */}
            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-wider font-bold text-neutral-700">
                How It Works — Simple 4 Steps
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="p-2 rounded bg-white border border-neutral-200 space-y-0.5">
                  <div className="text-xs font-mono font-bold text-[#E09618]">Step 1</div>
                  <div className="font-bold text-neutral-950 text-[11px]">Tell Us</div>
                  <div className="text-[9px] text-neutral-500">Call or message your property location</div>
                </div>
                <div className="p-2 rounded bg-white border border-neutral-200 space-y-0.5">
                  <div className="text-xs font-mono font-bold text-[#E09618]">Step 2</div>
                  <div className="font-bold text-neutral-950 text-[11px]">We Inspect</div>
                  <div className="text-[9px] text-neutral-500">We do an initial on-site baseline visit</div>
                </div>
                <div className="p-2 rounded bg-white border border-neutral-200 space-y-0.5">
                  <div className="text-xs font-mono font-bold text-[#E09618]">Step 3</div>
                  <div className="font-bold text-neutral-950 text-[11px]">Pick Plan</div>
                  <div className="text-[9px] text-neutral-500">Choose how often we check your property</div>
                </div>
                <div className="p-2 rounded bg-white border border-neutral-200 space-y-0.5">
                  <div className="text-xs font-mono font-bold text-[#E09618]">Step 4</div>
                  <div className="font-bold text-neutral-950 text-[11px]">Get Updates</div>
                  <div className="text-[9px] text-neutral-500">Receive photos & reports on WhatsApp</div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-200">
              <span>BELLBRAY Asset Care Management</span>
              <span>Simple Plans & Process</span>
              <span>Page 03 of 04</span>
            </div>
          </div>
        </section>

        {/* ==================================================================== */}
        {/* PAGE 4: WHO WE HELP, REFERRAL PROGRAM & CONTACT US                  */}
        {/* ==================================================================== */}
        <section className="page-a4 bg-white shadow-2xl print:shadow-none mb-8 print:mb-0 relative flex flex-col justify-between overflow-hidden border border-neutral-300 print:border-none">
          {/* Top Yellow Bar */}
          <div className="h-2 w-full bg-[#F5A623]" />

          <div className="p-10 flex-1 flex flex-col justify-between space-y-4">
            {/* Page Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623]" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900">
                  BELLBRAY Asset Care Management
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-500">Page 04</span>
            </div>

            {/* Who We Help */}
            <div className="space-y-1.5">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#E09618]">
                Who We Help
              </div>
              <h2 className="text-2xl font-black font-display text-neutral-950">
                Made for Property Owners Across India
              </h2>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>NRI & Overseas Owners</span>
                  </div>
                  <p className="text-[10px] text-neutral-600">
                    Living in UAE, USA, Singapore, UK, Australia, needing trusted boots on the ground.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Living in Other Cities</span>
                  </div>
                  <p className="text-[10px] text-neutral-600">
                    Living in Bengaluru, Chennai, Mumbai, or Delhi, unable to visit every weekend.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Busy Working Professionals</span>
                  </div>
                  <p className="text-[10px] text-neutral-600">
                    Doctors, business owners, and executives with no time to supervise repairmen.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200 space-y-1">
                  <div className="font-bold text-neutral-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E09618]" />
                    <span>Inherited Family Lands</span>
                  </div>
                  <p className="text-[10px] text-neutral-600">
                    Keeping family properties documented, clear, and well-maintained without disputes.
                  </p>
                </div>
              </div>
            </div>

            {/* Referral Partner Program - Simple & Attractive */}
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#E09618]" />
                  <span className="text-xs font-bold font-display uppercase tracking-wider text-amber-950">
                    Referral Partner Program
                  </span>
                </div>
                <span className="text-[10px] font-mono text-amber-900 bg-white px-2 py-0.5 rounded border border-amber-200 font-bold">
                  Earn Up to ₹25,000 / Referral
                </span>
              </div>
              <p className="text-[10px] text-neutral-700 leading-relaxed">
                Do you know friends, clients, or relatives with vacant plots or locked houses? Connect them with Bellbray. When they onboard with any care plan, we send you a formal referral reward.
              </p>
            </div>

            {/* Official Contact Box */}
            <div className="p-4 rounded-2xl bg-neutral-950 text-white space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
                <div>
                  <div className="text-[10px] font-mono text-[#F5A623] uppercase font-bold tracking-wider">
                    Official Headquarters
                  </div>
                  <div className="text-sm font-bold text-white font-display">
                    Tirupur, Tamil Nadu, India
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-neutral-400 uppercase">Operating</div>
                  <div className="text-xs font-bold text-[#F5A623] font-mono">ALL OVER INDIA</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="space-y-0.5">
                  <div className="text-[9px] text-neutral-400 uppercase">Direct Phone</div>
                  <div className="text-white font-bold flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span>{BELLBRAY_CONFIG.contact.phoneDisplay}</span>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-[9px] text-neutral-400 uppercase">WhatsApp (24/7 for NRIs)</div>
                  <div className="text-emerald-400 font-bold">
                    +91 95004 58882
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-[9px] text-neutral-400 uppercase">Official Email</div>
                  <div className="text-white font-bold flex items-center gap-1.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span className="truncate">{BELLBRAY_CONFIG.contact.email}</span>
                  </div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-[9px] text-neutral-400 uppercase">Website</div>
                  <div className="text-[#F5A623] font-bold">bellbray.com</div>
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-800 text-[8.5px] text-neutral-400 leading-tight">
                <strong>Note:</strong> Bellbray Asset Care Management provides property inspections, maintenance coordination, and care oversight. We are not a real estate sales broker.
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-2 border-t border-neutral-200">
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
