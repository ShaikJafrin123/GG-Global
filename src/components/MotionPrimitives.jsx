import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export const EASE_EXPO = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.72, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function LineReveal({ children, delay = 0, className = '' }) {
  return (
    <span className="gg-line-mask">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '125%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.85, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function CountUp({ to, prefix = '', suffix = '', decimals = 0, duration = 1400 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(eased * to);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setValue(to);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, to, duration]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value);
  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
