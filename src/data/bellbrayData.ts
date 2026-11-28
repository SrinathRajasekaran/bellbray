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

export interface PortfolioPhoto {
  src: string;
  alt: string;
  caption: string;
  orientation: 'landscape' | 'portrait';
}

export interface ActivePortfolioCase {
  id: string;
  category: string;
  title: string;
  location: string;
  careLevel: string;
  summary: string;
  highlights: string[];
  photos: PortfolioPhoto[];
}

export const BELLBRAY_CONFIG = {
  brandName: 'BELLBRAY',
  division: 'Bellbray Asset Care Management',
  tagline: 'YOUR ASSET. OUR CARE.',
  philosophy: "We don't just manage properties. We care for assets.",
  positioning:
    'Bellbray is a professional asset care company that helps property owners stay connected with their assets through regular site visits, repair coordination, local supervision, and clear photo reports.',
  corePromise: 'WE WATCH. WE CARE. WE COORDINATE. WE REPORT.',
  contact: {
    phone: '+91 8072328211',
    phoneDisplay: '+91 80723 28211',
    whatsapp: '918072328211',
    email: 'bellbraygroup@gmail.com',
    headquarters: 'Tirupur, Tamil Nadu, India',
    address: 'Headquarters: Tirupur, Tamil Nadu | Operating All Over India',
    operatingScope: 'All Over India',
    operatingRegions: [
      'All Over India',
      'Tamil Nadu',
      'Karnataka',
      'Kerala',
      'Maharashtra',
      'Delhi NCR',
      'Telangana & Andhra Pradesh',
    ],
    hours: 'Monday – Saturday: 9:00 AM – 7:00 PM IST',
  },
};

export const ASSET_CATEGORIES: AssetCategory[] = [
  {
    id: 'land',
    name: 'Land & Farmland',
    tagline: 'Protecting boundaries, stopping trespassers, and keeping land clean.',
    description:
      'Unattended plots and farmlands often face boundary issues, wild weed growth, and illegal waste dumping. We watch over your land like our own.',
    image: '/assets/categories/tn-farmland-coimbatore.jpg',
    subtypes: [
      'Residential Plots & Layouts',
      'Agricultural & Coconut Farmland',
      'Vacant Investment Land',
      'Commercial Highway Plots',
      'Family Ancestral Land',
    ],
    keyChallenges: [
      'Boundary line issues or missing survey stones',
      'Wild weed growth and unauthorized waste dumping',
      'No regular updates for NRI or out-of-town owners',
    ],
    ourCareSolutions: [
      'Scheduled site visits with GPS-verified photos',
      'Boundary checks and weed-clearing supervision',
      'Clear photo and video updates sent after each visit',
    ],
  },
  {
    id: 'residential',
    name: 'Residential Homes',
    tagline: 'Keeping your home clean, dry, safe, and ready to live in.',
    description:
      'Locked villas, family homes, and apartments suffer damage quickly without fresh air, water line checks, and regular cleaning.',
    image: '/assets/categories/tn-residential-villa.jpg',
    subtypes: [
      'Independent Houses & Bungalows',
      'Gated Community Villas',
      'Apartments & Flats',
      'NRI Family Homes',
    ],
    keyChallenges: [
      'Monsoon dampness, leaks, mold, and pest problems',
      'Dried drain traps, odors, and rusting taps',
      'Unsupervised local workers charging high rates',
    ],
    ourCareSolutions: [
      'Regular airing, tap flushing, and electrical safety checks',
      'Deep cleaning and pest control with trusted local teams',
      'Room-by-room photo reports delivered after every visit',
    ],
  },
  {
    id: 'commercial',
    name: 'Commercial Buildings',
    tagline: 'Keeping business spaces clean, safe, and well maintained.',
    description:
      'Showrooms and office buildings need regular checks on shared utilities, building exteriors, and tenant upkeep.',
    image: '/assets/categories/tn-commercial-coimbatore.jpg',
    subtypes: [
      'Retail Shops & Showrooms',
      'Office Buildings',
      'Commercial Complexes',
      'Leased Business Spaces',
    ],
    keyChallenges: [
      'Neglected AC units, lifts, and electrical panels',
      'Unapproved tenant changes and exterior wear',
      'Missed utility bills or local repair follow-ups',
    ],
    ourCareSolutions: [
      'Building exterior, common area, and utility checks',
      'Checking that tenants follow property rules',
      'Clean monthly status reports for property owners',
    ],
  },
  {
    id: 'industrial',
    name: 'Industrial Sheds',
    tagline: 'Reliable ground checks for factories, godowns, and sheds.',
    description:
      'Industrial buildings need strong security checks, pre-monsoon roof and drain checks, and supervised repair work.',
    image: '/assets/categories/tn-industrial-coimbatore.jpg',
    subtypes: [
      'Textile & Garment Units',
      'Warehouses & Godowns',
      'Industrial Sheds',
      'SIDCO / Private Industrial Plots',
    ],
    keyChallenges: [
      'Roof sheet leaks, rust, and blocked rainwater drains',
      'Damaged fencing or compound walls over large areas',
      'Unattended fire and power equipment in idle sheds',
    ],
    ourCareSolutions: [
      'Compound wall, gate, and perimeter safety checks',
      'Pre-monsoon roof, gutter, and drainage inspections',
      'On-site supervision of civil repair work',
    ],
  },
  {
    id: 'rental',
    name: 'Rental Properties',
    tagline: 'Fair, neutral coordination between property owners and tenants.',
    description:
      'We handle move-in checks, routine property visits, EB meter checks, and repair coordination with zero sales or rental brokerage.',
    image: '/assets/categories/tn-rental-apartment.jpg',
    subtypes: [
      'Rental Houses & Flats',
      'Multi-Unit Rental Buildings',
      'Leased Shops & Offices',
      'Company-Leased Homes',
    ],
    keyChallenges: [
      'Unnoticed damage or leaks until the tenant moves out',
      'Deposit disagreements due to missing entry photos',
      'Difficulty handling tenant repairs from another city or country',
    ],
    ourCareSolutions: [
      'Photo-verified move-in and move-out checks',
      'Routine mid-lease visits and EB meter inspections',
      'Fair repair quotes approved by you before work starts',
    ],
  },
];

