import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
import { motion } from 'framer-motion';
import { IMAGES } from '../../data/siteData';
import { EASE_EXPO, LineReveal } from '../MotionPrimitives';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[660px] items-center overflow-hidden bg-navy pt-[75px] md:min-h-[720px]">
      <img
        src={IMAGES.heroBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(10, 26, 51, 0.94) 0%, rgba(10, 26, 51, 0.82) 42%, rgba(10, 26, 51, 0.45) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(rgba(0, 0, 0, 0), rgb(247, 248, 250))',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_EXPO }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-100 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
          GLOBAL TALENT &amp; DOMAIN OPERATIONS
        </motion.div>

        <h1
          className="mt-7 font-display font-extrabold leading-[1.06] tracking-[-0.025em] text-white"
          style={{ fontSize: 'clamp(2.6rem, 5.6vw, 4.25rem)' }}
        >
          <LineReveal delay={0.08}>Global Talent.</LineReveal>
          <LineReveal delay={0.18}>Specialized Operations.</LineReveal>
          <LineReveal delay={0.28} className="text-accent-soft">
            Built to Scale.
          </LineReveal>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.36, ease: EASE_EXPO }}
          className="mt-6 max-w-xl text-base font-light leading-relaxed sm:text-lg"
          style={{ color: 'rgba(239, 246, 255, 0.9)' }}
        >
          Empowering businesses with specialized global talent and intelligent
          operational solutions that drive efficiency, agility and sustainable
          growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.46, ease: EASE_EXPO }}
          className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
        >
          <Button
            component={Link}
            to="/contact"
            variant="contained"
            sx={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              fontSize: '0.95rem',
              fontWeight: 700,
              px: '30px',
              py: '14px',
              borderRadius: '999px',
              '&:hover': {
                backgroundColor: '#1D4ED8',
              },
            }}
          >
            Talk to GG Global
          </Button>
          <Button
            component={Link}
            to="/#workforce"
            variant="outlined"
            sx={{
              borderColor: 'rgba(255, 255, 255, 0.45)',
              color: '#FFFFFF',
              fontSize: '0.95rem',
              fontWeight: 700,
              px: '30px',
              py: '14px',
              borderRadius: '999px',
              '&:hover': {
                borderColor: '#FFFFFF',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
              },
            }}
          >
            Explore Solutions
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
