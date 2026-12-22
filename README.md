# Shaw & Goswami AI (`sng.ai` / `shawandgoswami.com` / `shawandgoswami.in`)

Minimalist enterprise AI product hub and transformation platform for **Shaw & Goswami AI** (Shaw & Goswami Consulting).

## Positioning & Narrative Architecture

1. **AI Product Company First (`Pillar I — Proprietary AI Products`):**
   - Flagship standalone AI software platforms operating on dedicated product domains (hub-and-spoke routing from `sng.ai`, `shawandgoswami.com`, and `shawandgoswami.in` out to each product's standalone domain):
     - **S&G Cyber Defense (`cyber.sng-ai.com`)** — Cybersecurity, autonomous intrusion/anomaly telemetry, attack-surface hardening, and sovereign digital resistance.
     - **S&G Legal Intelligence (`legal.sng-ai.com`)** — Contract reasoning, clause risk scoring, precedent citation verification, and multi-jurisdiction GRC automation.
     - **S&G Critical Infra & Energy AI (`infra.sng-ai.com`)** — Real-time Oil & Gas leak/anomaly detection, pipeline telemetry, and integrated physical + digital infrastructure resilience.
     - **S&G Nexus Core (`nexus.sng-ai.com`)** — Privacy-first enterprise LLM orchestration (extended context, strict RBAC governance), Enterprise Data Lakehouse, Executive Insight Dashboards, and AI-enabled CRM/ERP agents.
2. **Enterprise Transformation Pillar (`Pillar II — End-to-End Transformation Services`):**
   - Grounded in Shaw & Goswami's 5-stage execution lifecycle (**Discover → Prepare → Build → Embed → Scale**):
     - AI Strategy & Transformation Roadmaps (opportunity assessments, ROI & business case modeling)
     - Data & Digital Engineering (lakehouse architecture, cloud modernization, enterprise integration)
     - Strategy, Management Consulting & Process Re-Engineering (operating model design, supply chain & operational excellence, change management)
     - Governance, Risk & Compliance (Responsible AI frameworks, security protocols, regulatory readiness)
3. **Sector Footprint & Expanded Client Roster:**
   - Core sectors: Energy & Oil/Gas, Healthcare & Life Sciences, FMCG & Retail, FinTech, SpaceTech & Aviation, Hospitality, Equine & High-Value Services, and Physical-Digital Resilience.
   - Includes inline-editable showcase slots for newly onboarded enterprise clients alongside established sector deployments.

## Visual & Interaction Design Direction

- **Signature Sci-Fi Lowercase Entry (`sng.ai ···`):**
  - Restrained 2.5–3s boot/entry sequence with lowercase monospace typography (`sng.ai`), rhythmic ellipsis dots (`···`), subtle dot-matrix field, and smooth spatial aperture transition into the main site (with instant keyboard/click skip and header replay trigger).
- **Main Site Restraint (Palantir / Anduril / Linear / Factory.ai Benchmark):**
  - Strictly minimalist once inside the site—no heavy cyberpunk clutter.
  - Orthogonal `1px` architectural grid lines, geometric sans (`Inter`, tight `-0.03em` display tracking) paired with `JetBrains Mono` telemetry micro-labels, inert-state software interactivity, and dual Obsidian (`#09090b`) / Stark Paper (`#fafafa`) theme discipline.

## Verification

- Zero-external-dependency automated test runner (works in clean Git checkouts via Node 24 native TypeScript stripping):
  ```bash
  node --test tests/*.test.mjs
  ```
