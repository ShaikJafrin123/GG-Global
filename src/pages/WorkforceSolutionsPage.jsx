import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import GroupsIcon from '@mui/icons-material/Groups';
import PublicIcon from '@mui/icons-material/Public';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { IMAGES, WORKFORCE_ITEMS } from '../data/siteData';
import { Reveal } from '../components/MotionPrimitives';

const ICONS = {
  person: PersonIcon,
  groups: GroupsIcon,
  public: PublicIcon,
};

export default function WorkforceSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="WORKFORCE SOLUTIONS"
        title="You need people."
        subtitle="Qualified professionals working as an extension of your existing team. Flexible, scalable, global."
      />

      <section className="bg-white gg-section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-hairline shadow-card">
                <img
                  src={IMAGES.workforceOffice}
                  alt="Professionals collaborating in a sunlit office"
                  className="h-[420px] w-full object-cover md:h-[540px]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                01 — WORKFORCE
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy md:text-[2.25rem]">
                “You need people” — Workforce Solutions
              </h2>
              <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-body">
                GG Global provides qualified professionals who work as an
                extension of your client organization, under your management and
                toolchains.
              </p>

              <div className="mt-8 space-y-4">
                {WORKFORCE_ITEMS.map((item) => {
                  const Icon = ICONS[item.icon];
                  return (
                    <div
                      key={item.id}
                      className="flex items-start gap-4 rounded-2xl border border-hairline bg-white p-5 shadow-card transition-all duration-300 hover:border-accent/35 hover:shadow-lift"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-accent">
                        <Icon sx={{ fontSize: 21 }} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-navy">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-body">
                          {item.detailDescription}
                        </p>
                        <span className="mt-3 inline-block rounded-full bg-blue-50 px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-accent">
                          {item.pill}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Button
                  component={Link}
                  to="/contact"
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
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
