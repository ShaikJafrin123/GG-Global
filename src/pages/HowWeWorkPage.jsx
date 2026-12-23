import PageHero from '../components/PageHero';
import MethodologySection from '../components/sections/MethodologySection';
import CtaBanner from '../components/CtaBanner';

export default function HowWeWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="DELIVERY METHODOLOGY"
        title="How We Work"
        subtitle="From initial workflow audit to continuous process optimization, our 5-step framework guarantees zero operational disruption."
      />
      <MethodologySection />
      <CtaBanner />
    </>
  );
}
