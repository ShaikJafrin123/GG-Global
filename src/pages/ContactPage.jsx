import MailOutlineIcon from '@mui/icons-material/MailOutline';
import { Reveal } from '../components/MotionPrimitives';

export default function ContactPage() {
  return (
    <section
      id="contact"
      className="relative flex min-h-[70vh] items-center overflow-hidden bg-navy pt-[120px] pb-24 xl:pt-[110px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(760px 380px at 50% 0%, rgba(37, 99, 235, 0.32), rgba(0, 0, 0, 0) 68%), radial-gradient(560px 300px at 85% 100%, rgba(37, 99, 235, 0.18), rgba(0, 0, 0, 0) 62%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] px-6 py-16 text-center backdrop-blur-sm sm:px-12 sm:py-20">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20 text-accent-soft">
              <MailOutlineIcon sx={{ fontSize: 28 }} />
            </div>

            <h1 className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-soft">
              CONTACT US
            </h1>

            <a
              href="mailto:business@ggglobal.in"
              className="mt-5 inline-block break-all font-display text-2xl font-extrabold tracking-[-0.025em] text-white transition-colors duration-200 hover:text-accent-soft sm:text-4xl md:text-[2.75rem]"
            >
              business@ggglobal.in
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