export const SERVICE_CATEGORIES: ServiceItem[] = [
  {
    id: 'asset-inspection',
    code: 'SVC-01',
    category: 'Site Visits & Reports',
    title: 'Asset Inspection Services',
    shortDesc: 'Scheduled site visits with GPS-tagged photo and video reports.',
    longDesc:
      'Our trained team checks your property using a clear checklist and sends you a complete photo and video report after every visit.',
    deliverables: [
      'Boundary, gate, exterior wall, and roof condition checks',
      'Interior moisture, pest, and plumbing checks',
      'GPS-tagged photos, videos, and simple PDF summary',
    ],
    idealFor: 'NRI owners, landowners, and out-of-town owners who want real ground updates.',
  },
  {
    id: 'maintenance-coordination',
    code: 'SVC-02',
    category: 'Repairs & Upkeep',
    title: 'Maintenance Coordination',
    shortDesc: 'Trusted local workers and on-site supervision for repairs and cleaning.',
    longDesc:
      'We hire vetted electricians, plumbers, painters, and cleaners, compare quotes for you, and check the finished work in person.',
    deliverables: [
      'Plumbing, electrical, waterproofing, and painting work',
      'Land clearing, gardening, and pest control',
      'Before-and-after photos showing completed repairs',
    ],
    idealFor: 'Owners who want quality repair work done without being present.',
  },
  {
    id: 'property-oversight',
    code: 'SVC-03',
    category: 'Security & Monitoring',
    title: 'Property Oversight',
    shortDesc: 'Regular ground presence, safety checks, and storm follow-ups.',
    longDesc:
      'Regular visits keep vacant homes and land safe, discourage trespassing, and spot weather or utility problems early.',
    deliverables: [
      'Routine physical visits, lock checks, and fence checks',
      'Immediate inspection after heavy rain or storms',
      'EB meter readings and quick alerts if anything looks wrong',
    ],
    idealFor: 'Locked family homes, vacant farmland, and investment plots.',
  },
  {
    id: 'vendor-project-coordination',
    code: 'SVC-04',
    category: 'Construction & Renovation',
    title: 'Construction & Project Care',
    shortDesc: 'On-site supervision for new home builds, renovations, and civil work.',
    longDesc:
      'Building a home or renovating from abroad? We visit the site regularly, check material and work progress, and send photo updates.',
    deliverables: [
      'Comparing contractor quotes with zero hidden commissions',
      'Regular stage-by-stage site visits during construction',
      'Weekly progress photos and bill checks before payment',
    ],
    idealFor: 'NRIs and busy owners building or renovating property remotely.',
  },
  {
    id: 'rental-coordination',
    code: 'SVC-05',
    category: 'Tenant Coordination',
    title: 'Rental Property Care',
    shortDesc: 'Neutral check-ins and repair coordination for rented homes and shops.',
    longDesc:
      'We support both owners and tenants fairly through clear handover photo records and approved repair handling, without acting as brokers.',
    deliverables: [
      'Full photo record during tenant move-in and move-out',
      'Scheduled property and EB meter check-ins',
      'Coordinating owner-approved tenant repair requests',
    ],
    idealFor: 'Owners living in another city or country who already have tenants.',
  },
  {
    id: 'portfolio-management',
    code: 'SVC-06',
    category: 'Multiple Properties',
    title: 'Multi-Asset Portfolio Care',
    shortDesc: 'One dedicated team managing reports and upkeep across all your properties.',
    longDesc:
      'For families and business owners with multiple properties across India, we keep all inspection schedules, repair logs, and monthly updates in one place.',
    deliverables: [
      'One combined monthly summary across all properties',
      'Central record of utility bills, tax dates, and repairs',
      'Single point of contact and priority support',
    ],
    idealFor: 'Business owners and families holding 3 or more properties.',
  },
];

