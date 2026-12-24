import { Link } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import GGLogo from './GGLogo';
import { useLetsTalk } from './LetsTalkModal';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Investment Solutions', to: '/investment-solutions' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact Us', to: '/contact' },
];

const WORKFORCE_LINKS = [
  { label: 'Contract Staffing', to: '/workforce-solutions' },
  { label: 'Dedicated Teams & Pods', to: '/workforce-solutions' },
  { label: 'Global Talent Deployment (EOR)', to: '/workforce-solutions' },
];

const DOMAIN_LINKS = [
  { label: 'Procure-to-Pay (P2P)', to: '/domain-operations' },
  { label: 'Accounts Payable & Reconciliation', to: '/domain-operations' },
  { label: 'Finance Operations', to: '/domain-operations' },
  { label: 'Procurement Operations', to: '/domain-operations' },
];

export default function Footer() {
  const { openLetsTalk } = useLetsTalk();
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" aria-label="GG Global Home" className="inline-block">
              <GGLogo size={40} variant="dark" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-blue-100/70">
              An international workforce and domain operations partner —
              embedded specialist talent and managed business functions governed
              by contractual SLAs and transparent reporting.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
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

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
              Workforce Solutions
            </h3>
            <ul className="mt-5 space-y-3">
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

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
              Domain Operations
            </h3>
            <ul className="mt-5 space-y-3">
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

          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-200/55">
              Start a Conversation
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-blue-100/70">
              Tell us whether you need people or a function managed — our
              operating leads will take it from there.
            </p>
            <button
              type="button"
              onClick={openLetsTalk}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-accent-soft"
            >
              <span>Let&apos;s Talk</span>
              <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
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
