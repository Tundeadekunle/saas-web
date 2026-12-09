export type IndustryId =
  | 'automotive'
  | 'cv'
  | 'off-highway'
  | 'municipal'
  | 'stationary'
  | 'defense'
  | 'marine'
  | '2-wheeler'
  | 'agv'
  | 'aerospace'
  | 'material-handling'
  | 'robotics';

export interface HeroSector {
  id: IndustryId;
  label: string;
  image: string;
}

export interface CustomerStory {
  id: string;
  partner: 'JLR' | 'STELLANTIS' | 'A2MAC1' | 'OVAKO' | 'HOGANAS';
  sector: string;
  title: string;
  description: string;
  image: string;
  pdfName: string;
  highlights: { label: string; value: string }[];
}

export interface VModelStage {
  id: string;
  step: number;
  label: string;
  shortLabel?: string;
  side: 'left' | 'bottom' | 'right';
  row: number;
  calloutTitle: string;
  calloutText: string;
  metric: string;
}

export interface SolutionTab {
  id: 'concept' | 'pro' | 'benchmarking';
  code: string;
  name: string;
  tagline: string;
  capabilities: {
    icon: 'cycle' | 'library' | 'compare' | 'decision';
    title: string;
    detail: string;
  }[];
  caseStudyIds: string[];
}

export interface CaseStudyItem {
  id: string;
  title: string;
  tool: 'BENCHMARKING' | 'EPOP CLOUD' | 'EPOP CONCEPT' | 'EPOP PRO';
  industry: IndustryId;
  industryLabel: string;
  image?: string;
  svgVehicle?: '2-wheeler' | 'cv' | 'marine' | 'municipal' | 'material-handling' | 'agv';
  summary: string;
  results: { metric: string; value: string }[];
  date: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  title: string;
  date: string;
  readTime: string;
  image?: string;
  sceneType?: 'off-highway' | 'defense';
  excerpt: string;
  body: string[];
}

export const HERO_SECTORS: HeroSector[] = [
  { id: 'automotive', label: 'Automotive', image: '/images/sector-automotive.jpg' },
  { id: 'off-highway', label: 'Off-Highway', image: '/images/sector-off-highway.jpg' },
  { id: 'defense', label: 'Defense', image: '/images/sector-defense.jpg' },
  { id: 'stationary', label: 'Stationary', image: '/images/sector-stationary.jpg' },
  { id: 'aerospace', label: 'Aerospace', image: '/images/sector-aerospace.jpg' },
  { id: 'robotics', label: 'Robotics', image: '/images/sector-robotics.jpg' },
];

