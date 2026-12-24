import { useState } from 'react';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import PageHero from '../components/PageHero';
import { Reveal } from '../components/MotionPrimitives';
import { SERVICE_INTEREST_OPTIONS } from '../data/siteData';

const EMAIL = 'business@ggglobal.in';

const SERVICE_OPTIONS = [
  ...SERVICE_INTEREST_OPTIONS.slice(0, -1),
  'Marketing Solutions',
  'Investment Solutions',
  'General Enquiry',
];

const SCALE_OPTIONS = [
  '1–3 Specialists',
  '4–10 Dedicated Pod',
  '11–25 Scaled Team',
  '25+ Managed Function',
  'Advisory / Not Sure Yet',
];

const INITIAL_FORM = {
  fullName: '',
  companyName: '',
  workEmail: '',
  phoneCountry: '',
  serviceInterest: SERVICE_OPTIONS[3],
  headcountScale: SCALE_OPTIONS[1],
  brief: '',
};

const LABEL_CLASS =
  'mb-2 block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-body';

const FIELD_CLASS =
  'w-full rounded-[10px] border border-[#EAECF0] bg-[#F2F4F7] px-4 py-3 text-sm text-ink placeholder:text-[#98A2B3] transition-all duration-150 hover:bg-[#EDEFF2] focus:border-navy focus:bg-white focus:outline-none focus:ring-[3px] focus:ring-navy/[0.08]';

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    setSubmitted(false);
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Talk to GG Global."
        subtitle="Connect directly with our workforce architects and domain operations practice leaders to scope your team deployment or process SLA framework."
        compactBottom
      />

      <section id="contact" className="bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-hairline bg-white p-6 shadow-card sm:p-9"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={LABEL_CLASS}>
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Full Name"
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                      className={FIELD_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-company" className={LABEL_CLASS}>
                      Company Name *
                    </label>
                    <input
                      id="contact-company"
                      name="companyName"
                      type="text"
                      required
                      placeholder="Enterprise / Org"
                      value={form.companyName}
                      onChange={handleChange('companyName')}
                      className={FIELD_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={LABEL_CLASS}>
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      name="workEmail"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={form.workEmail}
                      onChange={handleChange('workEmail')}
                      className={FIELD_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={LABEL_CLASS}>
                      Phone / Country
                    </label>
                    <input
                      id="contact-phone"
                      name="phoneCountry"
                      type="tel"
                      placeholder="e.g. +1 (415) ... / USA"
                      value={form.phoneCountry}
                      onChange={handleChange('phoneCountry')}
                      className={FIELD_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className={LABEL_CLASS}>
                      Primary Service Interest
                    </label>
                    <select
                      id="contact-service"
                      name="serviceInterest"
                      value={form.serviceInterest}
                      onChange={handleChange('serviceInterest')}
                      className={FIELD_CLASS}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-scale" className={LABEL_CLASS}>
                      Estimated Headcount / Scale
                    </label>
                    <select
                      id="contact-scale"
                      name="headcountScale"
                      value={form.headcountScale}
                      onChange={handleChange('headcountScale')}
                      className={FIELD_CLASS}
                    >
                      {SCALE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-brief" className={LABEL_CLASS}>
                    Requirement Brief / Objectives
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    rows={4}
                    placeholder="Outline your target ERP stack (SAP, NetSuite), transaction volume, SLA targets, or hiring timeline..."
                    value={form.brief}
                    onChange={handleChange('brief')}
                    className={`${FIELD_CLASS} resize-y`}
                  />
                </div>

                {submitted && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-hairline bg-[#F2F4F7] px-4 py-3 text-sm text-ink"
                  >
                    <CheckCircleOutlineIcon
                      sx={{ fontSize: 19 }}
                      className="mt-0.5 shrink-0 text-navy"
                    />
                    <span>
                      Thank you. Your enquiry has been recorded locally for this
                      preview — in production, it routes directly to{' '}
                      <a
                        href={`mailto:${EMAIL}`}
                        className="font-semibold underline underline-offset-2"
                      >
                        {EMAIL}
                      </a>
                      .
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl bg-navy px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#162C4E] focus:outline-none focus:ring-[3px] focus:ring-navy/20"
                >
                  <span>Submit Enterprise Enquiry</span>
                  <SendOutlinedIcon sx={{ fontSize: 16 }} />
                </button>
              </form>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-4">
              <div className="rounded-3xl border border-hairline bg-white p-7 shadow-card sm:p-8">
                <h2 className="font-display text-xl font-bold text-navy">
                  Direct Corporate Inquiries
                </h2>

                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-5 inline-flex items-center gap-3 text-sm font-semibold text-ink transition-colors hover:text-navy sm:text-[15px]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F4F7] text-[#344054]">
                    <MailOutlineIcon sx={{ fontSize: 20 }} />
                  </span>
                  <span className="break-all">{EMAIL}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