export const CARE_LEVELS: CareLevel[] = [
  {
    level: 'LEVEL 01',
    code: 'AW',
    name: 'ASSET WATCH',
    tagline: 'Regular site visits and visual checks.',
    scopeSummary:
      'Best for vacant plots, agricultural farmland, and long-term land investments that need regular boundary checks.',
    recommendedFor: 'Vacant plots, farmland, and open land.',
    keyFeatures: [
      'Bi-monthly or quarterly physical site visits',
      'Boundary line, gate, and trespass checks',
      'GPS-tagged photo report and instant issue alerts',
    ],
  },
  {
    level: 'LEVEL 02',
    code: 'AC',
    name: 'ASSET CARE',
    badge: 'Most Popular for Homes',
    tagline: 'Monthly visits, cleaning, and routine repair care.',
    scopeSummary:
      'Complete regular care for locked villas, family homes, and apartments to keep everything clean and working well.',
    recommendedFor: 'Locked villas, ancestral homes, and NRI flats.',
    keyFeatures: [
      'Monthly indoor and outdoor checks + house airing',
      'Plumbing, electrical, deep cleaning, and pest care',
      'Utility meter checks and full photo report',
    ],
  },
  {
    level: 'LEVEL 03',
    code: 'AS',
    name: 'COMPLETE ASSET CARE',
    tagline: 'Frequent visits, construction or vendor supervision, and tenant care.',
    scopeSummary:
      'Hands-on care for high-value properties, commercial buildings, rental units, or NRI homes under construction.',
    recommendedFor: 'Commercial buildings, rentals, and active builds.',
    keyFeatures: [
      'Bi-weekly site visits and seasonal building checks',
      'Vendor quote comparison and on-site work supervision',
      'Tenant coordination and priority phone support',
    ],
  },
  {
    level: 'LEVEL 04',
    code: 'PS',
    name: 'PORTFOLIO CARE',
    badge: 'For Multi-Asset Owners',
    tagline: 'Combined management and monthly reporting for 3+ properties.',
    scopeSummary:
      'All-in-one care for business families and investors who hold multiple lands, homes, or buildings across India.',
    recommendedFor: 'Families and business owners with 3+ properties.',
    keyFeatures: [
      'Custom visit schedule matched to each property',
      'One combined monthly report for all assets',
      'Dedicated relationship manager and 12-hour urgent dispatch',
    ],
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    step: '01',
    title: 'UNDERSTAND',
    lead: 'Learn about your property and goals.',
    description:
      'We begin with a quick call to understand your property type, past issues, key access, and how you prefer updates.',
    focusPoints: ['Owner goals', 'Past issues', 'Key access'],
  },
  {
    step: '02',
    title: 'ASSESS',
    lead: 'Complete a first on-site inspection.',
    description:
      'Our field team visits the property to check boundaries, structure, utilities, and capture a clear photo baseline.',
    focusPoints: ['Boundaries', 'Building check', 'Baseline photos'],
  },
  {
    step: '03',
    title: 'PLAN',
    lead: 'Choose the right care plan and schedule.',
    description:
      'We suggest the best care level (Watch, Care, Complete Care, or Portfolio) with a clear visit calendar and scope.',
    focusPoints: ['Visit schedule', 'Clear scope', 'Transparent cost'],
  },
  {
    step: '04',
    title: 'COORDINATE',
    lead: 'Handle visits and supervise local work.',
    description:
      'Our team carries out regular visits and manages vetted plumbers, electricians, or cleaners on-site.',
    focusPoints: ['Trusted workers', 'On-site supervision', 'Quality check'],
  },
  {
    step: '05',
    title: 'MONITOR',
    lead: 'Keep track of work, weather, and surroundings.',
    description:
      'We follow up on ongoing construction or repairs, check after heavy rain, and watch neighborhood activity.',
    focusPoints: ['Weather checks', 'Work progress', 'Utility tracking'],
  },
  {
    step: '06',
    title: 'REPORT',
    lead: 'Send clear photo and video updates.',
    description:
      'After every visit or repair, you get a clean report with GPS-tagged photos, notes, and recommended next steps.',
    focusPoints: ['GPS photos', 'Simple notes', 'Digital archive'],
  },
];

