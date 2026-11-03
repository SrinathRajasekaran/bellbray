export interface AssetCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  subtypes: string[];
  keyChallenges: string[];
  ourCareSolutions: string[];
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  category: string;
  shortDesc: string;
  longDesc: string;
  deliverables: string[];
  idealFor: string;
}

export interface CareLevel {
  level: string;
  code: string;
  name: string;
  tagline: string;
  scopeSummary: string;
  keyFeatures: string[];
  recommendedFor: string;
  badge?: string;
}

export interface OwnerSegment {
  id: string;
  title: string;
  tagline: string;
  painPoints: string[];
  bellbraySolution: string;
  iconName: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  keyTakeaways: string[];
}

export const BELLBRAY_CONFIG = {
  brandName: 'BELLBRAY',
  division: 'Bellbray Asset Care Management',
  tagline: 'YOUR ASSET. OUR CARE.',
  philosophy: "We don't just manage properties. We care for assets.",
  positioning:
    'Bellbray is a professional asset care management partner that connects property owners with their assets through structured inspections, maintenance coordination, responsible oversight and transparent reporting.',
  corePromise: 'WE WATCH. WE CARE. WE COORDINATE. WE REPORT.',
  contact: {
    phone: '+91 9500458882',
    phoneDisplay: '+91 95004 58882',
    whatsapp: '919500458882',
    email: 'contact@bellbray.com',
    address: 'Avinashi, Tirupur District, Tamil Nadu — 641654, India',
    operatingRegions: ['Avinashi', 'Tirupur', 'Coimbatore', 'Erode Corridor', 'Western Tamil Nadu'],
    hours: 'Monday – Saturday: 9:00 AM – 7:00 PM IST',
  },
  futureVerticals: [
    { name: 'Bellbray Asset Care Management', status: 'Active — Core Business Focus', desc: 'Professional asset care, inspections, oversight & coordination.' },
    { name: 'Bellbray Properties', status: 'Long-term Group Vision', desc: 'Premium property development & advisory.' },
    { name: 'Bellbray Construction', status: 'Long-term Group Vision', desc: 'Quality residential and commercial engineering.' },
    { name: 'Bellbray Capital', status: 'Long-term Group Vision', desc: 'Strategic asset financing and investments.' },
    { name: 'Bellbray Technologies', status: 'Long-term Group Vision', desc: 'PropTech and digital asset oversight platforms.' },
    { name: 'Bellbray Ventures', status: 'Long-term Group Vision', desc: 'Enterprise incubations and strategic regional partnerships.' },
    { name: 'Bellbray Infrastructure', status: 'Long-term Group Vision', desc: 'Large-scale industrial and utility logistics infrastructure.' },
    { name: 'Bellbray Hospitality', status: 'Long-term Group Vision', desc: 'Boutique accommodations and curated experiences.' },
  ],
};

