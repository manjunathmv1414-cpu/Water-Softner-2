import heroCinematicImg from '../assets/images/hero_softener_cinematic_1795848787543.jpg';
import installedSystemImg from '../assets/images/editorial_installed_system_1795848788101.jpg';
import technicianServiceImg from '../assets/images/technician_maintenance_service_1795848789594.jpg';
import resinCloseupImg from '../assets/images/resin_media_closeup_1795848790650.jpg';
import valveRepairImg from '../assets/images/control_valve_repair_1795848790878.jpg';
import commercialPlantImg from '../assets/images/commercial_water_plant_1795848791889.jpg';

export type ServiceOption =
  | 'Water Softener Installation'
  | 'Routine Maintenance'
  | 'Resin Media Replacement'
  | 'Valve or Tank Repairs'
  | 'General Inspection';

export const SERVICE_OPTIONS: ServiceOption[] = [
  'Water Softener Installation',
  'Routine Maintenance',
  'Resin Media Replacement',
  'Valve or Tank Repairs',
  'General Inspection',
];

/**
 * Editable Business Contact Configuration
 * Replace these placeholder values with verified company details prior to launch.
 */
export const BUSINESS_CONTACT = {
  brandName: 'HydroLine',
  fullBrandName: 'HydroLine Softening',
  tagline: 'Better Water. Better Living. Expert Water Softener Care.',
  phoneDisplay: '+91 80 XXXX XXXX',
  phoneHref: 'tel:+918000000000',
  whatsappHref: 'https://wa.me/918000000000?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20water%20softener%20service%20in%20Bangalore.',
  email: 'service@hydroline-bangalore.example',
  address: 'Service Office Address — Update with verified Bengaluru address',
  workingHours: 'Mon – Sat · 8:30 AM – 7:00 PM IST',
  city: 'Bangalore, Karnataka',
  isPlaceholderContact: true,
};

export const SITE_IMAGES = {
  heroCinematic: heroCinematicImg,
  installedSystem: installedSystemImg,
  technicianService: technicianServiceImg,
  resinCloseup: resinCloseupImg,
  valveRepair: valveRepairImg,
  commercialPlant: commercialPlantImg,
} as const;

export interface WaterConcern {
  number: string;
  title: string;
  summary: string;
  annotation: string;
  serviceTarget: ServiceOption;
}

export const WATER_CONCERNS: WaterConcern[] = [
  {
    number: '01',
    title: 'Reduced softening performance',
    summary:
      'Hardness scale returning on fixtures, glass partitions, or heaters often signals an overloaded media bed or bypassed flow.',
    annotation: 'Outlet hardness test',
    serviceTarget: 'General Inspection',
  },
  {
    number: '02',
    title: 'Incorrect regeneration cycles',
    summary:
      'Misconfigured timers, flow meters, or backwash durations can leave resin partially regenerated or waste excess water and salt.',
    annotation: 'Controller calibration',
    serviceTarget: 'Routine Maintenance',
  },
  {
    number: '03',
    title: 'Salt bridging inside the brine tank',
    summary:
      'A hardened crust can form above the water level, preventing salt from dissolving into brine even when the tank looks full.',
    annotation: 'Brine tank inspection',
    serviceTarget: 'Routine Maintenance',
  },
  {
    number: '04',
    title: 'Resin media deterioration',
    summary:
      'Over time, silt, iron, chlorine exposure, or physical wear can reduce the ion-exchange capacity of cation resin beads.',
    annotation: 'Media assessment',
    serviceTarget: 'Resin Media Replacement',
  },
  {
    number: '05',
    title: 'Control valve issues',
    summary:
      'Worn internal seals, blocked brine injectors, or stuck valve motors can interrupt service flow and regeneration sequencing.',
    annotation: 'Multi-port head diagnostics',
    serviceTarget: 'Valve or Tank Repairs',
  },
  {
    number: '06',
    title: 'Water leakage and pressure-related concerns',
    summary:
      'Weeping unions, cracked fittings, bypass valve seepage, or pressure drops across pre-filters require prompt mechanical attention.',
    annotation: 'Manifold & pressure check',
    serviceTarget: 'Valve or Tank Repairs',
  },
];

export interface InspectionModule {
  id: 'hardness' | 'brine' | 'media' | 'leaks';
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  checks: string[];
  calloutPosition: { x: number; y: number };
  technicalNote: string;
}