export const TARGET_OWNERS: OwnerSegment[] = [
  {
    id: 'nri',
    title: 'NRI & Overseas Owners',
    tagline: 'Peace of mind while living abroad.',
    painPoints: [
      'Cannot travel to India frequently to check property or construction',
      'Uncomfortable depending on relatives or neighbors for repeated favors',
    ],
    bellbraySolution:
      'A reliable local team on the ground sending GPS-stamped photo reports and handling repairs smoothly.',
    iconName: 'Globe',
  },
  {
    id: 'out-of-station',
    title: 'Owners in Other Indian Cities',
    tagline: 'Local care without taking weekend travel breaks.',
    painPoints: [
      'Frequent travel from Bengaluru, Mumbai, or Delhi is tiring and costly',
      'Hard to find and supervise reliable local workers from afar',
    ],
    bellbraySolution:
      'Your dedicated coordinator visits on schedule, handles contractors, and keeps you updated across India.',
    iconName: 'Compass',
  },
  {
    id: 'busy-professionals',
    title: 'Business Owners & Professionals',
    tagline: 'Save time and skip vendor follow-ups.',
    painPoints: [
      'No spare time during workdays to meet workers or visit plots',
      'Unsupervised repair work often leads to poor quality and high bills',
    ],
    bellbraySolution:
      'We compare quotes, supervise workmanship on-site, and share clear bills for your approval.',
    iconName: 'Briefcase',
  },
  {
    id: 'inherited-families',
    title: 'Families With Ancestral Homes',
    tagline: 'Respectful upkeep with shared records for all members.',
    painPoints: [
      'Multiple family members need clear, neutral property updates',
      'Older family homes need regular moisture, cleaning, and repair care',
    ],
    bellbraySolution:
      'Neutral third-party care that keeps ancestral properties well maintained with clear reports everyone can see.',
    iconName: 'Home',
  },
  {
    id: 'vacant-landholders',
    title: 'Farmland & Plot Owners',
    tagline: 'Keep boundaries safe and land clear of weeds or dumping.',
    painPoints: [
      'Unvisited plots face boundary disputes or missing stones',
      'Overgrown weeds and illegal dumping reduce property value',
    ],
    bellbraySolution:
      'Regular boundary visits, clearing supervision, and immediate alerts if any unusual activity occurs.',
    iconName: 'Map',
  },
  {
    id: 'commercial-investors',
    title: 'Commercial & Industrial Owners',
    tagline: 'Structured checks for shops, warehouses, and factories.',
    painPoints: [
      'Large buildings need regular roof, drain, and safety checks',
      'Need to confirm tenants are maintaining the premises properly',
    ],
    bellbraySolution:
      'Level 03 & 04 care plans with detailed building checklists, contractor supervision, and monthly summaries.',
    iconName: 'Building',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'nri-property-protection',
    slug: 'nri-property-protection-tamil-nadu',
    title: 'Why Depending on Informal Favors Risks Your Remote Property',
    category: 'Owner Guide',
    date: 'March 2026',
    readTime: '4 min read',
    excerpt:
      'Why asking relatives or neighbors for occasional checks leads to silent damage, and how scheduled care keeps your property safe.',
    keyTakeaways: [
      'Informal checks rarely include full photos or follow-up repairs',
      'Small leaks and dampness turn into big expenses after 6+ months',
      'A contracted care team removes awkwardness and gets work done on time',
    ],
  },
  {
    id: 'vacant-land-encroachment',
    slug: 'vacant-land-protection-strategies-tamil-nadu',
    title: 'Protecting Farmland & Plots: Boundaries, Clearing & Regular Visits',
    category: 'Land Security',
    date: 'February 2026',
    readTime: '5 min read',
    excerpt:
      'Simple steps to keep land boundaries intact, prevent waste dumping, and maintain clean visual records.',
    keyTakeaways: [
      'GPS-tagged photos of boundary stones provide strong proof over time',
      'Regular bush clearing shows active care and discourages trespassers',
      'Routine visual records help prevent boundary confusion',
    ],
  },
  {
    id: 'monsoon-preparedness-buildings',
    slug: 'monsoon-preparedness-for-unoccupied-homes',
    title: 'Monsoon Checklist for Locked Homes & Commercial Buildings',
    category: 'Preventive Care',
    date: 'January 2026',
    readTime: '4 min read',
    excerpt:
      'Key checks for terraces, rainwater pipes, electrical boards, and indoor air flow before the rainy season.',
    keyTakeaways: [
      'Blocked terrace drains cause most preventable roof leaks',
      'Trapped dampness damages woodwork, paint, and furniture',
      'Pre- and post-monsoon checks save major repair costs',
    ],
  },
];

