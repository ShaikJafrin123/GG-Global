export const IMAGES = {
  heroBg:
    'https://images.pexels.com/photos/5945799/pexels-photo-5945799.jpeg?auto=compress&cs=tinysrgb&w=1920',
  workforce1:
    'https://images.unsplash.com/photo-1704440325854-5c7f8bcd4e2f?q=80&w=900&auto=format&fit=crop',
  workforce2:
    'https://images.unsplash.com/photo-1758691737124-05c5bffe46f0?q=80&w=900&auto=format&fit=crop',
  workforce3:
    'https://images.unsplash.com/photo-1690378820474-b468b8ee64d3?q=80&w=900&auto=format&fit=crop',
  domain1:
    'https://images.pexels.com/photos/4487359/pexels-photo-4487359.jpeg?auto=compress&cs=tinysrgb&w=900',
  domain2:
    'https://images.pexels.com/photos/7580643/pexels-photo-7580643.jpeg?auto=compress&cs=tinysrgb&w=900',
  domain3:
    'https://images.pexels.com/photos/7693240/pexels-photo-7693240.jpeg?auto=compress&cs=tinysrgb&w=900',
  domain4:
    'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=900&auto=format&fit=crop',
  aboutMeeting:
    'https://images.unsplash.com/photo-1758518729685-f88df7890776?q=80&w=1200&auto=format&fit=crop',
  insightsPortrait:
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&auto=format&fit=crop&q=80',
  ctaBg:
    'https://images.unsplash.com/photo-1640121555020-ca363651f306?q=80&w=1600&auto=format&fit=crop',
  workforceOffice:
    'https://images.unsplash.com/photo-1681949287382-052ea3954a51?q=80&w=1200&auto=format&fit=crop',
  domainDashboard:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
  contactTeam:
    'https://images.unsplash.com/photo-1758873268695-1b55590e507a?q=80&w=1200&auto=format&fit=crop',
};

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Workforce Solutions', to: '/workforce-solutions' },
  { label: 'Domain Operations', to: '/domain-operations' },
  { label: 'Marketing Solutions', to: '/marketing-solutions' },
  { label: 'Financial Solutions', to: '/financial-solutions' },
  { label: 'How We Work', to: '/how-we-work' },
  { label: 'Contact Us', to: '/contact' },
];

export const MARQUEE_ITEMS = [
  'FORTUNE 500 FINANCE COES',
  'SOX-READY AUDIT ARCHITECTURE',
  'CROSS-BORDER PAYROLL & EOR',
  'DAY-3 GENERAL LEDGER CLOSE',
  'PRE-VETTED TOP 2% DOMAIN SPECIALISTS',
  'FOLLOW-THE-SUN 24/7 GOVERNANCE',
  'END-TO-END P2P LIFECYCLE',
];

export const WORKFORCE_ITEMS = [
  {
    id: 'contract-staffing',
    icon: 'person',
    image: IMAGES.workforce1,
    alt: 'Contract specialist working at laptop',
    title: 'Contract Staffing',
    description:
      'Pre-vetted individual contributors and senior specialists, embedded directly into your reporting lines.',
    detailDescription:
      'Pre-vetted individual contributors and senior specialists for 3 to 24+ month engagements.',
    pill: '3–24+ MONTH ENGAGEMENTS',
  },
  {
    id: 'dedicated-teams',
    icon: 'groups',
    image: IMAGES.workforce2,
    alt: 'Dedicated team collaborating around workstation',
    title: 'Dedicated Teams & Pods',
    description:
      'Curated pods assembled for your tech or finance stack, operating in your time zone.',
    detailDescription:
      'Curated pods assembled specifically for your tech or finance stack, operating in your time zone.',
    pill: 'SQUAD ARCHITECTURE',
  },
  {
    id: 'global-deployment',
    icon: 'public',
    image: IMAGES.workforce3,
    alt: 'Global distributed professionals working together',
    title: 'Global Talent Deployment',
    description:
      'Full Employer-of-Record (EOR) and cross-border payroll, with compliance fully absorbed.',
    detailDescription:
      'Full Employer-of-Record (EOR) and cross-border payroll across 18+ international markets.',
    pill: 'EOR · 18+ MARKETS',
  },
];

