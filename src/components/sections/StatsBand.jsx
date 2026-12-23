import PublicIcon from '@mui/icons-material/Public';
import VerifiedIcon from '@mui/icons-material/Verified';
import ScheduleIcon from '@mui/icons-material/Schedule';
import { CountUp, Reveal } from '../MotionPrimitives';

const STATS = [
  {
    icon: PublicIcon,
    renderValue: () => <CountUp to={18} suffix="+" />,
    label: 'GLOBAL MARKETS',
    sub: 'Cross-border compliance & EOR',
  },
  {
    icon: VerifiedIcon,
    renderValue: () => <CountUp to={99.4} decimals={1} suffix="%" />,
    label: 'SLA ACCURACY',
    sub: 'Contractual delivery benchmark',
  },
  {
    icon: ScheduleIcon,
    renderValue: () => <CountUp to={48} prefix="<" suffix="h" />,
    label: 'P2P INGESTION',
    sub: 'Cycle time from invoice to ledger',
  },
];

export default function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(720px 340px at 18% 0%, rgba(37, 99, 235, 0.35), rgba(0, 0, 0, 0) 65%), radial-gradient(600px 300px at 90% 100%, rgba(37, 99, 235, 0.22), rgba(0, 0, 0, 0) 60%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur-sm transition-colors duration-300 hover:border-accent-soft/40">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/20 text-accent-soft">
                    <Icon sx={{ fontSize: 22 }} />
                  </div>
                  <p className="mt-6 font-display text-4xl font-extrabold tracking-[-0.03em] text-white md:text-[2.75rem]">
                    {stat.renderValue()}
                  </p>
                  <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-sm font-light text-blue-100/70">
                    {stat.sub}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