export const INSPECTION_MODULES: InspectionModule[] = [
  {
    id: 'hardness',
    index: '01',
    title: 'Hardness & Regeneration Checks',
    shortLabel: 'Hardness & Cycles',
    summary:
      'Baseline water testing paired with a full review of your control head schedule and operating flow parameters.',
    checks: [
      'Testing raw and treated water hardness',
      'Verifying automatic or manual regeneration cycles',
      'Checking digital or timer control settings',
      'Inspecting system operating parameters and pressure',
    ],
    calloutPosition: { x: 248, y: 112 },
    technicalNote: 'Calibrates regeneration frequency to inlet water conditions.',
  },
  {
    id: 'brine',
    index: '02',
    title: 'Brine Tank & Salt Care',
    shortLabel: 'Brine & Salt',
    summary:
      'Ensuring clean brine preparation so every regeneration cycle draws properly saturated salt solution.',
    checks: [
      'Checking for salt bridging inside the tank',
      'Inspecting salt mushing and sediment buildup',
      'Cleaning the brine tank interior and brine well',
      'Checking and advising on appropriate salt levels',
    ],
    calloutPosition: { x: 432, y: 278 },
    technicalNote: 'Prevents hollow salt crusts and clogged brine draw lines.',
  },
  {
    id: 'media',
    index: '03',
    title: 'Media & Valves',
    shortLabel: 'Media & Valves',
    summary:
      'Deep inspection of the active softening core, upstream sediment filtration, and flow-control internals.',
    checks: [
      'Inspecting resin media condition and bed depth',
      'Replacing resin media when necessary',
      'Cleaning upstream sediment pre-filters',
      'Servicing multi-port control valves',
      'Inspecting brine injectors and drain lines',
    ],
    calloutPosition: { x: 248, y: 274 },
    technicalNote: 'Protects exchange capacity and maintains smooth backwash flow.',
  },
  {
    id: 'leaks',
    index: '04',
    title: 'Leak & Repair Work',
    shortLabel: 'Leaks & Repairs',
    summary:
      'Thorough mechanical inspection across piping manifolds, unions, pressure gauges, and auxiliary pumps.',
    checks: [
      'Checking fittings and plumbing lines for leaks',
      'Identifying faulty or worn control valves',
      'Inspecting booster or feed pumps where installed',
      'Repairing serviceable faulty components',
    ],
    calloutPosition: { x: 112, y: 158 },
    technicalNote: 'Secures inlet, outlet, bypass, and drain connections.',
  },
];

