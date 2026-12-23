export default function GGLogo({ size = 38, variant = 'light' }) {
  const isDarkBg = variant === 'dark';
  const rectFill = isDarkBg ? '#0A1A33' : '#0C2340';
  const titleSize = `${(size * 0.4).toFixed(2)}px`;
  const subSize = `${(size * 0.185).toFixed(2)}px`;

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        aria-hidden="true"
        style={{ display: 'block', flexShrink: 0 }}
      >
        <rect width="64" height="64" rx="14" fill={rectFill} />
        <rect
          x="0.75"
          y="0.75"
          width="62.5"
          height="62.5"
          rx="13.5"
          fill="none"
          stroke="rgba(147,197,253,0.45)"
          strokeWidth="1.5"
        />
        <g fill="none" strokeLinecap="round" strokeWidth="3.4">
          <path
            d="M 29 23.5 a 8.5 8.5 0 1 0 0 17 h 0.5 v -7.5 h -7"
            stroke="#FFFFFF"
          />
          <path
            d="M 51 23.5 a 8.5 8.5 0 1 0 0 17 h 0.5 v -7.5 h -7"
            stroke="#93C5FD"
          />
        </g>
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold ${
            isDarkBg ? 'text-white' : 'text-navy'
          }`}
          style={{
            fontSize: titleSize,
            letterSpacing: '0.12em',
            lineHeight: 1.05,
          }}
        >
          GG GLOBAL
        </span>
        <span
          className={`font-mono uppercase ${
            isDarkBg ? 'text-blue-200/70' : 'text-muted'
          }`}
          style={{
            fontSize: subSize,
            letterSpacing: '0.26em',
            marginTop: '3px',
            lineHeight: 1,
          }}
        >
          OPERATING PARTNERS
        </span>
      </span>
    </span>
  );
}
