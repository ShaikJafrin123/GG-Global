import PageHero from '../components/PageHero';
import InsightsSection from '../components/sections/InsightsSection';
import CtaBanner from '../components/CtaBanner';

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="GLOBALLY UNSCRIPTED"
        title="Where Global Leaders Speak Unfiltered."
        subtitle="In-depth editorial dialogues with CFOs, COOs, and operations visionaries."
      />
      <InsightsSection showHeading={false} />
      <CtaBanner />
    </>
  );
}