export interface JourneyStage {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export const SERVICE_JOURNEY: JourneyStage[] = [
  {
    step: '01',
    title: 'Tell Us What You Need',
    description:
      'Submit your water softener service requirement through our enquiry form or contact channel with your Bangalore location.',
    detail: 'Installation, maintenance, resin media, or repair',
  },
  {
    step: '02',
    title: 'Understand Your System',
    description:
      'Our service team connects with you to discuss your water softener type, capacity, location, and any reported issues.',
    detail: 'Clear scope discussion before scheduling',
  },
  {
    step: '03',
    title: 'Inspection & Service',
    description:
      'A technician assesses the installation on site and carries out the agreed installation, maintenance, replacement, or repair work.',
    detail: 'Structured component-by-component execution',
  },
  {
    step: '04',
    title: 'Service Guidance',
    description:
      'You receive practical operating and maintenance guidance covering salt refilling, regeneration awareness, and upkeep.',
    detail: 'Simple, clear handover notes for everyday use',
  },
];

export const TRUST_QUALITIES = [
  {
    title: 'Focused water softener servicing',
    detail: 'Dedicated attention to residential and commercial water softening equipment rather than general odd-job plumbing.',
  },
  {
    title: 'Installation and repair support',
    detail: 'End-to-end technical assistance from initial piping and valve setup through ongoing mechanical servicing.',
  },
  {
    title: 'System component inspection',
    detail: 'Structured examination of vessels, headers, pre-filters, bypass valves, injectors, and drain lines.',
  },
  {
    title: 'Attention to regeneration settings',
    detail: 'Careful verification of backwash, brine draw, slow rinse, and refill stages to support consistent operation.',
  },
  {
    title: 'Brine tank and salt maintenance',
    detail: 'Checking for salt bridging, mushing, and brine well blockages so regeneration draws clean brine.',
  },
  {
    title: 'Resin media and valve servicing',
    detail: 'Honest assessment of resin media wear and practical repair or servicing of multi-port control valves.',
  },
  {
    title: 'Residential and commercial enquiries',
    detail: 'Service coordination structured for individual villas and apartments as well as larger commercial utility plants.',
  },
  {
    title: 'Clear communication about requirements',
    detail: 'Plain-language explanations of what your system needs before carrying out repairs or media replacement.',
  },
];

export interface BangaloreLocality {
  id: string;
  name: string;
  zone: 'East' | 'South' | 'Central' | 'North' | 'West';
  x: number;
  y: number;
  note: string;
}

/**
 * Editable list of Bangalore service localities for map illustration and coverage enquiries.
 * Update this list to reflect the exact areas currently served by the business.
 */
export const BANGALORE_LOCALITIES: BangaloreLocality[] = [
  { id: 'whitefield', name: 'Whitefield', zone: 'East', x: 428, y: 206, note: 'Residential & commercial enquiries' },
  { id: 'indiranagar', name: 'Indiranagar', zone: 'Central', x: 322, y: 212, note: 'Independent homes & apartments' },
  { id: 'koramangala', name: 'Koramangala', zone: 'South', x: 306, y: 268, note: 'Homes, cafes & offices' },
  { id: 'hsr', name: 'HSR Layout', zone: 'South', x: 332, y: 312, note: 'Villas & apartment utilities' },
  { id: 'sarjapur', name: 'Sarjapur Road', zone: 'East', x: 396, y: 316, note: 'Gated communities & villas' },
  { id: 'jayanagar', name: 'Jayanagar', zone: 'South', x: 244, y: 282, note: 'Independent residences' },
  { id: 'jpnagar', name: 'JP Nagar', zone: 'South', x: 240, y: 332, note: 'Residential & commercial spaces' },
  { id: 'electronic-city', name: 'Electronic City', zone: 'South', x: 344, y: 392, note: 'Apartments & commercial plants' },
  { id: 'hebbal', name: 'Hebbal', zone: 'North', x: 266, y: 120, note: 'North corridor enquiries' },
  { id: 'yelahanka', name: 'Yelahanka', zone: 'North', x: 278, y: 74, note: 'Villas & residential layouts' },
  { id: 'malleshwaram', name: 'Malleshwaram', zone: 'West', x: 212, y: 174, note: 'Residential water softeners' },
  { id: 'bannerghatta', name: 'Bannerghatta Road', zone: 'South', x: 262, y: 374, note: 'Apartments & hospitality' },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What does a water softener service include?',
    answer:
      'A standard professional service includes raw and softened water hardness checks, verifying regeneration cycle schedules and control valve settings, inspecting the brine tank for salt bridging or mushing, cleaning pre-filters and brine injectors, evaluating resin media condition, and checking fittings, valves, and pumps for leaks.',
  },
  {
    id: 'faq-2',
    question: 'How often should a water softener be maintained?',
    answer:
      'Service intervals depend on your feed water hardness, daily consumption, and system configuration. Many residential installations benefit from a periodic inspection every 3 to 6 months, while commercial water softeners operating under heavier daily loads often follow a tighter scheduled maintenance plan.',
  },
  {
    id: 'faq-3',
    question: 'When should water softener resin media be replaced?',
    answer:
      'Resin media should be evaluated for replacement when water stays hard even after proper salt refilling and regeneration, when resin beads break down or pass fines into the line, or when prolonged exposure to iron, silt, or chlorine reduces ion-exchange capacity.',
  },
  {
    id: 'faq-4',
    question: 'What causes salt bridging in a brine tank?',
    answer:
      'Salt bridging occurs when humidity changes, compacted salt, or lower-grade salt forms a solid crust above the water level inside the brine tank. This creates an empty pocket beneath the crust so salt no longer dissolves into brine during regeneration.',
  },
  {
    id: 'faq-5',
    question: 'Why is my water softener not regenerating properly?',
    answer:
      'Incomplete or missed regeneration can be caused by incorrect timer or meter programming, a clogged brine injector or venturi, restricted drain lines, salt bridging inside the brine tank, low inlet pressure, or worn internal seals and drive mechanisms in the control valve.',
  },
  {
    id: 'faq-6',
    question: 'Can faulty control valves be repaired?',
    answer:
      'In many cases, yes. Common valve faults—including worn seal-and-spacer packs, stuck pistons, blocked injectors, leaking O-rings, or loose bypass connections—can be inspected and repaired on site. If a valve body or controller is beyond economical repair, the technician will advise on replacement options.',
  },
  {
    id: 'faq-7',
    question: 'Do you provide water softener installation in Bangalore?',
    answer:
      'Yes. We provide water softener installation services in Bangalore with careful attention to system placement, inlet and outlet plumbing alignment, bypass assemblies, drain routing, brine tank setup, and initial control valve configuration.',
  },
  {
    id: 'faq-8',
    question: 'Do you provide residential and commercial water softener servicing?',
    answer:
      'Yes. We handle enquiries for independent houses, villas, apartments, and residential buildings, as well as hotels, restaurants, offices, hospitality spaces, and commercial buildings with higher-capacity softening equipment.',
  },
  {
    id: 'faq-9',
    question: 'How can I book a water softener service?',
    answer:
      'You can submit your details using the Request a Service form at the top of this page, choose the service you need, and specify your location in Bangalore. Our team will follow up to understand your system and confirm a suitable visit.',
  },
  {
    id: 'faq-10',
    question: 'How can I check whether my location is covered?',
    answer:
      'Enter your Bangalore locality in the Service Coverage section on this page or submit an enquiry with your area details. Our team will confirm technician availability and scheduling for your specific location.',
  },
];
