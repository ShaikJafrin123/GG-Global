import CheckIcon from '@mui/icons-material/Check';
import { ABOUT_CHECKS, ABOUT_COMPARISONS, IMAGES } from '../../data/siteData';
import { Reveal } from '../MotionPrimitives';

export default function AboutSection() {
  return (
    <section id="about" className="bg-white gg-section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="gg-hairline-frame overflow-hidden rounded-3xl border border-hairline shadow-card">
                <img
                  src={IMAGES.aboutMeeting}
                  alt="GG Global operating partners in an executive review"
                  className="h-[380px] w-full object-cover md:h-[480px]"
                />
              </div>
              <div className="mt-4 inline-block rounded-xl border border-hairline bg-white px-5 py-4 shadow-lift sm:absolute sm:bottom-6 sm:left-6 sm:mt-0">
                <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.2em] text-accent">
                  GLOBAL DELIVERY
                </p>
                <p className="mt-1 font-display text-sm font-bold text-navy">
                  Americas · EMEA · Asia-Pacific
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              WHO WE ARE
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-navy md:text-[2.25rem]">
              A Modern Operating Partner for Ambitious Enterprises
            </h2>
            <p className="mt-5 text-base font-semibold leading-relaxed text-navy">
              GG Global is not a generic recruitment agency and not a low-cost
              BPO. We are an international workforce and domain operations
              partner.
            </p>
            <p className="mt-4 text-base font-light leading-relaxed text-body">
              We empower Fortune 500s, high-growth scale-ups, and global
              finance organizations to solve critical capacity bottlenecks.
              Whether you need qualified specialists embedded directly into your
              existing reporting lines, or an end-to-end managed function
              operating with institutional precision, GG Global delivers
              unmatched agility and execution.
            </p>

            <ul className="mt-7 space-y-3">
              {ABOUT_CHECKS.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-accent">
                    <CheckIcon sx={{ fontSize: 15 }} />
                  </span>
                  <span className="text-sm font-semibold text-navy">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_COMPARISONS.map((card, idx) => (
            <Reveal key={card.eyebrow} delay={idx * 0.08} className="h-full">
              <div
                className={`h-full rounded-2xl border p-7 transition-all duration-300 ${
                  card.featured
                    ? 'border-navy bg-navy text-white shadow-lift'
                    : 'border-hairline bg-white text-body shadow-card'
                }`}
              >
                <p
                  className={`font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ${
                    card.featured ? 'text-accent-soft' : 'text-muted'
                  }`}
                >
                  {card.eyebrow}
                </p>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    card.featured ? 'font-medium text-white' : 'text-body'
                  }`}
                >
                  {card.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
