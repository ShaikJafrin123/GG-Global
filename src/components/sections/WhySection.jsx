import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import GavelIcon from '@mui/icons-material/Gavel';
import PublicIcon from '@mui/icons-material/Public';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import HandshakeIcon from '@mui/icons-material/Handshake';
import { WHY_ITEMS } from '../../data/siteData';
import { Reveal } from '../MotionPrimitives';

const ICONS = {
  premium: WorkspacePremiumIcon,
  gavel: GavelIcon,
  public: PublicIcon,
  visibility: VisibilityIcon,
  sync: SyncAltIcon,
  handshake: HandshakeIcon,
};

export default function WhySection({ showHeading = true }) {
  return (
    <section id="why" className="bg-white gg-section-pad">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeading && (
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              WHY CHOOSE GG GLOBAL
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-navy sm:text-4xl md:text-[2.75rem]">
              Engineered for Enterprise Governance
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-body md:text-[1.06rem]">
              Why leading international CFOs, COOs, and procurement executives
              partner with GG Global over legacy providers.
            </p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_ITEMS.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.05} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-hairline bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: item.bg, color: item.color }}
                  >
                    <Icon sx={{ fontSize: 23 }} />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.015em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {item.description}
                  </p>
                  <div className="mt-auto pt-6">
                    <div className="h-px w-full bg-hairline transition-colors duration-300 group-hover:bg-accent/40" />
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
