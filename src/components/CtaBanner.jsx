import { Button } from '@mui/material';
import { IMAGES } from '../data/siteData';
import { Reveal } from './MotionPrimitives';
import { useLetsTalk } from './LetsTalkModal';

export default function CtaBanner() {
  const { openLetsTalk } = useLetsTalk();
  return (
    <section className="bg-canvas gg-section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-16 text-center md:px-16 md:py-24">
            <img
              src={IMAGES.ctaBg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              style={{ opacity: 0.22, filter: 'saturate(0.6)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(rgba(10, 26, 51, 0.88), rgba(10, 26, 51, 0.94))',
              }}
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
                TRANSFORM YOUR OPERATING MODEL
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl md:text-[3rem] md:leading-[1.08]">
                Let&apos;s Build What Comes Next.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-blue-100/85 md:text-[1.06rem]">
                Whether you need specialized talent to augment your team or an
                institutional domain function managed end-to-end, GG Global
                delivers the operational excellence your business deserves.
              </p>
              <div className="mt-9">
                <Button
                  type="button"
                  onClick={openLetsTalk}
                  variant="contained"
                  sx={{
                    backgroundColor: '#2563EB',
                    color: '#FFFFFF',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    px: '34px',
                    py: '14px',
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