export const ASSET_CATEGORIES: AssetCategory[] = [
  {
    id: 'land',
    name: 'Land & Plot Assets',
    tagline: 'Protecting boundaries, preventing encroachment, and ensuring clean records.',
    description:
      'Unattended land assets in Tamil Nadu face severe risks including illegal boundary manipulation, illegal dumping, invasive weed infestation, and unmonitored local activities. We act as your watchful local steward.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000&auto=format&fit=crop&q=80',
    subtypes: [
      'Residential Plots & Layouts',
      'Agricultural Land & Farm holdings',
      'Vacant Investment Land',
      'Development Parcels',
      'Commercial Highway Plots',
      'Inherited Ancestral Acreage',
    ],
    keyChallenges: [
      'Risk of encroachment and boundary stone dislocation',
      'Invasive overgrowth and hazardous wild vegetation',
      'Unauthorized access, waste dumping, or trespassing',
      'Inability of overseas owners to detect physical issues early',
    ],
    ourCareSolutions: [
      'Scheduled physical perimeter inspections with GPS verification',
      'Boundary line condition checks and marker preservation',
      'Vegetation clearance coordination and land cleaning supervision',
      'Time-stamped photographic and video documentation delivered to your portal',
    ],
  },
  {
    id: 'residential',
    name: 'Residential Assets',
    tagline: 'Maintaining structural integrity, cleanliness, and readiness for living.',
    description:
      'Vacant villas, locked ancestral bungalows, and modern apartments deteriorate rapidly when left unattended without ventilation, pest deterrence, and periodic plumbing cycle runs.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop&q=80',
    subtypes: [
      'Independent Houses & Bungalows',
      'Gated Community Villas',
      'Apartments & Penthouses',
      'Holiday Homes & Weekend Retreats',
      'Unoccupied NRI Properties',
      'Multi-unit Residential Buildings',
    ],
    keyChallenges: [
      'Moisture seepage, mold, and pest infestations during monsoon',
      'Plumbing seal drying, drain odors, and stagnant water accumulation',
      'Dust accumulation and mechanical deterioration of fixtures',
      'Unreliable local vendors charging inflated rates without supervision',
    ],
    ourCareSolutions: [
      'Interior air-circulation visits and window/door operation checks',
      'Plumbing flushing, electrical safety audits, and seepage detection',
      'Coordinated deep cleaning and pest management with vetted contractors',
      'Detailed condition reports with photographic proof for every room',
    ],
  },
  {
    id: 'commercial',
    name: 'Commercial Assets',
    tagline: 'Preserving prime real estate value and tenant compliance.',
    description:
      'Commercial buildings and retail showrooms represent capital-heavy holdings. Bellbray ensures that utility infrastructure, glass facades, structural finishes, and tenant operations align with professional standards.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&auto=format&fit=crop&q=80',
    subtypes: [
      'Retail Shops & Showrooms',
      'Corporate Office Buildings',
      'Commercial Complexes',
      'Business Premises & Workspaces',
      'Commercial Rental Units',
    ],
    keyChallenges: [
      'HVAC, lift, and electrical transformer neglect in multi-tenant assets',
      'Exterior weathering and deterioration of commercial facades',
      'Tenant modifications executed without owner consent',
      'Complex local municipal tax and compliance document tracking',
    ],
    ourCareSolutions: [
      'Comprehensive structural facade and shared utility checks',
      'Tenant lease compliance audits and fit-out oversight',
      'Preventative electrical and safety system coordination',
      'Executive-ready status reports for institutional and private investors',
    ],
  },
  {
    id: 'industrial',
    name: 'Industrial Assets',
    tagline: 'Heavy-duty monitoring for factories, warehouses, and industrial sheds.',
    description:
      'Located in industrial hubs like Tirupur and Coimbatore, factories and industrial plots require specialized security oversight, structural weatherproofing, and rapid response to roof, drain, or compound issues.',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1000&auto=format&fit=crop&q=80',
    subtypes: [
      'Textile & Garment Facilities',
      'Logistics Warehouses & Storage Sheds',
      'Industrial Buildings & Sheds',
      'Manufacturing Compounds',
      'SIDCO / Private Industrial Plots',
    ],
    keyChallenges: [
      'Roof sheet leaks, corrosion, and gutter blockages causing heavy damage',
      'Perimeter fencing breaches across vast square footage',
      'Fire hydrant and power station neglect in vacant units',
      'Unmonitored heavy vehicle movement or scrap trespassing',
    ],
    ourCareSolutions: [
      'Perimeter security verification and compound wall integrity audits',
      'Roofing, downpipe, and industrial drainage inspection before monsoons',
      'Supervision of local repair teams and civil renovation contractors',
      'Documented engineering and maintenance logs for ownership peace of mind',
    ],
  },
  {
    id: 'rental',
    name: 'Rental Assets',
    tagline: 'Objective third-party monitoring between owners and occupants.',
    description:
      'Rental management requires neutral, documented oversight. We conduct formal move-in inspections, periodic condition audits, and coordinated maintenance without real estate commission conflicts.',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1000&auto=format&fit=crop&q=80',
    subtypes: [
      'Residential Tenanted Villas & Flats',
      'Commercial Leased Properties',
      'Long-term Corporate Leases',
      'Multi-tenant Compounds',
    ],
    keyChallenges: [
      'Tenant wear-and-tear going unnoticed until final lease exit',
      'Disputes over deposit deductions due to lack of entry records',
      'Unaddressed plumbing leaks causing costly long-term structural rot',
      'Owner having to repeatedly mediate local repairs from abroad',
    ],
    ourCareSolutions: [
      'Timestamped move-in and move-out condition audits with 50+ checklist items',
      'Mid-lease spot checks to inspect cleanliness and unauthorized changes',
      'Neutral vendor quotes and owner-approved repair coordination',
      'Transparent documentation safeguarding both owner and tenant equity',
    ],
  },
];

