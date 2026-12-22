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
  isNew?: boolean;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'cyber',
    index: 'prd // 01',
    codename: 'sng · cyber defense',
    category: 'Cybersecurity & Digital Resistance',
    tagline: 'Autonomous threat telemetry and continuous attack-surface defense.',
    description:
      'Built for high-trust enterprises and critical operations. Detects lateral anomalies in real time, hardens digital perimeters, and orchestrates zero-latency incident containment.',
    capabilities: [
      'Autonomous anomaly & intrusion detection',
      'Continuous attack-surface mapping',
      'Sovereign & air-gapped deployment ready',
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
    tagline: 'Precision contract reasoning, clause risk scoring, and compliance automation.',
    description:
      'Purpose-built legal reasoning engine that audits complex multi-party agreements, maps regulatory exposure, and accelerates enterprise legal review without hallucination risk.',
    capabilities: [
      'Multi-jurisdiction contract & redline analysis',
      'Automated GRC & audit trail generation',
      'Citation-grounded precedent & policy lookup',
    ],
    externalDomain: 'legal.sng-ai.com',
    externalUrl: 'https://legal.sng-ai.com',
    status: 'Live Platform',
  },
  {
    id: 'infra',
    index: 'prd // 03',
    codename: 'sng · critical infra',
    category: 'Energy, Oil & Physical-Digital Resilience',
    tagline: 'Real-time leak, telemetry, and infrastructure protection at field scale.',
    description:
      'Unifies sensor telemetry with predictive AI models to safeguard pipelines, energy assets, and maritime/industrial corridors against operational faults and coordinated disruption.',
    capabilities: [
      'Pipeline leak & pressure anomaly detection',
      'Physical + digital resilience command view',
      'Edge-resilient inference for remote sites',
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
    tagline: 'Governed multi-model intelligence wired directly into enterprise ERP & CRM.',
    description:
      'Private enterprise AI backbone offering extended-context LLM routing, strict role-based data governance, and custom operational agents over unified lakehouse data.',
    capabilities: [
      'Privacy-first LLM gateway & governance',
      'AI-enabled CRM, ERP & procurement workflows',
      'Executive decision-intelligence telemetry',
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
      'Aligning leadership around high-conviction AI opportunities, unit economics, and phased transformation architectures.',
    deliverables: ['Enterprise Readiness Audit', 'ROI & Capital Allocation Model', 'Multi-Quarter AI Roadmap'],
  },
  {
    index: '02',
    title: 'Data & Digital Engineering',
    summary:
      'Architecting the modern data lakehouse, cloud infrastructure, and secure pipelines required for production AI.',
    deliverables: ['Lakehouse Modernization', 'Enterprise System Integration', 'Real-Time Telemetry Pipelines'],
  },
  {
    index: '03',
    title: 'Organizational & Process Transformation',
    summary:
      'Re-engineering core workflows, operating models, and teams so AI capabilities translate into measurable operational velocity.',
    deliverables: ['Workflow Re-Engineering', 'Executive & Team Enablement', 'Operating Model Redesign'],
  },
  {
    index: '04',
    title: 'Governance, Risk & Responsible AI',
    summary:
      'Designing institutional guardrails for data sovereignty, model auditability, cybersecurity, and regulatory compliance.',
    deliverables: ['Responsible AI Frameworks', 'Model Security & Red-Teaming', 'Regulatory Readiness'],
  },
];

export const INITIAL_CLIENTS: ClientSlot[] = [
  {
    id: 'c-new-1',
    name: 'New Enterprise Partner 01',
    sector: 'Digital & Physical Resilience',
    region: 'UK / Global',
    isNew: true,
  },
  {
    id: 'c-new-2',
    name: 'New Enterprise Partner 02',
    sector: 'Enterprise Operations',
    region: 'India / Global',
    isNew: true,
  },
  {
    id: 'c-1',
    name: 'Upstream Energy Consortium',
    sector: 'Oil, Gas & Pipeline Telemetry',
    region: 'MENA / India',
  },
  {
    id: 'c-2',
    name: 'Curabuddy & Healthcare Partners',
    sector: 'Healthcare & Life Sciences',
    region: 'India',
  },
  {
    id: 'c-3',
    name: 'National FMCG Distribution Group',
    sector: 'FMCG & Supply Chain AI',
    region: 'Pan-India',
  },
  {
    id: 'c-4',
    name: 'Regulated FinTech & Lending Ops',
    sector: 'Financial Services & Risk',
    region: 'APAC',
  },
  {
    id: 'c-5',
    name: 'Aerospace & Aviation Systems Partner',
    sector: 'Aviation & SpaceTech',
    region: 'Global',
  },
  {
    id: 'c-6',
    name: 'Equine & High-Value Asset Advisory',
    sector: 'Specialized Advisory',
    region: 'International',
  },
];
