import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { AnimatedDivider } from '@/components/motion/AnimatedDivider';
import { ScriptureMarquee } from '@/components/motion/ScriptureMarquee';
import { SectionRail } from '@/components/motion/SectionRail';
import { Hero, CoffeeFeature } from '@/components/sections/Hero';
import { JoinForm } from '@/components/sections/JoinForm';
import { BentoGrid } from '@/components/sections/BentoGrid';
import { DayScroll } from '@/components/sections/DayScroll';
import { JourneyScroll } from '@/components/sections/JourneyScroll';
import { PracticesScroll } from '@/components/sections/PracticesScroll';
import { Values } from '@/components/sections/Values';
import { Vision } from '@/components/sections/Vision';
import { communityMetadata } from '@/lib/community-seo';
import PublishedEvents from '@/components/forms/PublishedEvents';

export const metadata = communityMetadata(
  '/',
  'Christ Fields | Christian community near Centennial & Parker',
  'Ask about Christian small groups near Centennial and Parker, Colorado, or try a free Bible reading and conversation guide with a friend.',
);

/**
 * Christ Fields home page.
 *
 * Sections own their entrance choreography individually (SectionHeader +
 * per-element reveals), so nothing here wraps them in a second whole-section
 * fade — the old SectionLift stacking made every part of the page arrive
 * with the same double rise-and-fade. DashboardInvite now lives on
 * /faithflow and the ScholarFlow preview on /scholarflow (2026-08-09):
 * the homepage stays a short walk, and the BentoGrid tiles are the doors
 * to each field's own page.
 */
export default function HomePage() {
  return (
    <>
      <Nav />
      <SectionRail />
      <main id="main">
        <Hero />
        <CoffeeFeature />
        <BentoGrid />
        <PublishedEvents />
        <Vision />
        <JourneyScroll />
        <PracticesScroll />
        <DayScroll />
        <AnimatedDivider />
        <ScriptureMarquee />
        <AnimatedDivider />
        <Values />
        <AnimatedDivider />
        <div id="join">
          <JoinForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