export const SERVICE_CATEGORIES: ServiceItem[] = [
  {
    id: 'asset-inspection',
    code: 'SVC-01',
    category: 'Inspection & Documentation',
    title: 'Asset Inspection Services',
    shortDesc: 'Structured, scheduled physical visits with objective photographic and video reporting.',
    longDesc:
      'Our trained inspection officers conduct thorough on-site assessments following customized checklists tailored to your asset category. Every inspection produces a timestamped digital dossier.',
    deliverables: [
      'Scheduled perimeter and boundary validation',
      'Exterior facade, roof, and foundation condition checks',
      'Interior moisture, pest, and plumbing operational reviews',
      'High-resolution photo and video logs hosted on your dashboard',
      'Formal PDF inspection report highlighting urgent action items',
    ],
    idealFor: 'NRI owners, vacant landholders, and absentee landlords requiring verifiable ground truth.',
  },
  {
    id: 'maintenance-coordination',
    code: 'SVC-02',
    category: 'Physical Upkeep',
    title: 'Maintenance Coordination',
    shortDesc: 'Proactive scheduling and vendor supervision for routine repairs and property upkeep.',
    longDesc:
      'We do not leave you at the mercy of untrusted contractors. Bellbray vets local electricians, plumbers, carpenters, and civil teams, negotiates transparent quotes, and monitors execution on-site.',
    deliverables: [
      'Plumbing leak repairs and water tank cleaning coordination',
      'Electrical safety audits and fixture replacements',
      'Seasonal waterproofing, exterior repainting, and plaster touch-ups',
      'Groundskeeping, brush clearance, and anti-termite treatments',
      'Pre-work and post-work comparative photo verification',
    ],
    idealFor: 'Owners who need quality maintenance executed without being physically present to supervise.',
  },
  {
    id: 'property-oversight',
    code: 'SVC-03',
    category: 'Security & Stewarding',
    title: 'Property Oversight',
    shortDesc: 'Continuous watchful presence, vacancy safeguards, and weather-event response.',
    longDesc:
      'Vacant properties are vulnerable to weather anomalies, unauthorized trespassing, and utility failures. Bellbray provides scheduled vigilance visits to ensure the asset remains safe and intact.',
    deliverables: [
      'Regular physical site presence to deter unauthorized activities',
      'Verification of locks, compound gates, and perimeter fencing',
      'Immediate post-storm / heavy rain damage assessments',
      'Utility meter readings and verification of local utility services',
      'Prompt alert dispatch for any anomalous ground conditions',
    ],
    idealFor: 'Locked ancestral homes, vacant agricultural land, and unoccupied investment assets.',
  },
  {
    id: 'vendor-project-coordination',
    code: 'SVC-04',
    category: 'Project Management',
    title: 'Vendor & Project Coordination',
    shortDesc: 'Independent owner representation for renovations, civil works, and contractor management.',
    longDesc:
      'Planning a compound wall construction, terrace waterproofing, or full interior refresh? We act as your representative on the ground, supervising timelines, quality, and material usage.',
    deliverables: [
      'Multiple vendor quotation gathering and cost benchmarking',
      'Clear scope of work agreements with zero hidden commissions',
      'Milestone-based on-site inspections during active construction',
      'Weekly progress photo digests and contractor accountability reviews',
      'Final completion sign-off and invoice validation before payment',
    ],
    idealFor: 'Owners undertaking renovations or construction projects from another city or country.',
  },
  {
    id: 'rental-coordination',
    code: 'SVC-05',
    category: 'Tenant Relations',
    title: 'Rental Property Coordination',
    shortDesc: 'Neutral, documented tenant coordination and property condition monitoring.',
    longDesc:
      'We bridge the gap between owners and tenants without acting as brokers. We provide objective inspection reports upon handover, coordinate tenant repair requests, and safeguard property condition.',
    deliverables: [
      'Exhaustive move-in condition documentation (fixtures, paint, appliances)',
      'Scheduled mid-tenancy maintenance check-ins',
      'Coordination of owner-approved tenant repair requests',
      'Move-out inspection and damage assessment report for deposit clarity',
      'Regular owner briefing on tenant satisfaction and property status',
    ],
    idealFor: 'Landlords living out of state or abroad who already have tenants but need local oversight.',
  },
  {
    id: 'portfolio-management',
    code: 'SVC-06',
    category: 'Consolidated Governance',
    title: 'Portfolio Management',
    shortDesc: 'Centralized oversight, unified records, and consolidated reporting for multiple assets.',
    longDesc:
      'For investors and families with multiple holdings across Tirupur, Coimbatore, and Avinashi, Bellbray centralizes property logs, inspection calendars, and maintenance records under one unified governance model.',
    deliverables: [
      'Single consolidated monthly or quarterly executive summary',
      'Centralized asset register including tax dates, utilities, and vendor histories',
      'Priority emergency dispatch across all registered holdings',
      'Annual asset condition reviews and capital expenditure roadmaps',
      'Dedicated Bellbray Relationship Manager for seamless communication',
    ],
    idealFor: 'High-net-worth individuals, business families, and multi-asset real estate investors.',
  },
];