export const CUSTOMER_STORIES: CustomerStory[] = [
  {
    id: 'jlr',
    partner: 'JLR',
    sector: 'AUTOMOTIVE',
    title: 'JLR ExCEED Collaboration',
    description:
      "Jaguar Land Rover used ZeBeyond's ePOP to accelerate electric powertrain design — balancing performance, weight, and sustainability before prototyping.",
    image: '/images/story-jlr.jpg',
    pdfName: 'ZeBeyond-JLR-ExCEED-Case-Study.pdf',
    highlights: [
      { label: 'Concept Screening Speed', value: '12x faster' },
      { label: 'Drivetrain Weight Reduction', value: '-14.2 kg' },
      { label: 'WLTP Efficiency Gain', value: '+6.4%' },
    ],
  },
  {
    id: 'stellantis',
    partner: 'STELLANTIS',
    sector: 'AUTOMOTIVE',
    title: 'Stellantis Driveline Collaboration',
    description:
      'Stellantis and ZeBeyond collaborate to accelerate electrified driveline development through innovative iteration between powertrain component architectures and vehicle-level targets.',
    image: '/images/story-stellantis.jpg',
    pdfName: 'ZeBeyond-Stellantis-Driveline-Collaboration.pdf',
    highlights: [
      { label: 'Gearbox-Motor Co-Optimization', value: '420+ variants' },
      { label: 'Development Time Saved', value: '7.5 months' },
      { label: 'System Efficiency', value: '93.8%' },
    ],
  },
  {
    id: 'a2mac1',
    partner: 'A2MAC1',
    sector: 'AUTOMOTIVE',
    title: 'A2MAC1 ZeBeyond partnership',
    description:
      'The full A2MAC1 XEV library is now available in a dynamic simulation environment, enabling OEMs and Tier-1s to validate efficiency and performance in days instead of the year-long teardown and dyno process. Plus allowing eMotor innovators to reach prototypes faster through rapid virtual concept demonstrations in real vehicle models.',
    image: '/images/story-a2mac1.jpg',
    pdfName: 'ZeBeyond-A2MAC1-Partnership-Brief.pdf',
    highlights: [
      { label: 'Benchmarked XEV Vehicles', value: '180+ models' },
      { label: 'Validation Lead Time', value: '<3 days' },
      { label: 'Dyno Correlation Accuracy', value: '98.6%' },
    ],
  },
  {
    id: 'ovako',
    partner: 'OVAKO',
    sector: 'AUTOMOTIVE',
    title: 'Ovako Clean Steel Drivetrain Study',
    description:
      'By connecting Ovako material property datasets directly into ePOP gearbox and shaft models, OEMs quantify mass savings, fatigue margin, and cradle-to-gate CO₂e reduction simultaneously.',
    image: '/images/story-stellantis.jpg',
    pdfName: 'ZeBeyond-Ovako-Material-Optimization.pdf',
    highlights: [
      { label: 'Embedded CO₂e Reduction', value: '-4.8 kg/kg' },
      { label: 'Gearbox Torque Density', value: '+11.5%' },
      { label: 'Material Variants Evaluated', value: '64 grades' },
    ],
  },
  {
    id: 'hoganas',
    partner: 'HOGANAS',
    sector: 'AUTOMOTIVE',
    title: 'Höganäs Soft Magnetic Composites',
    description:
      'Höganäs uses ePOP to demonstrate how soft magnetic composite (SMC) stator cores impact axial-flux e-motor efficiency, packaging volume, and total system cost across real drive cycles.',
    image: '/images/story-jlr.jpg',
    pdfName: 'ZeBeyond-Hoganas-SMC-eMotor-Study.pdf',
    highlights: [
      { label: 'Axial Length Reduction', value: '-22%' },
      { label: 'High-Speed Core Losses', value: '-18.4%' },
      { label: 'Customer Business Cases', value: '15 min/run' },
    ],
  },
];

export const PAIN_POINTS = [
  {
    id: 'battery',
    icon: 'battery' as const,
    text: 'No way to easily size batteries or compare to alternative using metrics like efficiency, TCO, and packaging.',
  },
  {
    id: 'kpi',
    icon: 'nodes' as const,
    text: 'No simple way to tie component choices to system KPIs to defend a price premium.',
  },
  {
    id: 'evidence',
    icon: 'speech' as const,
    text: 'No straightforward path to present clear, decision-ready evidence to non-technical decision makers.',
  },
];

export const PROVING_GROUND_KPIS = [
  { value: 'Tier-1', label: 'Validated with OEMs' },
  { value: '10+', label: 'Years in automotive industry' },
  { value: '99.9%', label: 'Reliability proven in production' },
  { value: 'ISO certified', label: 'Global quality standards met' },
];

export interface SCurvePoint {
  id: string;
  label: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100 (from top)
  efficiency: string;
  platforms: string;
  iconType:
    | 'stationary'
    | 'marine'
    | 'heatpumps'
    | 'off-highway'
    | 'robotics'
    | 'cv'
    | 'aerospace'
    | '2-wheeler'
    | 'automotive';
}

export const SCURVE_POINTS: SCurvePoint[] = [
  { id: 'stationary', label: 'Stationary', x: 7, y: 80, efficiency: '81–86%', platforms: 'Custom microgrids', iconType: 'stationary' },
  { id: 'marine', label: 'Marine', x: 16, y: 78, efficiency: '83–88%', platforms: 'Low-volume hulls', iconType: 'marine' },
  { id: 'heatpumps', label: 'Heatpumps', x: 25, y: 70, efficiency: '86–90%', platforms: 'Modular HVAC units', iconType: 'heatpumps' },
  { id: 'off-highway', label: 'Off-Highway', x: 34, y: 54, efficiency: '87–91%', platforms: 'Heavy duty fleets', iconType: 'off-highway' },
  { id: 'robotics', label: 'Robotics', x: 43, y: 40, efficiency: '89–92%', platforms: 'Autonomous platforms', iconType: 'robotics' },
  { id: 'cv', label: 'CV', x: 52, y: 31, efficiency: '90–93%', platforms: 'Commercial fleets', iconType: 'cv' },
  { id: 'aerospace', label: 'Aerospace', x: 61, y: 21, efficiency: '91–94%', platforms: 'eVTOL & UAV series', iconType: 'aerospace' },
  { id: '2-wheeler', label: '2-wheeler', x: 71, y: 17, efficiency: '92–95%', platforms: 'High-volume urban EVs', iconType: '2-wheeler' },
  { id: 'automotive', label: 'Automotive', x: 88, y: 14, efficiency: '93–96%', platforms: 'Global OEM architectures', iconType: 'automotive' },
];

