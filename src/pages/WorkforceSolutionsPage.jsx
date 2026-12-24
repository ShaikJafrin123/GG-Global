import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import PersonIcon from '@mui/icons-material/Person';
import GroupsIcon from '@mui/icons-material/Groups';
import PublicIcon from '@mui/icons-material/Public';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import CheckIcon from '@mui/icons-material/Check';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PageHero from '../components/PageHero';
import MethodologySection from '../components/sections/MethodologySection';
import CtaBanner from '../components/CtaBanner';
import { IMAGES, WORKFORCE_ITEMS } from '../data/siteData';
import { EASE_EXPO, Reveal } from '../components/MotionPrimitives';
import { useLetsTalk } from '../components/LetsTalkModal';

const CARD_ICONS = {
  person: PersonIcon,
  groups: GroupsIcon,
  public: PublicIcon,
  p2p: ShoppingCartOutlinedIcon,
  r2r: FactCheckOutlinedIcon,
  o2c: ReceiptLongOutlinedIcon,
  contracts: DescriptionOutlinedIcon,
  systems: SettingsOutlinedIcon,
  'it-support': SupportAgentOutlinedIcon,
};

/**
 * @typedef {'person' | 'groups' | 'public' | 'p2p' | 'r2r' | 'o2c' | 'contracts' | 'systems' | 'it-support'} WorkforceCardIconKey
 *
 * @typedef {Object} WorkforceCardItem
 * @property {string} id
 * @property {WorkforceCardIconKey} icon
 * @property {string} title
 * @property {string} description
 * @property {string} [pill]
 * @property {string[]} [handles]
 */

/** @type {WorkforceCardItem[]} */
const EXTRA_WORKFORCE_ITEMS = [
  {
    id: 'procure-to-pay',
    icon: 'p2p',
    title: 'Procure-to-Pay (P2P)',
    description:
      'End-to-end support for the full buying cycle, from purchase requisition to supplier payment, keeping spend controlled and audit-ready.',
    handles: [
      'Purchase orders and vendor onboarding',
      'Three-way invoice matching and accounts payable queries',
      'Payment runs and ERP processing across SAP, Oracle, NetSuite, Coupa or Ariba',
    ],
  },
  {
    id: 'record-to-review',
    icon: 'r2r',
    title: 'Record-to-Review (R2R)',
    description:
      'Careful review of financial records for accuracy and completeness, so errors are caught before they reach reporting and audit.',
    handles: [
      'Review of journals, accruals and account reconciliations',
      'Balance-sheet and ledger review during month-end close',
      'Exception follow-up and audit-ready documentation',
    ],
  },
  {
    id: 'order-to-cash',
    icon: 'o2c',
    title: 'Order-to-Cash (O2C)',
    description:
      'Support that turns orders into collected revenue, from billing through to cash application.',
    handles: [
      'Order processing and customer invoicing',
      'Credit control, collections and dispute resolution',
      'Cash application and receivables ageing reports',
    ],
  },
  {
    id: 'commercial-contract-reviewer',
    icon: 'contracts',
    title: 'Commercial Contract Reviewer and Coordinator',
    description:
      'Review of commercial terms and coordination that keeps contracts moving, so deals do not stall in review.',
    handles: [
      'First-pass review of commercial terms and redline coordination with legal',
      'Contract lifecycle, renewals and obligation tracking',
      'Stakeholder follow-up and contract repository upkeep',
    ],
  },
  {
    id: 'system-coordinator',
    icon: 'systems',
    title: 'System Coordinator',
    description:
      'Coordination that keeps your business systems running smoothly and your teams unblocked.',
    handles: [
      'User access, setup and permission requests',
      'Vendor liaison, issue tracking and UAT coordination',
      'Process documentation and data-quality checks',
    ],
  },
  {
    id: 'it-support',
    icon: 'it-support',
    title: 'IT Support',
    description:
      'Helpdesk support that resolves day-to-day IT issues quickly and keeps employees productive.',
    handles: [
      'L1/L2 support for hardware, software and accounts',
      'Microsoft 365 and Google Workspace administration',
      'Onboarding, offboarding and asset tracking',
    ],
  },
];

/** @type {WorkforceCardItem[]} */
const ALL_WORKFORCE_CARDS = [
  ...WORKFORCE_ITEMS.map((item) => ({
    id: item.id,
    icon: item.icon,
    title: item.title,
    description: item.detailDescription,
    pill: item.pill,
  })),
  ...EXTRA_WORKFORCE_ITEMS,
];

function CardReveal({ children, delay = 0, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function WorkforceSolutionsPage() {
  const { openLetsTalk } = useLetsTalk();

  return (
    <>
      <PageHero
        eyebrow="WORKFORCE SOLUTIONS"
        title="You need people."
        subtitle="Qualified professionals working as an extension of your existing team. Flexible, scalable, global."
        compactBottom
      />

      <section className="bg-white pt-6 pb-16 md:pt-8 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-hairline shadow-card">
                <img
                  src={IMAGES.workforceOffice}
                  alt="Professionals collaborating in a sunlit office"
                  className="h-[220px] w-full object-cover sm:h-[240px] md:h-[250px]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.025em] text-navy md:text-[2.25rem]">
                Embedded Talent Across Core Functions
              </h2>
              <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-body">
                From individual contributors and dedicated pods to cross-border
                hiring, our specialists plug directly into your reporting lines,
                workflows, and daily tools. Looking for end-to-end functional
                ownership instead? Explore{' '}
                <Link
                  to="/domain-operations"
                  className="font-semibold text-accent underline decoration-accent/35 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:decoration-[#1D4ED8]"
                >
                  Domain Operations
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ALL_WORKFORCE_CARDS.map((item, idx) => {
              const Icon = CARD_ICONS[item.icon];
              return (
                <CardReveal
                  key={item.id}
                  delay={(idx % 3) * 0.05}
                  className="h-full"
                >
                  <article className="flex h-full flex-col rounded-2xl border border-hairline bg-white p-6 shadow-card transition-all duration-300 hover:border-accent/35 hover:shadow-lift motion-safe:hover:-translate-y-1 motion-reduce:transition-none">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-accent">
                      <Icon sx={{ fontSize: 22 }} />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-body">
                      {item.description}
                    </p>

                    {item.handles && (
                      <ul className="mt-5 space-y-2.5 border-t border-hairline pt-5">
                        {item.handles.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-accent">
                              <CheckIcon sx={{ fontSize: 13 }} />
                            </span>
                            <span className="min-w-0">{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {item.pill && (
                      <div className="mt-auto pt-5">
                        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-accent">
                          {item.pill}
                        </span>
                      </div>
                    )}
                  </article>
                </CardReveal>
              );
            })}
          </div>

          <CardReveal delay={0.08}>
            <div className="mt-10 flex justify-center">
              <Button
                type="button"
                onClick={openLetsTalk}
                variant="contained"
                endIcon={<ArrowForwardIcon sx={{ fontSize: 17 }} />}
                sx={{
                  backgroundColor: '#2563EB',
                  color: '#FFFFFF',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  px: '28px',
                  py: '13px',
                  borderRadius: '999px',
                  '&:hover': {
                    backgroundColor: '#1D4ED8',
                  },
                }}
              >
                Start a talent conversation
              </Button>
            </div>
          </CardReveal>
        </div>
      </section>

      <MethodologySection id="how-we-work" />

      <CtaBanner />
    </>
  );
}