export const CARE_LEVELS: CareLevel[] = [
  {
    level: 'LEVEL 01',
    code: 'AW',
    name: 'ASSET WATCH',
    tagline: 'Basic monitoring and scheduled inspections.',
    scopeSummary:
      'Designed for passive land parcels, raw investment plots, and long-term hold assets requiring verified visual confirmation and perimeter protection.',
    recommendedFor: 'Vacant land, development sites, raw agricultural holdings.',
    keyFeatures: [
      'Scheduled physical site visits (Bi-monthly / Quarterly)',
      'Perimeter boundary and gate condition inspection',
      'Encroachment and unauthorized dumping checks',
      'High-resolution digital photo documentation',
      'Standard digital inspection report with GPS coordinates',
      'Urgent anomaly alert notification via WhatsApp & Email',
    ],
  },
  {
    level: 'LEVEL 02',
    code: 'AC',
    name: 'ASSET CARE',
    badge: 'Most Popular for Homes',
    tagline: 'Regular inspections, maintenance coordination and property upkeep.',
    scopeSummary:
      'Comprehensive upkeep for vacant residential properties, villas, and independent buildings that require operational systems to remain fresh and functional.',
    recommendedFor: 'Unoccupied villas, ancestral houses, NRI apartments.',
    keyFeatures: [
      'Monthly structured interior and exterior inspections',
      'Ventilation, plumbing flushing, and electrical safety check',
      'Immediate coordination of routine repairs (plumbing/electrical)',
      'Quarterly deep cleaning and pest management coordination',
      'Water meter, EB bill, and municipal notice tracking',
      'Detailed photographic condition dossier after each visit',
    ],
  },
  {
    level: 'LEVEL 03',
    code: 'AS',
    name: 'ASSET STEWARDSHIP',
    tagline: 'Comprehensive asset oversight, vendor coordination, work monitoring and reporting.',
    scopeSummary:
      'Full-spectrum hands-on stewardship for high-value properties, commercial premises, or assets undergoing active renovations and maintenance works.',
    recommendedFor: 'Commercial buildings, luxury estates, tenanted assets, active renovation sites.',
    keyFeatures: [
      'Bi-weekly physical visits and site assessments',
      'Direct vendor management: quotation gathering & work supervision',
      'Civil works oversight with stage-by-stage milestone verification',
      'Comprehensive tenant coordination and condition logging',
      'Post-monsoon and seasonal structural integrity reviews',
      'Priority telephone access to Senior Care Coordinator',
    ],
  },
  {
    level: 'LEVEL 04',
    code: 'PS',
    name: 'PORTFOLIO STEWARDSHIP',
    badge: 'Enterprise & Family Office',
    tagline: 'Coordinated oversight of multiple properties through centralized management and reporting.',
    scopeSummary:
      'Institutional governance designed for investors and family trusts with multiple property holdings across the Western Tamil Nadu industrial and residential belt.',
    recommendedFor: 'Multi-asset owners, industrial groups, family estates with 3+ properties.',
    keyFeatures: [
      'Unified portfolio dashboard with synchronized asset files',
      'Custom inspection frequency calibrated per asset subtype',
      'Consolidated monthly executive report across all properties',
      'Dedicated Bellbray Portfolio Manager as single point of contact',
      'Preventative annual maintenance roadmap and budget planning',
      'Emergency response guarantee within 12 hours for critical incidents',
    ],
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    step: '01',
    title: 'UNDERSTAND',
    lead: "Understand the owner's asset and requirements.",
    description:
      'Every asset is unique. We start with a comprehensive consultation to understand your property type, historical context, specific concerns, and long-term intentions.',
    focusPoints: ['Ownership objectives', 'Known past issues', 'Access protocols', 'Communication preferences'],
  },
  {
    step: '02',
    title: 'ASSESS',
    lead: 'Review the asset condition and management requirements.',
    description:
      'Our field team conducts a detailed initial baseline inspection, cataloging boundaries, structural state, utility connections, and environmental factors.',
    focusPoints: ['Boundary demarcation', 'Structural integrity', 'Utility health', 'Baseline photographic library'],
  },
  {
    step: '03',
    title: 'PLAN',
    lead: 'Define the appropriate care level and service scope.',
    description:
      'We tailor a structured care plan selecting the optimal care level (Watch, Care, Stewardship, or Portfolio) with customized inspection intervals and specific checklists.',
    focusPoints: ['Customized inspection calendar', 'Frequency determination', 'Contingency protocols', 'Cost transparency'],
  },
  {
    step: '04',
    title: 'COORDINATE',
    lead: 'Coordinate inspections, maintenance and required activities.',
    description:
      'We deploy verified field personnel and vetted local specialists to execute all scheduled tasks, from groundskeeping and water testing to plumbing repairs and gate reinforcement.',
    focusPoints: ['Vetted local vendor sourcing', 'Pre-authorized scopes', 'On-site supervisory presence', 'Quality validation'],
  },
  {
    step: '05',
    title: 'MONITOR',
    lead: 'Follow up on asset condition and ongoing work.',
    description:
      'Asset management is not a one-time event. We continuously monitor ongoing contractor work, weather impact, boundary changes, and municipal developments around your property.',
    focusPoints: ['Weather resilience checks', 'Milestone tracking', 'Neighbourhood monitoring', 'Utility tracking'],
  },
  {
    step: '06',
    title: 'REPORT',
    lead: 'Share updates, documentation and reports with the owner.',
    description:
      'Transparency is our currency. Following every visit or repair, you receive an unvarnished digital report with high-res photos, field officer observations, and next steps.',
    focusPoints: ['Timestamped high-res photos', 'Objective field commentary', 'Digital PDF archives', 'Direct coordinator briefing'],
  },
];