export const VMODEL_STAGES: VModelStage[] = [
  {
    id: 'market-study',
    step: 1,
    label: 'Market study',
    side: 'left',
    row: 0,
    calloutTitle: 'Market study & competitive benchmarking',
    calloutText:
      'Import real teardown and benchmark datasets directly from A2MAC1 and OEM catalogs to establish realistic baseline targets for range, cost, and mass.',
    metric: '180+ benchmarked XEV baselines',
  },
  {
    id: 'concept-exploration',
    step: 2,
    label: 'Concept exploration',
    side: 'left',
    row: 0,
    calloutTitle: 'Concept exploration',
    calloutText:
      'ePOP can display data from benchmark measurements side-by-side with the concepts being explored, allowing teams to easily compare performance metrics.',
    metric: '100+ architectures screened in <30 min',
  },
  {
    id: 'system-specification',
    step: 3,
    label: 'System specification',
    side: 'left',
    row: 1,
    calloutTitle: 'System-level specification',
    calloutText:
      'Cascade vehicle range, gradeability, thermal, and TCO requirements into balanced subsystem envelopes across battery, inverter, e-motor, and transmission.',
    metric: '>90% subsystem alignment accuracy',
  },
  {
    id: 'component-specification',
    step: 4,
    label: 'Component specification',
    side: 'left',
    row: 2,
    calloutTitle: 'Component specification',
    calloutText:
      'Define exact torque-speed envelopes, cooling duties, gear ratios, and material grades so Tier-1 suppliers quote against physics-validated targets.',
    metric: '<5 kg CO₂e/kg material screening',
  },
  {
    id: 'detailed-design',
    step: 5,
    label: 'Detailed design',
    side: 'bottom',
    row: 3,
    calloutTitle: 'Detailed CAD & electromagnetic design',
    calloutText:
      'Export boundary conditions, duty cycles, and loss maps seamlessly to detailed FEA, CFD, and CAD tools without breaking traceability to system KPIs.',
    metric: 'Seamless FMU / MATLAB / CSV export',
  },
  {
    id: 'component-integration',
    step: 6,
    label: 'Component integration',
    side: 'right',
    row: 2,
    calloutTitle: 'Component integration',
    calloutText:
      'Replace early concept maps with measured supplier dyno data as hardware matures, instantly updating whole-vehicle efficiency and thermal predictions.',
    metric: 'Live hardware-in-the-loop map swap',
  },
  {
    id: 'system-verification',
    step: 7,
    label: 'System verification',
    side: 'right',
    row: 1,
    calloutTitle: 'System verification',
    calloutText:
      'Verify complete drive-cycle compliance across WLTP, EPA, RDE, and custom off-highway duty cycles before committing to expensive mule fleets.',
    metric: '>6 months saved vs physical trials',
  },
  {
    id: 'acceptance-test',
    step: 8,
    label: 'Acceptance test',
    side: 'right',
    row: 0,
    calloutTitle: 'Acceptance test correlation',
    calloutText:
      'Correlate virtual sign-off metrics directly against proving-ground telemetry to build executive-ready validation packs in minutes.',
    metric: '99.9% production correlation reliability',
  },
  {
    id: 'product-maintenance',
    step: 9,
    label: 'Product maintenance',
    side: 'right',
    row: 0,
    calloutTitle: 'Product maintenance & fleet evolution',
    calloutText:
      'Evaluate mid-cycle cell chemistry upgrades, software calibration updates, and next-gen derivative powertrains on a persistent digital twin.',
    metric: 'Continuous lifecycle TCO tracking',
  },
];