export const DOMAIN_OPS_ITEMS = [
  {
    id: 'p2p',
    icon: 'cart',
    image: IMAGES.domain1,
    alt: 'Procure-to-Pay operations specialist',
    title: 'Procure-to-Pay (P2P)',
    description:
      'Complete requisition-to-disbursement lifecycle with <48hr invoice processing cycle times.',
    tag: '<48H INGESTION',
  },
  {
    id: 'ap',
    icon: 'receipt',
    image: IMAGES.domain2,
    alt: 'Accounts payable reconciliation specialist',
    title: 'Accounts Payable & Reconciliation',
    description:
      'High-volume multi-entity invoice ingestion, automated matching, and SOX-ready audit trails.',
    tag: 'SOX-READY TRAILS',
  },
  {
    id: 'finance-ops',
    icon: 'bank',
    image: IMAGES.domain3,
    alt: 'Finance operations ledger analysis',
    title: 'Finance Operations',
    description:
      'General ledger reconciliations and Day-3 close support with tiered quality audits.',
    tag: 'DAY-3 CLOSE SUPPORT',
  },
  {
    id: 'procurement-ops',
    icon: 'inventory',
    image: IMAGES.domain4,
    alt: 'Procurement operations warehouse logistics',
    title: 'Procurement Operations',
    description:
      'Supplier risk screening and tail-spend governance, benchmarked and continuously optimized.',
    tag: 'TAIL-SPEND GOVERNANCE',
  },
];

export const ABOUT_CHECKS = [
  'Vetted, specialized talent',
  'Contractual SLAs & accountability',
  'Real-time KPI visibility & domain ownership',
];

export const ABOUT_COMPARISONS = [
  {
    eyebrow: 'TRADITIONAL AGENCY',
    text: 'CV brokering, high placement fees, zero post-hire SLA accountability.',
    featured: false,
  },
  {
    eyebrow: 'CHEAP BPO',
    text: 'High staff turnover, opaque offshore layers, transactional output.',
    featured: false,
  },
  {
    eyebrow: 'GG GLOBAL',
    text: 'Vetted talent, contractual SLAs, real-time KPI visibility & domain ownership.',
    featured: true,
  },
];

export const METHODOLOGY_STEPS = [
  {
    num: '01',
    icon: 'search',
    title: 'Understand',
    subtitle: 'PROCESS & TALENT DISCOVERY',
    description:
      'We audit your target workflows, existing tech stack (ERP/CRM/HRIS), SLA tolerances, and culture to define precise competency profiles or operating standard procedures (SOPs).',
    deliverable: 'Comprehensive Scope & Service Level Matrix',
  },
  {
    num: '02',
    icon: 'hub',
    title: 'Build',
    subtitle: 'CURATION & SQUAD ARCHITECTURE',
    description:
      'Our domain leaders assemble pre-vetted specialists with exact industry pedigree. We design tailored training matrices and security sandboxes for immediate readiness.',
    deliverable: 'Vetted Talent Profiles & Operating Framework',
  },
  {
    num: '03',
    icon: 'rocket',
    title: 'Deploy',
    subtitle: 'SEAMLESS PARALLEL ONBOARDING',
    description:
      'We execute structured transition sprints with shadow processing, tool access provisioning, and live testing to ensure zero disruption to ongoing client workflows.',
    deliverable: 'Go-Live Milestone & Initial SLA Baseline',
  },
  {
    num: '04',
    icon: 'tune',
    title: 'Manage',
    subtitle: 'GOVERNANCE, KPIS & QUALITY QA',
    description:
      'Daily operational management, tiered quality audits, and weekly SLA reporting. You receive transparent operational dashboards with zero management drag.',
    deliverable: 'Real-time KPI Dashboard & Weekly Executive Logs',
  },
  {
    num: '05',
    icon: 'trending',
    title: 'Scale',
    subtitle: 'CONTINUOUS PROCESS OPTIMIZATION',
    description:
      'We benchmark error rates, introduce intelligent automation, and dynamically expand capacity as your transaction volume and corporate footprint compound.',
    deliverable: 'Quarterly Value & Automation Reports',
  },
];