export const TARGET_OWNERS: OwnerSegment[] = [
  {
    id: 'nri',
    title: 'NRI & Overseas Property Owners',
    tagline: 'Physical peace of mind while living thousands of miles away.',
    painPoints: [
      'Cannot travel to India frequently to inspect ancestral or investment assets',
      'Relying on distant relatives or local contacts creates awkwardness and delays',
      'Uncertainty about actual property condition between long visits',
      'Fear of boundary encroachment or tenant disputes without local representation',
    ],
    bellbraySolution:
      'Bellbray acts as your eyes and ears on the ground. We provide professional, systematic inspection dossiers with verifiable timestamps and professional oversight.',
    iconName: 'Globe',
  },
  {
    id: 'out-of-station',
    title: 'Owners Living Outside Tamil Nadu',
    tagline: 'Professional local coordination for owners in Bengaluru, Mumbai & Delhi.',
    painPoints: [
      'Living in another state makes weekend property trips exhausting and expensive',
      'Finding trustworthy plumbers, painters, or weed-clearing vendors remotely is difficult',
      'Local municipal notices or electricity disruptions go unnoticed',
    ],
    bellbraySolution:
      'A single point of contact in Avinashi/Tirupur who visits your asset on schedule, oversees contractors, and keeps you fully informed.',
    iconName: 'Compass',
  },
  {
    id: 'busy-professionals',
    title: 'Busy Professionals & Business Owners',
    tagline: 'Eliminate property coordination headaches so you can focus on your work.',
    painPoints: [
      'No spare time during the work week to wait for repairmen or inspect vacant plots',
      'Unsupervised local labor often results in shoddy work and inflated charges',
      'Routine property upkeep becomes a lingering source of mental stress',
    ],
    bellbraySolution:
      'Complete vendor management and quality supervision. We manage the contractors, verify the workmanship, and present clear invoices for approval.',
    iconName: 'Briefcase',
  },
  {
    id: 'inherited-families',
    title: 'Families Managing Inherited Properties',
    tagline: 'Dignified preservation of ancestral assets with transparent records.',
    painPoints: [
      'Multiple family members need shared, objective proof of property status',
      'Aging ancestral homes require constant preventive care against damp and decay',
      'Lack of clear maintenance documentation can lead to family friction',
    ],
    bellbraySolution:
      'Impartial, professional third-party stewardship. We ensure the property is lovingly maintained while providing transparent records accessible to all stakeholders.',
    iconName: 'Home',
  },
  {
    id: 'vacant-landholders',
    title: 'Owners of Vacant Land & Plots',
    tagline: 'Active deterrence against encroachment, illegal dumping, and neglect.',
    painPoints: [
      'Unfenced or unvisited plots are high-risk targets for boundary manipulation',
      'Weeds and thorny vegetation quickly overrun plots, reducing curb appeal and value',
      'Neighbors or commercial trucks use vacant land as unauthorized dumping grounds',
    ],
    bellbraySolution:
      'Asset Watch & Care protocols including scheduled boundary audits, vegetation clearance coordination, and immediate alerts if anomalies arise.',
    iconName: 'Map',
  },
  {
    id: 'commercial-investors',
    title: 'Commercial & Industrial Asset Holders',
    tagline: 'Institutional diligence for factories, warehouses, and complexes.',
    painPoints: [
      'Large square footage demands systematic, checklist-driven facility audits',
      'Tenant modifications must be monitored to protect structural integrity',
      'Failure to maintain gutters, roofs, or fire systems can lead to massive losses',
    ],
    bellbraySolution:
      'Structured Level 03 & 04 Stewardship with rigorous engineering checklists, contractor oversight, and executive portfolio documentation.',
    iconName: 'Building',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'nri-property-protection',
    slug: 'nri-property-protection-tamil-nadu',
    title: 'The Absentee Owner Dilemma: Why Remote Asset Care Fails Without Systematic Oversight',
    category: 'Owner Guide',
    date: 'March 2026',
    readTime: '5 min read',
    excerpt:
      'Why relying on informal favors from friends and relatives leads to unaddressed structural deterioration and boundary vulnerability for NRI asset holders.',
    keyTakeaways: [
      'Informal oversight lacks accountability and actionable photographic proof',
      'Seasonal weathering creates exponential damage if neglected for over 6 months',
      'Professional third-party asset stewardship removes personal awkwardness and guarantees execution',
    ],
  },
  {
    id: 'vacant-land-encroachment',
    slug: 'vacant-land-protection-strategies-tamil-nadu',
    title: 'Protecting Vacant Plots in Western Tamil Nadu: Demarcation, Clearing, and Vigilance',
    category: 'Land Security',
    date: 'February 2026',
    readTime: '6 min read',
    excerpt:
      'A practical guide to preserving boundary integrity, avoiding illegal waste dumping, and maintaining municipal compliance for land plots in the Coimbatore-Tirupur corridor.',
    keyTakeaways: [
      'Survey stone documentation with GPS stamps provides undeniable historical evidence',
      'Periodic brush clearance deters trespassers and signals active ownership to the neighborhood',
      'Scheduled visual logs serve as essential proof in any boundary clarification',
    ],
  },
  {
    id: 'monsoon-preparedness-buildings',
    slug: 'monsoon-preparedness-for-unoccupied-homes',
    title: 'Monsoon Preparedness Protocol for Locked Villas and Residential Buildings',
    category: 'Preventative Maintenance',
    date: 'January 2026',
    readTime: '4 min read',
    excerpt:
      'Key inspection checklist items to safeguard roofs, rainwater downpipes, electrical distribution panels, and interior ventilation before the rainy season arrives.',
    keyTakeaways: [
      'Blocked terrace outlets cause the majority of costly interior roof leakages',
      'Moisture trapped in unventilated rooms destroys wooden woodwork and upholstery',
      'Pre-monsoon and post-monsoon audits prevent four-figure repair expenses',
    ],
  },
];
