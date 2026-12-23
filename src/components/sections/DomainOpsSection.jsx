import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import InventoryIcon from '@mui/icons-material/Inventory';
import { DOMAIN_OPS_ITEMS } from '../../data/siteData';
import { Reveal } from '../MotionPrimitives';

const ICONS = {
  cart: ShoppingCartIcon,
  receipt: ReceiptLongIcon,
  bank: AccountBalanceIcon,
  inventory: InventoryIcon,
};

export default function DomainOpsSection() {
  return (
    <section
      id="operations"
      className="relative overflow-hidden bg-navy gg-section-pad"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(700px 320px at 85% 10%, rgba(37, 99, 235, 0.4), rgba(0, 0, 0, 0) 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
                DOMAIN OPERATIONS
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl md:text-[2.75rem]">
                You need a function managed.
              </h2>
              <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-blue-100/80 md:text-[1.06rem]">
                Specialized teams operating business functions with agreed KPIs,
                SLAs, and transparent executive reporting.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                component={Link}
                to="/domain-operations"
                variant="outlined"
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  color: '#FFFFFF',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  px: '24px',
                  py: '11px',
                  borderRadius: '999px',
                  '&:hover': {
                    borderColor: 'rgba(255, 255, 255, 0.65)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  },
                }}
              >
                Explore Domain Operations
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOMAIN_OPS_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.id} delay={idx * 0.07} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-soft/40">
                  <div className="relative h-40 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ filter: 'saturate(0.9)' }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(rgba(10, 26, 51, 0.1) 0%, rgba(10, 26, 51, 0.72) 100%)',
                      }}
                    />
                    <div className="absolute bottom-3.5 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-navy shadow-card">
                      <Icon sx={{ fontSize: 20 }} />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-blue-100/75">
                      {item.description}
                    </p>
                    <div className="mt-auto pt-6">
                      <div className="border-t border-white/10 pt-4">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-soft">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
