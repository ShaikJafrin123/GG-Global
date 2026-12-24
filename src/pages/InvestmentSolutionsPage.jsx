import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PieChartOutlineIcon from '@mui/icons-material/PieChartOutline';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import SavingsOutlinedIcon from '@mui/icons-material/SavingsOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import CreditScoreOutlinedIcon from '@mui/icons-material/CreditScoreOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import CurrencyPoundIcon from '@mui/icons-material/CurrencyPound';
import FindInPageOutlinedIcon from '@mui/icons-material/FindInPageOutlined';
import GavelOutlinedIcon from '@mui/icons-material/GavelOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';
import DirectionsCarOutlinedIcon from '@mui/icons-material/DirectionsCarOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import CheckIcon from '@mui/icons-material/Check';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { EASE_EXPO } from '../components/MotionPrimitives';

/**
 * @typedef {Object} SolutionCard
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {string} icon
 *
 * @typedef {Object} SolutionCategory
 * @property {string} id
 * @property {string} heading
 * @property {SolutionCard[]} items
 */

/** @type {SolutionCategory[]} */
const SOLUTION_CATEGORIES = [
  {
    id: 'investment',
    heading: 'Investment',
    items: [
      {
        id: 'mutual-funds',
        icon: 'pie',
        title: 'Mutual Funds',
        description:
          'Pooled investments across equity, debt and hybrid schemes, through SIPs or lump sums, matched to your goals and risk profile.',
      },
      {
        id: 'pms',
        icon: 'accounts',
        title: 'Portfolio Management Services (PMS)',
        description:
          'Professionally managed, customised portfolios for investors who want a dedicated manager and a strategy built around their objectives.',
      },
      {
        id: 'gift-city',
        icon: 'public',
        title: 'GIFT City',
        description:
          "Investment options through India's international financial services centre, offering global diversification within a distinct tax and regulatory framework, subject to eligibility.",
      },
      {
        id: 'bonds-ncds',
        icon: 'bank',
        title: 'Bonds & NCDs',
        description:
          'Fixed-income instruments that pay regular interest, for investors seeking predictable income with credit risk assessed before investing.',
      },
      {
        id: 'nps',
        icon: 'savings',
        title: 'NPS (National Pension System)',
        description:
          'A low-cost, market-linked retirement account that helps you build a pension corpus over your working life, with tax benefits as per prevailing rules.',
      },
      {
        id: 'invoice-discounting',
        icon: 'receipt',
        title: 'Invoice Discounting',
        description:
          'Short-term investment against business invoices, where returns come from businesses paying their receivables early; subject to credit risk.',
      },
      {
        id: 'corporate-fds',
        icon: 'wallet',
        title: 'Corporate FDs',
        description:
          "Fixed deposits with companies that can offer higher interest than bank deposits, balanced against the issuing company's credit rating and risk.",
      },
      {
        id: 'las',
        icon: 'credit',
        title: 'Loan Against Securities (LAS)',
        description:
          'Borrow against your shares, mutual funds or bonds to meet short-term needs without selling your investments, subject to lender terms and margin requirements.',
      },
      {
        id: 'p2p-lending',
        icon: 'handshake',
        title: 'Peer-to-Peer (P2P) Lending',
        description:
          'Lend directly to verified borrowers through RBI-registered NBFC-P2P platforms and earn monthly repayments of principal and interest. See the featured section below for how it works and its risks.',
      },
    ],
  },
  {
    id: 'services',
    heading: 'Services',
    items: [
      {
        id: 'qrops',
        icon: 'pound',
        title: 'QROPS',
        description:
          'Guidance on transferring UK pension savings to a Qualifying Recognised Overseas Pension Scheme, including eligibility, documentation and tax considerations.',
      },
      {
        id: 'iepf-claims',
        icon: 'find-page',
        title: 'IEPF Claims',
        description:
          'Help recovering shares and dividends transferred to the Investor Education and Protection Fund, from documentation to claim filing and follow-up.',
      },
      {
        id: 'tax-estate-planning',
        icon: 'gavel',
        title: 'Tax & Estate Planning',
        description:
          'Structuring investments and assets tax-efficiently, and planning succession through wills and nominations, coordinated with qualified tax and legal professionals.',
      },
    ],
  },
  {
    id: 'insurance',
    heading: 'Insurance',
    items: [
      {
        id: 'life-insurance',
        icon: 'shield',
        title: 'Life Insurance',
        description:
          "Term and savings-linked life cover that protects your family's income and long-term goals.",
      },
      {
        id: 'health-insurance',
        icon: 'medical',
        title: 'Health Insurance',
        description:
          'Medical cover for hospitalisation and treatment costs, for individuals and families.',
      },
      {
        id: 'motor-insurance',
        icon: 'car',
        title: 'Motor Insurance',
        description:
          'Cover for cars and two-wheelers against accidents, theft and third-party liability.',
      },
      {
        id: 'marine-transit-insurance',
        icon: 'shipping',
        title: 'Marine / Transit Insurance',
        description:
          'Cover for goods in transit by sea, air, road or rail, against loss or damage during shipment.',
      },
      {
        id: 'wc-policy',
        icon: 'verified-user',
        title: "WC Policy (Workers' Compensation)",
        description:
          'Cover for employers against liability for employee injury or illness arising at work.',
      },
    ],
  },
];

