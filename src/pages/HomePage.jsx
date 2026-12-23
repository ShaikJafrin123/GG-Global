import HeroSection from '../components/sections/HeroSection';
import MarqueeStrip from '../components/sections/MarqueeStrip';
import StatsBand from '../components/sections/StatsBand';
import WorkforceSection from '../components/sections/WorkforceSection';
import DomainOpsSection from '../components/sections/DomainOpsSection';
import AboutSection from '../components/sections/AboutSection';
import MethodologySection from '../components/sections/MethodologySection';
import WhySection from '../components/sections/WhySection';
import InsightsSection from '../components/sections/InsightsSection';
import CtaBanner from '../components/CtaBanner';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <StatsBand />
      <WorkforceSection />
      <DomainOpsSection />
      <AboutSection />
      <MethodologySection />
      <WhySection />
      <InsightsSection />
      <CtaBanner />
    </>
  );
}
