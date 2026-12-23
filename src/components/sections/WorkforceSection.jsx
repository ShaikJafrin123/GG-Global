import { Link } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person';
import GroupsIcon from '@mui/icons-material/Groups';
import PublicIcon from '@mui/icons-material/Public';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { WORKFORCE_ITEMS } from '../../data/siteData';
import { Reveal } from '../MotionPrimitives';

const ICONS = {
  person: PersonIcon,
  groups: GroupsIcon,
  public: PublicIcon,
};

export default function WorkforceSection() {
  return (
    <section id="workforce" className="bg-canvas gg-section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            WORKFORCE SOLUTIONS
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy sm:text-4xl md:text-[2.75rem]">
            You need people.
          </h2>
          <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-body md:text-[1.06rem]">
            Qualified professionals working as an extension of your existing
            team. Flexible, scalable, global.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {WORKFORCE_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.id} delay={idx * 0.08} className="h-full">
                <article className="gg-img-card flex h-full flex-col border border-hairline shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(rgba(10, 26, 51, 0) 55%, rgba(10, 26, 51, 0.55) 100%)',
                      }}
                    />
                    <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-accent shadow-card">
                      <Icon sx={{ fontSize: 22 }} />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-body">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <div className="flex items-center justify-between gap-2 border-t border-hairline pt-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-accent">
                          {item.pill}
                        </span>
                        <Link
                          to="/workforce-solutions"
                          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-accent transition-colors hover:text-blue-800"
                        >
                          <span>Read More</span>
                          <ArrowForwardIcon sx={{ fontSize: 15 }} />
                        </Link>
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
