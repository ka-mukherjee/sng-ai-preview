export interface ProductItem {
  id: string;
  index: string;
  codename: string;
  category: string;
  tagline: string;
  description: string;
  capabilities: string[];
  externalDomain: string;
  externalUrl: string;
  status: 'Live Platform' | 'Enterprise Beta' | 'Active Deployment';
}

export interface ServicePillar {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ClientSlot {
  id: string;
  name: string;
  sector: string;
  region: string;
  logoUrl?: string;
  description?: string;
  isNew?: boolean;
}

export const CALENDLY_URL = 'https://calendly.com/ankesh-shawandgoswami/30min';

export const TRANSFORMATION_STAGES: readonly string[] = [
  'Discover',
  'Prepare',
  'Build',
  'Embed',
  'Scale',
];

export function isValidProductUrl(url: string, domain: string): boolean {
  if (typeof url !== 'string' || typeof domain !== 'string') {
    return false;
  }
  const rawUrl = url.trim();
  const expectedDomain = domain.trim().toLowerCase();
  if (!rawUrl || !expectedDomain) {
    return false;
  }
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username !== '' || parsed.password !== '' || parsed.port !== '') {
      return false;
    }
    return parsed.hostname.toLowerCase() === expectedDomain;
  } catch {
    return false;
  }
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'cyber',
    index: 'prd // 01',
    codename: 'sng · cyber defense',
    category: 'Cybersecurity & Digital Resistance',
    tagline: 'Investigate unusual network activity and coordinate incident response.',
    description:
      'Built for enterprise security teams and critical operations. Surfaces lateral movement signals, maps exposed attack surfaces, and coordinates rapid containment workflows across cloud and on-premise environments.',
    capabilities: [
      'Behavioral anomaly and intrusion signal triage',
      'Continuous external and internal attack-surface mapping',
      'Sovereign, private-cloud, and air-gapped deployment options',
    ],
    externalDomain: 'cyber.sng-ai.com',
    externalUrl: 'https://cyber.sng-ai.com',
    status: 'Live Platform',
  },
  {
    id: 'legal',
    index: 'prd // 02',
    codename: 'sng · legal intelligence',
    category: 'Legal AI & Regulatory GRC',
    tagline: 'Review contracts, identify clause-level risks and verify supporting citations across jurisdictions.',
    description:
      'Structured legal review platform that examines complex multi-party agreements, flags non-standard clause deviations, maps regulatory exposure, and links every finding to verifiable source citations across jurisdictions.',
    capabilities: [
      'Multi-jurisdiction contract review and clause risk scoring',
      'Citation-grounded precedent, statute, and policy lookup',
      'Structured GRC review workflows and exportable audit logs',
    ],
    externalDomain: 'legal.sng-ai.com',
    externalUrl: 'https://legal.sng-ai.com',
    status: 'Live Platform',
  },
  {
    id: 'infra',
    index: 'prd // 03',
    codename: 'sng · critical infrastructure',
    category: 'Energy, Oil & Physical-Digital Resilience',
    tagline: 'Investigate abnormal pipeline, asset, and field-sensor readings.',
    description:
      'Combines operational sensor streams with anomaly detection models to help engineering teams monitor pipelines, energy assets, and industrial corridors across physical and digital operations.',
    capabilities: [
      'Pipeline pressure, flow, and leak anomaly monitoring',
      'Unified physical and digital asset resilience telemetry',
      'Edge-capable inference for remote industrial sites',
    ],
    externalDomain: 'infra.sng-ai.com',
    externalUrl: 'https://infra.sng-ai.com',
    status: 'Active Deployment',
  },
  {
    id: 'nexus',
    index: 'prd // 04',
    codename: 'sng · nexus core',
    category: 'Private LLM Orchestration & Data Lakehouse',
    tagline: 'Connect private enterprise data and approved models to business workflows.',
    description:
      'Governed enterprise AI foundation combining role-based model routing, extended-context document analysis, unified data lakehouse pipelines, and operational agents integrated with CRM and ERP systems.',
    capabilities: [
      'Role-governed multi-model LLM gateway & context engineering',
      'Enterprise data lakehouse and executive insight dashboards',
      'AI-assisted CRM, ERP, supply chain, and procurement workflows',
    ],
    externalDomain: 'nexus.sng-ai.com',
    externalUrl: 'https://nexus.sng-ai.com',
    status: 'Live Platform',
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    index: '01',
    title: 'AI Strategy & Executive Roadmaps',
    summary:
      'Working with leadership teams to evaluate high-impact AI opportunities, build clear business cases, and sequence multi-quarter transformation roadmaps.',
    deliverables: [
      'Enterprise AI Opportunity & Readiness Assessment',
      'Business Case & Capital Allocation Modeling',
      'Phased Transformation & Adoption Roadmap',
    ],
  },
  {
    index: '02',
    title: 'Data & Digital Engineering',
    summary:
      'Designing modern data lakehouse architectures, cloud foundations, and enterprise integrations required to run production AI reliably.',
    deliverables: [
      'Enterprise Data Lakehouse Architecture',
      'Cloud Modernization & Pipeline Engineering',
      'Core ERP, CRM & Operational System Integration',
    ],
  },
  {
    index: '03',
    title: 'Business & Process Transformation',
    summary:
      'Re-engineering core workflows, supply chains, and operating models with hands-on change management so teams adopt new capabilities effectively.',
    deliverables: [
      'Operational Workflow & Process Re-Engineering',
      'Operating Model Design & Executive Advisory',
      'Change Management & Team Enablement',
    ],
  },
  {
    index: '04',
    title: 'Governance, Risk & Responsible AI',
    summary:
      'Establishing practical institutional controls for data privacy, model review, security protocols, and regulatory compliance.',
    deliverables: [
      'Responsible AI & Data Governance Frameworks',
      'Model Risk Evaluation & Security Protocols',
      'Sector Regulatory & Compliance Readiness',
    ],
  },
];