const ICONS = {
  pie: PieChartOutlineIcon,
  accounts: ManageAccountsOutlinedIcon,
  public: PublicOutlinedIcon,
  bank: AccountBalanceOutlinedIcon,
  savings: SavingsOutlinedIcon,
  receipt: ReceiptLongOutlinedIcon,
  wallet: AccountBalanceWalletOutlinedIcon,
  credit: CreditScoreOutlinedIcon,
  handshake: HandshakeOutlinedIcon,
  pound: CurrencyPoundIcon,
  'find-page': FindInPageOutlinedIcon,
  gavel: GavelOutlinedIcon,
  shield: ShieldOutlinedIcon,
  medical: MedicalServicesOutlinedIcon,
  car: DirectionsCarOutlinedIcon,
  shipping: LocalShippingOutlinedIcon,
  'verified-user': VerifiedUserOutlinedIcon,
};

const P2P_BENEFITS = [
  'Potential returns above traditional fixed deposits',
  'Diversification spread across many borrowers',
  'Regular monthly income from repayments',
  'Transparent digital dashboard tracking',
];

const P2P_RISKS = [
  'P2P lending is not a bank deposit, and returns are not guaranteed.',
  'Borrower default can result in partial or total loss of principal.',
  'Funds may remain locked in until underlying loans reach maturity.',
  'Platform and liquidity risks apply; diversification reduces, but does not remove, these risks.',
];

