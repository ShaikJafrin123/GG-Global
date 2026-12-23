import { MARQUEE_ITEMS } from '../../data/siteData';

export default function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="overflow-hidden border-y border-hairline bg-white py-5">
      <div className="gg-marquee-track">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-muted"
          >
            <span className="px-7">{item}</span>
            <span
              aria-hidden="true"
              className="h-1 w-1 shrink-0 rounded-full bg-accent/60"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