export const INITIAL_CLIENTS: ClientSlot[] = [
  {
    id: 'c-new-1',
    name: 'New Enterprise Partner 01',
    sector: 'Digital & Physical Resilience',
    region: 'UK / Global',
    description: 'Newly onboarded strategic enterprise engagement.',
    isNew: true,
  },
  {
    id: 'c-new-2',
    name: 'New Enterprise Partner 02',
    sector: 'Enterprise AI Operations',
    region: 'India / Global',
    description: 'Newly onboarded AI transformation and product deployment.',
    isNew: true,
  },
  {
    id: 'nano-international',
    name: 'Nano International LLC',
    sector: 'FMCG Distribution · All About Quality',
    region: 'Ulaanbaatar, Mongolia',
    logoUrl: '/images/nano.jpeg',
    description: 'Leading consumer goods and FMCG distribution enterprise across East Asia.',
  },
  {
    id: 'petronet-mhb',
    name: 'Petronet MHB Limited',
    sector: 'Oil & Gas Pipeline Infrastructure',
    region: 'Bangalore, India',
    logoUrl: '/images/petronet.png',
    description: 'Energy distribution pipeline and infrastructure company optimizing predictive maintenance.',
  },
  {
    id: 'ezintsha-research',
    name: 'Ezintsha Research',
    sector: 'Healthcare & Trial Analytics',
    region: 'Cape Town, South Africa',
    logoUrl: '/images/Ezintsha.png',
    description: 'Academic medical research organization advancing public healthcare and trial analytics.',
  },
  {
    id: 'moriton-equine',
    name: 'Moriton Equine Clinic',
    sector: 'Equine Health & Performance Analytics',
    region: 'Ulaanbaatar, Mongolia',
    logoUrl: '/images/moriton.png',
    description: 'Specialized equine health and performance facility leveraging operational analytics.',
  },
  {
    id: 'zebra-international',
    name: 'Zebra International',
    sector: 'Multi-Sector Operations & Supply Chain',
    region: 'Ulaanbaatar, Mongolia',
    logoUrl: '/images/zebra.webp',
    description: 'Multi-sector commercial enterprise modernizing operations and supply chain management.',
  },
];
