import { useState } from 'react';
import {
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CloseIcon from '@mui/icons-material/Close';
import { FEATURED_INSIGHT } from '../../data/siteData';
import { Reveal } from '../MotionPrimitives';

export default function InsightsSection({ showHeading = true }) {
  const [open, setOpen] = useState(false);

  return (
    <section id="insights" className="bg-canvas gg-section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <Reveal className="mb-12">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              GLOBALLY UNSCRIPTED
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy sm:text-4xl md:text-[2.75rem]">
              Where Global Leaders Speak Unfiltered.
            </h2>
            <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-body md:text-[1.06rem]">
              In-depth editorial dialogues with CFOs, COOs, and operations
              visionaries.
            </p>
          </Reveal>
        )}

        <Reveal>
          <article className="overflow-hidden rounded-3xl border border-hairline bg-white shadow-card transition-shadow duration-300 hover:shadow-lift">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[340px] lg:col-span-5 lg:min-h-[460px]">
                <img
                  src={FEATURED_INSIGHT.image}
                  alt={FEATURED_INSIGHT.alt}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(rgba(10, 26, 51, 0) 60%, rgba(10, 26, 51, 0.35) 100%)',
                  }}
                />
                <span className="absolute left-5 top-5 rounded-full bg-navy/80 px-3.5 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                  {FEATURED_INSIGHT.badge}
                </span>
              </div>

              <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-12">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-accent">
                  {FEATURED_INSIGHT.eyebrow}{' '}
                  <span className="mx-1.5 text-muted">•</span>{' '}
                  <span className="text-muted">{FEATURED_INSIGHT.date}</span>
                </p>

                <h3 className="mt-4 font-display text-2xl font-extrabold leading-[1.2] tracking-[-0.02em] text-navy md:text-[2rem]">
                  {FEATURED_INSIGHT.title}
                </h3>

                <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                  {FEATURED_INSIGHT.attribution}
                </p>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-body">
                  {FEATURED_INSIGHT.summary}
                </p>

                <div className="mt-8">
                  <Button
                    variant="outlined"
                    onClick={() => setOpen(true)}
                    endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      borderColor: '#E4E7EC',
                      color: '#0A1A33',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      px: '24px',
                      py: '11px',
                      borderRadius: '999px',
                      '&:hover': {
                        borderColor: '#2563EB',
                        color: '#2563EB',
                        backgroundColor: 'rgba(37, 99, 235, 0.04)',
                      },
                    }}
                  >
                    Read More
                  </Button>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '20px',
              p: 1,
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 2,
            fontFamily: 'Manrope, system-ui, sans-serif',
            fontWeight: 800,
            color: '#0A1A33',
            fontSize: '1.35rem',
            lineHeight: 1.25,
            pr: 1.5,
          }}
        >
          <span>{FEATURED_INSIGHT.title}</span>
          <IconButton
            aria-label="Close article preview"
            onClick={() => setOpen(false)}
            size="small"
            sx={{ color: '#667085', mt: 0.25 }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: '4px !important', pb: 3 }}>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
            {FEATURED_INSIGHT.eyebrow}{' '}
            <span className="mx-1.5 text-muted">•</span>{' '}
            <span className="text-muted">{FEATURED_INSIGHT.date}</span>
          </p>
          <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
            {FEATURED_INSIGHT.attribution}
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-body">
            {FEATURED_INSIGHT.summary}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {FEATURED_INSIGHT.footerNote}
          </p>
        </DialogContent>
      </Dialog>
    </section>
  );
}