export const WHY_CHOOSE_US_STATS = [
  {
    icon: 'clock' as const,
    value: '<30 minutes',
    description: 'Set up and start getting answers instantly',
  },
  {
    icon: 'workflow' as const,
    value: '>90% system performance',
    description: 'Achieved by aligning neighbouring subsystems through simulation',
  },
  {
    icon: 'co2' as const,
    value: '<5 CO₂e per kg of mass',
    description: 'Achieved through material property-level screening',
  },
  {
    icon: 'hourglass' as const,
    value: '>6 months saved',
    description: 'By prototyping virtually instead hardware trial-and-error',
  },
];

export const INDUSTRIES: { id: IndustryId; label: string }[] = [
  { id: 'automotive', label: 'Automotive' },
  { id: 'cv', label: 'CV' },
  { id: 'off-highway', label: 'Off-highway' },
  { id: 'municipal', label: 'Municipal' },
  { id: 'stationary', label: 'Stationary' },
  { id: 'defense', label: 'Defense' },
  { id: 'marine', label: 'Marine' },
  { id: '2-wheeler', label: '2-wheeler' },
  { id: 'agv', label: 'AGV' },
  { id: 'aerospace', label: 'Aerospace' },
  { id: 'material-handling', label: 'Material handling' },
  { id: 'robotics', label: 'Robotics' },
];

export const INDUSTRY_BADGE_STYLES: Record<
  IndustryId,
  { bg: string; text: string; border: string }