function MotionBlock({ children, delay = 0, className = '' }) {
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

const DEFAULT_TITLE = 'GG Global | Global Talent & Domain Operations';
const DEFAULT_DESCRIPTION =
  'GG Global delivers contract staffing, dedicated teams, and managed domain operations (P2P, AP, Finance Ops). Featuring Globally Unscripted executive interview series.';
const PAGE_DESCRIPTION =
  'Investment, protection and planning solutions matched to your goals, time horizon and risk profile — including Mutual Funds, PMS, GIFT City, Bonds & NCDs, NPS, P2P Lending, Services and Insurance.';

export default function InvestmentSolutionsPage() {
  useEffect(() => {
    const previousTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDescription = metaDesc?.getAttribute('content') ?? DEFAULT_DESCRIPTION;

    document.title = 'Investment Solutions | GG Global';
    if (metaDesc) {
      metaDesc.setAttribute('content', PAGE_DESCRIPTION);
    }

    return () => {
      document.title = previousTitle || DEFAULT_TITLE;
      if (metaDesc) {
        metaDesc.setAttribute('content', previousDescription);
      }
    };
  }, []);

  return (
    <>
      <PageHero
        eyebrow="INVESTMENT SOLUTIONS"
        title="Investment Solutions"
        subtitle="Investment, protection and planning solutions matched to your goals, time horizon and risk profile — explained clearly, without pressure."
        compactBottom
      />

      <section
        aria-label="Our Solutions"
        className="bg-white py-12 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionBlock>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              OUR SOLUTIONS
            </p>
          </MotionBlock>

          <div className="mt-8 space-y-14">
            {SOLUTION_CATEGORIES.map((category) => (
              <div
                key={category.id}
                aria-labelledby={`category-${category.id}`}
              >
                <MotionBlock>
                  <h2
                    id={`category-${category.id}`}
                    className="scroll-mt-[136px] font-display text-2xl font-extrabold tracking-[-0.025em] text-navy md:text-[2rem] xl:scroll-mt-[96px]"
                  >
                    {category.heading}
                  </h2>
                </MotionBlock>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item, idx) => {
                    const Icon = ICONS[item.icon];
                    return (
                      <MotionBlock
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
                        </article>
                      </MotionBlock>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="p2p-lending"
        aria-labelledby="p2p-featured-heading"
        className="scroll-mt-[136px] border-t border-hairline bg-canvas py-14 md:py-20 xl:scroll-mt-[96px]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionBlock>
            <div className="rounded-3xl border border-hairline bg-white p-6 shadow-card sm:p-10 lg:p-12">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-accent">
                  <HandshakeOutlinedIcon sx={{ fontSize: 24 }} />
                </div>
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.22em] text-accent">
                    FEATURED OVERVIEW
                  </p>
                  <h2
                    id="p2p-featured-heading"
                    className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.025em] text-navy md:text-[2.1rem]"
                  >
                    Peer-to-Peer (P2P) Lending
                  </h2>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-lg font-bold text-navy">
                    How It Works
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body sm:text-[15px]">
                    Instead of routing money through a traditional bank,
                    investors lend directly to verified individual and business
                    borrowers using an online platform operated by an
                    RBI-registered NBFC-P2P. Borrowers undergo credit checks
                    before their listings go live, and investor funds are
                    spread across many borrowers. Monthly repayments of
                    principal and interest flow straight into the investor&apos;s
                    bank account, while loans and repayments can be tracked on a
                    digital dashboard.
                  </p>

                  <h3 className="mt-8 font-display text-lg font-bold text-navy">
                    Potential Benefits
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {P2P_BENEFITS.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-accent">
                          <CheckIcon sx={{ fontSize: 13 }} />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">
                  <div className="h-full rounded-2xl border border-amber-200 bg-amber-50/70 p-6">
                    <div className="flex items-center gap-2.5 text-amber-800">
                      <WarningAmberOutlinedIcon sx={{ fontSize: 21 }} />
                      <h3 className="font-display text-lg font-bold text-navy">
                        Risks to Understand
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-3">
                      {P2P_RISKS.map((risk) => (
                        <li
                          key={risk}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600"
                          />
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </MotionBlock>
        </div>
      </section>

      <section
        aria-label="Important Disclaimer"
        className="border-t border-hairline bg-white py-10 md:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3.5 rounded-2xl border border-hairline bg-canvas p-5 sm:p-6">
            <InfoOutlinedIcon
              sx={{ fontSize: 20 }}
              className="mt-0.5 shrink-0 text-muted"
            />
            <p className="text-xs leading-relaxed text-body sm:text-[13px]">
              Investments are subject to market and credit risks. Past
              performance does not guarantee future returns. Please read all
              scheme and product documents carefully before investing. This page
              is for information only and is not investment advice. [CONFIRM: GG
              Global registration / licence details for distribution of mutual
              funds, PMS, insurance and P2P products, to be added here before
              publishing.]
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
