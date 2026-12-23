import CheckIcon from '@mui/icons-material/Check';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import {
  DOMAIN_OPS_ITEMS,
  GOVERNANCE_BULLETS,
  IMAGES,
} from '../data/siteData';
import { Reveal } from '../components/MotionPrimitives';

export default function DomainOperationsPage() {
  return (
    <>
      <PageHero
        eyebrow="DOMAIN OPERATIONS"
        title="You need a function managed."
        subtitle="Specialized teams operating business functions with agreed KPIs, SLAs, and transparent executive reporting."
      />

      <section className="bg-canvas gg-section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DOMAIN_OPS_ITEMS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06} className="h-full">
                <article className="gg-img-card flex h-full flex-col border border-hairline bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-navy shadow-card">
                      {item.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold leading-snug text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-body">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-12">
            <div className="overflow-hidden rounded-3xl border border-hairline bg-white shadow-card">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="flex flex-col justify-center p-8 lg:col-span-6 lg:p-12">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                    GOVERNANCE
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy">
                    SLA Governance &amp; Reporting
                  </h2>
                  <ul className="mt-6 space-y-4">
                    {GOVERNANCE_BULLETS.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <CheckIcon sx={{ fontSize: 15 }} />
                        </span>
                        <span className="text-sm leading-relaxed text-body">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative min-h-[320px] lg:col-span-6">
                  <img
                    src={IMAGES.domainDashboard}
                    alt="Live KPI and SLA analytics dashboard"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-5 right-5 rounded-2xl bg-navy px-5 py-4 text-white shadow-lift">
                    <p className="font-display text-2xl font-extrabold leading-none tracking-[-0.02em]">
                      99.4%
                    </p>
                    <p className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-accent-soft">
                      SLA ACCURACY
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