> = {
  automotive: { bg: 'bg-[#113026]', text: 'text-[#35E6A0]', border: 'border-[#35E6A0]/20' },
  '2-wheeler': { bg: 'bg-[#1D223A]', text: 'text-[#90A2FF]', border: 'border-[#90A2FF]/20' },
  stationary: { bg: 'bg-[#103028]', text: 'text-[#3EE0A0]', border: 'border-[#3EE0A0]/20' },
  cv: { bg: 'bg-[#262D16]', text: 'text-[#C6E25B]', border: 'border-[#C6E25B]/20' },
  marine: { bg: 'bg-[#112838]', text: 'text-[#5BC0F8]', border: 'border-[#5BC0F8]/20' },
  municipal: { bg: 'bg-[#2E2615]', text: 'text-[#EAB84B]', border: 'border-[#EAB84B]/20' },
  'material-handling': { bg: 'bg-[#312017]', text: 'text-[#F28D52]', border: 'border-[#F28D52]/20' },
  'off-highway': { bg: 'bg-[#321F17]', text: 'text-[#EB7F4B]', border: 'border-[#EB7F4B]/20' },
  defense: { bg: 'bg-[#251C36]', text: 'text-[#AE8CFA]', border: 'border-[#AE8CFA]/20' },
  aerospace: { bg: 'bg-[#112C33]', text: 'text-[#4CD6EB]', border: 'border-[#4CD6EB]/20' },
  robotics: { bg: 'bg-[#301B2A]', text: 'text-[#EC7CB9]', border: 'border-[#EC7CB9]/20' },
  agv: { bg: 'bg-[#162C2D]', text: 'text-[#5EEAD4]', border: 'border-[#5EEAD4]/20' },
};

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-auto-1',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'BENCHMARKING',
    industry: 'automotive',
    industryLabel: 'AUTOMOTIVE',
    image: '/images/sector-automotive.jpg',
    summary:
      'Virtual benchmarking of dual-motor 800V SiC architectures against leading European C-segment EVs across WLTP and cold-weather highway cycles.',
    results: [
      { metric: 'Cycle Efficiency', value: '93.4%' },
      { metric: 'Battery Size Saved', value: '-6.2 kWh' },
      { metric: 'Time to Decision', value: '22 min' },
    ],
    date: '2025-11-12',
  },
  {
    id: 'cs-2w-1',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'BENCHMARKING',
    industry: '2-wheeler',
    industryLabel: '2-WHEELER',
    svgVehicle: '2-wheeler',
    summary:
      'Rapid powertrain sizing for urban swappable-battery electric scooters balancing hill-climb torque, thermal margin, and pack cost.',
    results: [
      { metric: 'Pack Cost Reduction', value: '-14%' },
      { metric: 'Urban Range Gain', value: '+18 km' },
      { metric: 'Variants Screened', value: '240' },
    ],
    date: '2025-10-28',
  },
  {
    id: 'cs-stat-1',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'EPOP CLOUD',
    industry: 'stationary',
    industryLabel: 'STATIONARY',
    image: '/images/sector-stationary.jpg',
    summary:
      'Co-optimization of modular LFP battery energy storage systems with solar/wind microgrid duty profiles for remote off-grid telecom sites.',
    results: [
      { metric: 'LCOE Reduction', value: '-19.3%' },
      { metric: 'Battery Cycle Life', value: '+2.4 yrs' },
      { metric: 'Round-Trip Efficiency', value: '91.2%' },
    ],
    date: '2025-10-15',
  },
  {
    id: 'cs-2w-2',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'BENCHMARKING',
    industry: '2-wheeler',
    industryLabel: '2-WHEELER',
    svgVehicle: '2-wheeler',
    summary:
      'Comparative teardown benchmarking of hub-motor vs mid-drive belt transmissions for last-mile commercial e-mopeds.',
    results: [
      { metric: 'Drivetrain Loss Cut', value: '-21%' },
      { metric: 'Unsprung Mass Cut', value: '-4.8 kg' },
      { metric: 'Payback Period', value: '11 mos' },
    ],
    date: '2025-09-29',
  },
  {
    id: 'cs-cv-1',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'EPOP CONCEPT',
    industry: 'cv',
    industryLabel: 'CV',
    svgVehicle: 'cv',
    summary:
      'Long-haul 40-ton electric tractor-trailer battery and e-axle sizing across European highway elevation profiles and megawatt charging schedules.',
    results: [
      { metric: 'TCO Advantage', value: '-12.6%' },
      { metric: 'Payload Preserved', value: '+1.4 t' },
      { metric: 'Charging Window', value: '38 min' },
    ],
    date: '2025-09-18',
  },
  {
    id: 'cs-marine-1',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'EPOP PRO',
    industry: 'marine',
    industryLabel: 'MARINE',
    svgVehicle: 'marine',
    summary:
      'Series-hybrid and full-electric propulsion modeling for coastal passenger vessels with real wave-resistance and harbor fast-charge modeling.',
    results: [
      { metric: 'Fuel Burn Reduction', value: '-64%' },
      { metric: 'Zero-Emission Range', value: '32 nm' },
      { metric: 'Peak Power Trim', value: '-18%' },
    ],
    date: '2025-09-02',
  },
  {
    id: 'cs-muni-1',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'EPOP CLOUD',
    industry: 'municipal',
    industryLabel: 'MUNICIPAL',
    svgVehicle: 'municipal',
    summary:
      'Stop-start urban duty-cycle simulation for electric municipal utility sweepers and refuse trucks incorporating hydraulic PTO auxiliary loads.',
    results: [
      { metric: 'Regen Energy Capture', value: '34%' },
      { metric: 'Shift Completion', value: '100%' },
      { metric: 'CO₂e Avoided / Yr', value: '42 t' },
    ],
    date: '2025-08-21',
  },
  {
    id: 'cs-cv-2',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'EPOP CONCEPT',
    industry: 'cv',
    industryLabel: 'CV',
    svgVehicle: 'cv',
    summary:
      'Multi-speed vs single-speed e-axle trade-off analysis for regional refrigerated distribution trucks across mixed alpine routes.',
    results: [
      { metric: 'Gradeability Margin', value: '+26%' },
      { metric: 'Energy Saved', value: '8.7%' },
      { metric: 'Simulation Runtime', value: '14 min' },
    ],
    date: '2025-08-09',
  },
  {
    id: 'cs-mh-1',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'EPOP PRO',
    industry: 'material-handling',
    industryLabel: 'MATERIAL HANDLING',
    svgVehicle: 'material-handling',
    summary:
      'High-cycle warehouse robotic crane and forklift electrification balancing rapid opportunity charging with thermal longevity.',
    results: [
      { metric: 'Uptime Availability', value: '99.4%' },
      { metric: 'Cell Degradation', value: '-31%' },
      { metric: 'Fleet OpEx Cut', value: '-24%' },
    ],
    date: '2025-07-24',
  },
  {
    id: 'cs-oh-1',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'EPOP PRO',
    industry: 'off-highway',
    industryLabel: 'OFF-HIGHWAY',
    image: '/images/sector-off-highway.jpg',
    summary:
      'Electro-hydraulic architecture optimization for 20-ton electric excavators simulating digging, slewing, and boom recovery cycles.',
    results: [
      { metric: 'Boom Regen Recovery', value: '28%' },
      { metric: 'Battery Pack Trim', value: '-45 kWh' },
      { metric: 'Shift Runtime', value: '8.5 hrs' },
    ],
    date: '2025-07-11',
  },
  {
    id: 'cs-def-1',
    title: 'Empowering next-gen EVs with real-time performance',
    tool: 'BENCHMARKING',
    industry: 'defense',
    industryLabel: 'DEFENSE',
    image: '/images/sector-defense.jpg',
    summary:
      'Silent-watch and extended-range hybrid propulsion synthesis for 6x6 autonomous tactical unmanned ground vehicles across extreme terrains.',
    results: [
      { metric: 'Silent Watch Endurance', value: '72 hrs' },
      { metric: 'Thermal Signature', value: '-58%' },
      { metric: 'Mission Range', value: '+41%' },
    ],
    date: '2025-06-28',
  },
  {
    id: 'cs-oh-2',
    title: 'Fleet analytics for heavy-duty vehicles',
    tool: 'EPOP PRO',
    industry: 'off-highway',
    industryLabel: 'OFF-HIGHWAY',
    image: '/images/sector-off-highway.jpg',
    summary:
      'Wheel-loader hybrid vs full-BEV TCO sensitivity modeling under quarry duty cycles and diesel-to-grid energy price shifts.',
    results: [
      { metric: '3-Year TCO Savings', value: '€84k' },
      { metric: 'Peak Inverter Load', value: '-15%' },
      { metric: 'Time Saved', value: '6 mos' },
    ],
    date: '2025-06-14',
  },
];

