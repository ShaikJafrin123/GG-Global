import { motion } from 'framer-motion';
import { EASE_EXPO, LineReveal } from './MotionPrimitives';

export default function PageHero({ eyebrow, title, subtitle, compactBottom = false }) {
  return (
    <section
      className={`relative overflow-hidden border-b border-hairline bg-white pt-32 md:pt-40 ${
        compactBottom ? 'pb-6 md:pb-8' : 'pb-16 md:pb-24'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(16, 24, 40, 0.043) 1px, rgba(0, 0, 0, 0) 1px), linear-gradient(90deg, rgba(16, 24, 40, 0.043) 1px, rgba(0, 0, 0, 0) 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[960px] -translate-x-1/2 opacity-[0.5]"
        style={{
          background:
            'radial-gradient(closest-side, rgba(37, 99, 235, 0.14), rgba(0, 0, 0, 0))',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_EXPO }}
          className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent"
        >
          {eyebrow}
        </motion.p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.028em] text-navy sm:text-5xl md:text-[3.5rem]">
          <LineReveal delay={0.08}>{title}</LineReveal>
        </h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: EASE_EXPO }}
            className="mt-6 max-w-2xl text-base font-light leading-relaxed text-body md:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
