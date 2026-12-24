import SearchIcon from '@mui/icons-material/Search';
import HubIcon from '@mui/icons-material/Hub';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import TuneIcon from '@mui/icons-material/Tune';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { METHODOLOGY_STEPS } from '../../data/siteData';
import { Reveal } from '../MotionPrimitives';

const ICONS = {
  search: SearchIcon,
  hub: HubIcon,
  rocket: RocketLaunchIcon,
  tune: TuneIcon,
  trending: TrendingUpIcon,
};

export default function MethodologySection({ id = 'methodology' }) {
  return (
    <section
      id={id}
      className="bg-canvas gg-section-pad scroll-mt-[136px] xl:scroll-mt-[96px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            DELIVERY METHODOLOGY
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy sm:text-4xl md:text-[2.75rem]">
            How We Work
          </h2>
          <p className="mt-4 text-base font-light leading-relaxed text-body md:text-[1.06rem]">
            From initial workflow audit to continuous process optimization, our
            5-step framework guarantees zero operational disruption.
          </p>
        </Reveal>

        <div className="relative mt-14">
          <div className="relative mb-8 hidden lg:grid lg:grid-cols-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[10%] right-[10%] top-[22px] h-px"
              style={{
                background:
                  'linear-gradient(90deg, rgba(37, 99, 235, 0.15), rgba(37, 99, 235, 0.6), rgba(37, 99, 235, 0.15))',
              }}
            />
            {METHODOLOGY_STEPS.map((step) => (
              <div key={step.num} className="relative z-10 flex justify-center">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-accent bg-white font-mono text-xs font-bold text-accent"
                  style={{
                    boxShadow: '0 0 0 6px rgba(37, 99, 235, 0.08)',
                  }}
                >
                  {step.num}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {METHODOLOGY_STEPS.map((step, idx) => {
              const Icon = ICONS[step.icon];
              return (
                <Reveal key={step.num} delay={idx * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-hairline bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                    <div className="flex items-start justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-accent">
                        <Icon sx={{ fontSize: 21 }} />
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-display text-3xl font-extrabold leading-none text-slate-200/80"
                      >
                        {step.num}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.015em] text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-accent">
                      {step.subtitle}
                    </p>
                    <p className="mt-4 text-[13.5px] leading-relaxed text-body">
                      {step.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="rounded-xl border border-hairline/80 bg-canvas p-3.5">
                        <p className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.18em] text-muted">
                          KEY DELIVERABLE
                        </p>
                        <p className="mt-1 text-xs font-semibold leading-snug text-navy">
                          {step.deliverable}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