export const SOLUTION_TABS: SolutionTab[] = [
  {
    id: 'concept',
    code: '01',
    name: 'ePOP Concept',
    tagline: 'Rapid early-stage architecture screening and battery-drivetrain sizing.',
    capabilities: [
      {
        icon: 'cycle',
        title: 'High-fidelity cycle modelling',
        detail: 'Run WLTP, EPA, VECTO, or custom real-world telemetry drive cycles with physics-based loss maps.',
      },
      {
        icon: 'library',
        title: 'Comprehensive component and architecture library',
        detail: 'Mix and match validated batteries, SiC/IGBT inverters, e-motors, and multi-speed gearboxes in seconds.',
      },
      {
        icon: 'compare',
        title: 'Architecture comparison & optimization',
        detail: 'Sweep hundreds of powertrain topologies simultaneously across efficiency, mass, cost, and CO₂e.',
      },
      {
        icon: 'decision',
        title: 'Insightful output and decision support',
        detail: 'Generate executive-ready Sankey loss diagrams, Pareto fronts, and shareable PDF business cases.',
      },
    ],
    caseStudyIds: ['cs-auto-1', 'cs-2w-1', 'cs-stat-1', 'cs-cv-1'],
  },
  {
    id: 'pro',
    code: '02',
    name: 'ePOP Pro',
    tagline: 'Detailed speed-torque optimization, thermal coupling, and material-level engineering.',
    capabilities: [
      {
        icon: 'cycle',
        title: 'Detailed speed-torque operating point mapping',
        detail: 'Analyze continuous vs peak torque envelopes, inverter switching losses, and gear mesh efficiency.',
      },
      {
        icon: 'library',
        title: 'Material property & CO₂e screening',
        detail: 'Connect electrical steel, magnet, and structural alloy datasets directly to mass and lifecycle emissions.',
      },
      {
        icon: 'compare',
        title: 'Multi-objective Pareto architecture solver',
        detail: 'Co-optimize battery voltage, gear ratios, and e-motor sizing against strict packaging constraints.',
      },
      {
        icon: 'decision',
        title: 'Supplier RFQ & CAE handover packs',
        detail: 'Export verified component specifications directly to FEA/CFD workflows and Tier-1 sourcing teams.',
      },
    ],
    caseStudyIds: ['cs-oh-1', 'cs-marine-1', 'cs-mh-1', 'cs-oh-2'],
  },
  {
    id: 'benchmarking',
    code: '03',
    name: 'Benchmarking',
    tagline: 'A2MAC1-powered virtual teardowns inside a live dynamic simulation environment.',
    capabilities: [
      {
        icon: 'cycle',
        title: 'Virtual XEV dyno validation in days',
        detail: 'Simulate competitor vehicles directly from teardown measurements without booking physical test cells.',
      },
      {
        icon: 'library',
        title: 'Integrated A2MAC1 XEV component catalog',
        detail: 'Access 180+ production e-motors, inverters, and battery packs ready to drop into your own vehicle.',
      },
      {
        icon: 'compare',
        title: 'Side-by-side concept vs competitor overlays',
        detail: 'Quantify exactly where your concept outperforms benchmarked market leaders in efficiency and TCO.',
      },
      {
        icon: 'decision',
        title: 'Defensible price-premium business cases',
        detail: 'Translate component-level innovations into system-level range and cost advantages for OEM buyers.',
      },
    ],
    caseStudyIds: ['cs-def-1', 'cs-auto-1', 'cs-2w-2', 'cs-stat-1'],
  },
];