export const ACTIVE_PORTFOLIO_CASES: ActivePortfolioCase[] = [
  {
    id: 'farmland-care',
    category: 'Agricultural & Farmland',
    title: 'Coconut & Paddy Farmland Care',
    location: 'Tamil Nadu',
    careLevel: 'Asset Watch & Ground Care',
    summary:
      'Regular boundary checks, ground clearing supervision, and seasonal plantation photo updates for remote landowners.',
    highlights: [
      'Boundary & perimeter checks',
      'Ground clearing & plantation updates',
      'GPS photo reports sent after every visit',
    ],
    photos: [
      {
        src: '/assets/portfolio/farmland-paddy-view.jpg',
        alt: 'Bellbray Asset Care Management paddy field and coconut farmland boundary view',
        caption: 'Paddy field & farmland boundary view',
        orientation: 'landscape',
      },
      {
        src: '/assets/portfolio/farmland-coconut-trees1.jpg',
        alt: 'Coconut grove ground inspection and maintenance by Bellbray Asset Care',
        caption: 'Coconut grove ground inspection',
        orientation: 'landscape',
      },
      {
        src: '/assets/portfolio/farmland-coconut-grove2.jpg',
        alt: 'Farmland plantation health and access check by Bellbray ground team',
        caption: 'Plantation health & access check',
        orientation: 'landscape',
      },
    ],
  },
  {
    id: 'rental-home-care',
    category: 'Rental Home Property',
    title: 'Multi-Unit Rental Building Care',
    location: 'Tamil Nadu',
    careLevel: 'Complete Asset Care',
    summary:
      'Neutral third-party care covering individual EB meter checks, common corridor cleanliness, and entrance gate checks.',
    highlights: [
      'Individual EB meter & utility checks',
      'Common area cleanliness & gate inspection',
      'Smooth coordination between owner and tenants',
    ],
    photos: [
      {
        src: '/assets/portfolio/rental-utility-meters.jpg',
        alt: 'Rental building individual EB electricity meters checked by Bellbray Asset Care',
        caption: 'Unit-wise EB meter & panel check',
        orientation: 'landscape',
      },
      {
        src: '/assets/portfolio/rental-entrance-gate.jpg',
        alt: 'Rental home property front gate and exterior check by Bellbray',
        caption: 'Entrance gate & front exterior check',
        orientation: 'portrait',
      },
      {
        src: '/assets/portfolio/rental-corridor-view.jpg',
        alt: 'Rental residential corridor cleanliness and lighting check',
        caption: 'Common corridor & lighting check',
        orientation: 'portrait',
      },
    ],
  },
  {
    id: 'nri-home-construction',
    category: 'NRI Home Construction',
    title: 'NRI New Home Build Supervision',
    location: 'Tamil Nadu',
    careLevel: 'Construction & Asset Care',
    summary:
      'On-site owner representation checking masonry progress, steel columns, curing, and contractor milestones for an NRI family.',
    highlights: [
      'Stage-by-stage masonry & steel checks',
      'Independent contractor progress verification',
      'Regular photo updates sent abroad',
    ],
    photos: [
      {
        src: '/assets/portfolio/nri-home-construction-block1.jpg',
        alt: 'NRI new home construction wall blockwork and steel columns monitored by Bellbray Asset Care Management',
        caption: 'Wall blockwork & steel column progress',
        orientation: 'landscape',
      },
      {
        src: '/assets/portfolio/nri-home-construction-block2.jpg',
        alt: 'On-site structural masonry and steel column verification for NRI homeowner by Bellbray',
        caption: 'Site view & structural progress check',
        orientation: 'landscape',
      },
    ],
  },
];
