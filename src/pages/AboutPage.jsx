import PageHero from '../components/PageHero';
import AboutSection from '../components/sections/AboutSection';
import WhySection from '../components/sections/WhySection';
import CtaBanner from '../components/CtaBanner';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT US — WHO WE ARE"
        title="A Modern Operating Partner for Ambitious Enterprises"
        subtitle="GG Global is not a generic recruitment agency and not a low-cost BPO. We are an international workforce and domain operations partner."
      />
      <AboutSection />
      <WhySection showHeading={false} />
      <CtaBanner />
    </>
  );
}