export const PRICING_PLANS = [
  {
    id: 'concept',
    name: 'Concept',
    popular: false,
    description: 'Fast early-stage powertrain sizing and architecture comparison for agile engineering teams.',
    monthlyPrice: '€1,490',
    yearlyPrice: '€1,120',
    priceSubtext: 'per seat / month, billed',
    cta: 'Start with Concept',
    featureIntro: 'Core platform includes',
    features: [
      'High-fidelity drive cycle & range modelling',
      'Standard EV, hybrid & ICE component library',
      'Battery sizing, TCO & packaging trade-off charts',
      'Decision-ready PDF stakeholder reports',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    popular: true,
    description: 'Advanced tool for detailed speed-torque analysis and architecture optimisation.',
    monthlyPrice: 'On request',
    yearlyPrice: 'On request',
    priceSubtext: 'Pricing available upon inquiry',
    cta: 'Book a demo',
    featureIntro: 'Everything in Concept, plus',
    features: [
      'Detailed speed-torque modelling across operating conditions',
      'Configurable component combinations with efficiency optimisation',
      'Material property-level CO₂e & mass screening',
      'Custom OEM duty cycles & FMU / MATLAB export',
    ],
  },
  {
    id: 'enterprise',
    name: 'ePOP Cloud',
    popular: false,
    description: 'Organization-wide simulation infrastructure with A2MAC1 benchmarking and dedicated engineering support.',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    priceSubtext: 'Tailored multi-team enterprise licensing',
    cta: 'Contact sales',
    featureIntro: 'Everything in Pro, plus',
    features: [
      'Full A2MAC1 XEV dynamic benchmarking library',
      'Private cloud deployment & SSO / ISO 27001 controls',
      'Batch cloud optimization across 1,000+ configurations',
      'Dedicated ZeBeyond simulation engineering partner',
    ],
  },
];

export const BLOG_PAGES: BlogArticle[][] = [
  [
    {
      id: 'blog-1',
      category: 'AUTOMOTIVE',
      title: 'Optimizing EV battery systems through simulation',
      date: '11 Oct 2025',
      readTime: '6 min read',
      image: '/images/blog-automotive.jpg',
      excerpt:
        'How system-level virtual screening cuts battery over-sizing by up to 11% while improving cold-weather range and pack-level TCO.',
      body: [
        'Battery packs remain the single largest driver of electric vehicle cost, curb weight, and embedded carbon footprint. Yet early concept teams are frequently forced to lock cell chemistry and pack capacity months before full subsystem loss maps are validated.',
        'By connecting cell electro-thermal models directly with inverter switching losses, e-motor efficiency islands, and gearbox ratios inside ePOP, engineering teams evaluate hundreds of pack-drivetrain pairings in under 30 minutes.',
        'In recent OEM benchmarks, aligning battery voltage architecture (400V vs 800V) with SiC inverter sizing reduced required pack energy by 6.2 kWh on identical WLTP range targets—saving over €680 per vehicle at volume production.',
      ],
    },
    {
      id: 'blog-2',
      category: 'OFF-HIGHWAY',
      title: 'Smarter power units for construction machinery',
      date: '19 Sep 2025',
      readTime: '5 min read',
      sceneType: 'off-highway',
      excerpt:
        'Electrifying excavators and wheel loaders requires modeling transient hydraulic loads alongside energy recovery from boom lowering.',
      body: [
        'Unlike passenger vehicles that follow standardized highway cycles, off-highway construction machinery experiences extreme peak power spikes coupled with long low-load idling intervals.',
        'ePOP enables powertrain engineers to import real excavator telemetry—separating swing, travel, and hydraulic boom duties—to accurately size batteries and electro-hydraulic actuators for full 8-hour work shifts.',
      ],
    },
    {
      id: 'blog-3',
      category: 'DEFENSE',
      title: 'Modeling hybrid propulsion for defense missions',
      date: '07 Aug 2025',
      readTime: '6 min read',
      sceneType: 'defense',
      excerpt:
        'Balancing silent-watch acoustic stealth, exportable electrical power, and extreme terrain mobility with physics-based hybrid modeling.',
      body: [
        'Modern unmanned and crewed defense platforms demand multi-mode propulsion: extended diesel-hybrid range to reach operational areas followed by hours of near-zero thermal and acoustic silent-watch capability.',
        'Virtual architecture exploration allows defense engineering teams to trade generator sizing, armor mass growth, and high-C-rate buffer packs long before fabricating costly physical prototypes.',
      ],
    },
    {
      id: 'blog-4',
      category: 'STATIONARY',
      title: 'Efficient energy storage for stationary power systems',
      date: '15 Jul 2025',
      readTime: '6 min read',
      image: '/images/blog-stationary.jpg',
      excerpt:
        'Maximizing round-trip efficiency and cycle longevity in industrial stationary BESS deployments through converter-cell co-simulation.',
      body: [
        'Stationary energy storage operators face tight levelized cost of storage (LCOS) margins where even a 1.5% improvement in inverter partial-load efficiency compounds into millions over a 15-year asset life.',
        'Using ePOP Cloud, teams simulate multi-year grid arbitrage and renewable firming profiles to select optimal cell chemistries, thermal HVAC setpoints, and power electronics topologies.',
      ],
    },
  ],
  [
    {
      id: 'blog-5',
      category: 'AUTOMOTIVE',
      title: 'Bridging A2MAC1 teardown data with live vehicle simulation',
      date: '28 Jun 2025',
      readTime: '7 min read',
      image: '/images/story-a2mac1.jpg',
      excerpt:
        'Why static teardown spreadsheets are no longer enough—and how dynamic benchmarking compresses competitive analysis from months to days.',
      body: [
        'Traditional competitive benchmarking stops at physical teardown dimensions and static mass tables. Knowing a competitor e-motor weighs 38 kg does not reveal how it performs across your vehicle aerodynamics and tire rolling resistance.',
        'Through the A2MAC1 and ZeBeyond partnership, benchmarked XEV components become live, physics-validated simulation blocks ready for direct drop-in comparison.',
      ],
    },
    {
      id: 'blog-6',
      category: 'OFF-HIGHWAY',
      title: 'Material-level CO₂e screening in heavy-duty e-axles',
      date: '09 Jun 2025',
      readTime: '5 min read',
      sceneType: 'off-highway',
      excerpt:
        'Connecting clean steel grades and magnetic laminates directly to system efficiency and lifecycle carbon budgets.',
      body: [
        'Decarbonizing powertrains requires looking beyond tailpipe emissions to embedded manufacturing carbon. ePOP links material property cards directly to component geometry and drive-cycle energy losses.',
      ],
    },
    {
      id: 'blog-7',
      category: 'DEFENSE',
      title: 'Thermal resilience in autonomous 6x6 UGV drivelines',
      date: '22 May 2025',
      readTime: '6 min read',
      sceneType: 'defense',
      excerpt:
        'Simulating desert and arctic ambient boundaries to prevent thermal derating during high-grade off-road climbs.',
      body: [
        'Autonomous ground vehicles operate in unforgiving ambient extremes where sealed enclosures constrain airflow. Coupled electro-thermal modeling highlights derating bottlenecks in minutes.',
      ],
    },
    {
      id: 'blog-8',
      category: 'STATIONARY',
      title: 'Scaling megawatt charging hubs with buffered storage',
      date: '04 May 2025',
      readTime: '5 min read',
      image: '/images/blog-stationary.jpg',
      excerpt:
        'Right-sizing local battery buffers for commercial EV depots to avoid costly grid transformer upgrades.',
      body: [
        'Commercial fleet depots adopting megawatt charging systems can cut peak utility demand charges by up to 42% using simulation-sized stationary battery buffers.',
      ],
    },
  ],
];
