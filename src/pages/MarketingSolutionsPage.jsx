import { Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { Reveal } from '../components/MotionPrimitives';
import { useLetsTalk } from '../components/LetsTalkModal';

export default function MarketingSolutionsPage() {
  const { openLetsTalk } = useLetsTalk();
  return (
    <>
      <PageHero
        eyebrow="MARKETING SOLUTIONS"
        title="Marketing Solutions."
        subtitle="Specialized marketing talent and structured operational support designed to help your business grow efficiently."
      />

      <section className="bg-white gg-section-pad">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-hairline bg-canvas p-8 shadow-card sm:p-12">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                MARKETING SOLUTIONS
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy md:text-[2.25rem]">
                Structured Support for Marketing Operations
              </h2>
              <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-body">
                Connect with GG Global to discuss your marketing workforce and
                operational requirements.
              </p>
              <div className="mt-8">
                <Button
                  type="button"
                  onClick={openLetsTalk}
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
                  Let&apos;s Talk
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