export const WHY_ITEMS = [
  {
    icon: 'premium',
    color: '#2563EB',
    bg: 'rgba(37, 99, 235, 0.1)',
    title: 'Specialized Domain Expertise',
    description:
      'We reject generic staffing generalists. Every talent specialist and domain lead has a rigorous background in corporate finance, enterprise procurement, or mission-critical operations.',
  },
  {
    icon: 'gavel',
    color: '#4F46E5',
    bg: 'rgba(79, 70, 229, 0.1)',
    title: 'SLA Governance',
    description:
      'Domain operations are governed by contractual SLAs, precision cycle times, error containment targets, and continuous audit trails.',
  },
  {
    icon: 'public',
    color: '#059669',
    bg: 'rgba(5, 150, 105, 0.1)',
    title: 'Global Delivery',
    description:
      'Follow-the-sun execution across Americas, EMEA, and Asia-Pacific time zones with robust international infrastructure and data security safeguards.',
  },
  {
    icon: 'visibility',
    color: '#D97706',
    bg: 'rgba(217, 119, 6, 0.12)',
    title: 'Operational Transparency',
    description:
      'No black-box operations. Live dashboards, daily batch tracking, and direct access to squad leads at all times.',
  },
  {
    icon: 'sync',
    color: '#E11D48',
    bg: 'rgba(225, 29, 72, 0.09)',
    title: 'Flexible Engagement',
    description:
      'Choose embedded individual contributors or full functional accountability — engagement models flex from 3 to 24+ months as your needs evolve.',
  },
  {
    icon: 'handshake',
    color: '#2563EB',
    bg: 'rgba(37, 99, 235, 0.1)',
    title: 'Long-Term Partnership',
    description:
      'We co-invest in your long-term operating roadmap, building institutional memory that compounds in value year after year.',
  },
];

export const GOVERNANCE_BULLETS = [
  'Contractual SLAs with precision cycle times and error containment targets',
  'Daily operational management with tiered quality audits',
  'Weekly SLA reporting and real-time KPI dashboards',
  'Direct access to squad leads at all times',
];

export const FEATURED_INSIGHT = {
  badge: 'CFO DIALOGUE · DEEP TECH OPS',
  eyebrow: 'LATEST INTERVIEW',
  date: 'AUGUST 2024',
  title: 'Inside the CFO Mind: Capital Efficiency, Resilient Ops & Global Growth',
  attribution: 'JEFF LEONG — CHIEF FINANCIAL OFFICER, OWL CYBER DEFENSE',
  summary:
    'Owl Cyber Defense CFO Jeff Leong on building hyper-efficient finance operations, orchestrating cross-border talent pipelines, and managing cash flow in deep tech.',
  footerNote:
    'The full dialogue is published as part of the Globally Unscripted editorial series on ggglobal.in.',
  image: IMAGES.insightsPortrait,
  alt: 'Jeff Leong — Chief Financial Officer, Owl Cyber Defense',
};

export const SERVICE_INTEREST_OPTIONS = [
  'Contract Staffing',
  'Dedicated Teams & Pods',
  'Global Talent Deployment (EOR)',
  'Procure-to-Pay (P2P)',
  'Accounts Payable & Reconciliation',
  'Finance Operations',
  'Procurement Operations',
  'General Enquiry',
];
