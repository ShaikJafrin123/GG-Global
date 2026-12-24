import { Link } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import GGLogo from './GGLogo';
import { useLetsTalk } from './LetsTalkModal';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Workforce Solutions', to: '/workforce-solutions' },
  { label: 'Domain Operations', to: '/domain-operations' },
  { label: 'Marketing Solutions', to: '/marketing-solutions' },
  { label: 'Investment Solutions', to: '/investment-solutions' },
  { label: 'Contact Us', to: '/contact' },
];

const WORKFORCE_LINKS = [
  { label: 'Contract Staffing', to: '/workforce-solutions' },
  { label: 'Dedicated Teams & Pods', to: '/workforce-solutions' },
  { label: 'Global Talent Deployment (EOR)', to: '/workforce-solutions' },
  { label: 'Procure-to-Pay (P2P)', to: '/workforce-solutions' },
  { label: 'Record-to-Review (R2R)', to: '/workforce-solutions' },
  { label: 'Order-to-Cash (O2C)', to: '/workforce-solutions' },
  {
    label: 'Commercial Contract Reviewer and Coordinator',
    to: '/workforce-solutions',
  },
  { label: 'System Coordinator', to: '/workforce-solutions' },
  { label: 'IT Support', to: '/workforce-solutions' },
];

const DOMAIN_LINKS = [
  { label: 'Procure-to-Pay (P2P)', to: '/domain-operations' },
  { label: 'Accounts Payable & Reconciliation', to: '/domain-operations' },
  { label: 'Finance Operations', to: '/domain-operations' },
  { label: 'Procurement Operations', to: '/domain-operations' },
];

const INVESTMENT_LINKS = [
  { label: 'Investment', to: '/investment-solutions#category-investment' },
  { label: 'Services', to: '/investment-solutions#category-services' },
  { label: 'Insurance', to: '/investment-solutions#category-insurance' },
  {
    label: 'Peer-to-Peer (P2P) Lending',
    to: '/investment-solutions#p2p-lending',
  },
];

export default function Footer() {
  const { openLetsTalk } = useLetsTalk();
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-3">
            <Link to="/" aria-label="GG Global Home" className="inline-block">
              <GGLogo size={40} variant="dark" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-blue-100/70">
              An international workforce and domain operations partner —
              embedded specialist talent and managed business functions governed
              by contractual SLAs and transparent reporting.
            </p>

            <div className="mt-7">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
                Start a Conversation
              </h3>
              <a
                href="mailto:business@ggglobal.in"
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-blue-100/85 transition-colors hover:text-white"
              >
                <MailOutlineIcon sx={{ fontSize: 16 }} />
                <span>business@ggglobal.in</span>
              </a>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={openLetsTalk}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-accent-soft"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowForwardIcon sx={{ fontSize: 16 }} />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
              Navigate
            </h3>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-blue-100/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
              Workforce Solutions
            </h3>
            <ul className="mt-5 space-y-2.5">
              {WORKFORCE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-blue-100/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
              Domain Operations
            </h3>
            <ul className="mt-5 space-y-2.5">
              {DOMAIN_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-blue-100/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
              Investment Solutions
            </h3>
            <ul className="mt-5 space-y-2.5">
              {INVESTMENT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm font-medium text-blue-100/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-200/50">
            © 2026 GG GLOBAL. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-200/50">
            GLOBALLY UNSCRIPTED — WHERE GLOBAL LEADERS SPEAK UNFILTERED
          </p>
        </div>
      </div>
    </footer>
  );
}
