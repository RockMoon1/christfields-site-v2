import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { AnimatedDivider } from '@/components/motion/AnimatedDivider';
import { ScriptureMarquee } from '@/components/motion/ScriptureMarquee';
import { SFHero } from '@/components/sections/scholarflow/SFHero';
import { WhatIsScholarFlow } from '@/components/sections/scholarflow/WhatIsScholarFlow';
import { studyNotesPath } from '@/lib/content/scholarflow';
import { ProductShelf } from '@/components/sections/scholarflow/ProductShelf';
import { SFInvite } from '@/components/sections/scholarflow/SFInvite';

const description =
  'Find LearnFlow for Bible study and GraceFlow for daily prayer. Explore biblical hermeneutics and download your own five-part study notes.';

export const metadata: Metadata = {
  title: 'ScholarFlow | Bible study and prayer apps',
  description,
  alternates: { canonical: 'https://christfields2717.com/scholarflow' },
  openGraph: {
    images: ['/assets/og-image.png'],
    title: 'ScholarFlow by Christ Fields',
    description,
    url: 'https://christfields2717.com/scholarflow',
  },
  twitter: { title: 'ScholarFlow by Christ Fields', description },
};

const navLinks = [
  { href: studyNotesPath, label: 'Study notes' },
  { href: '#what', label: 'Hermeneutics' },
  { href: '#invite', label: 'Resources' },
  { href: '#learnflow', label: 'Find LearnFlow', cta: true },
];

const footerColumns = [
  {
    heading: 'ScholarFlow',
    links: [
      { href: '#what', label: 'Hermeneutics' },
      { href: '#learnflow', label: 'LearnFlow' },
      { href: '#graceflow', label: 'GraceFlow' },
      { href: studyNotesPath, label: 'Study notes' },
      { href: '/scholarflow-resources', label: 'Trusted Resources' },
    ],
  },
  {
    heading: 'Christ Fields',
    links: [
      { href: '/', label: 'Main Site' },
      { href: '/faithflow', label: 'FaithFlow' },
      { href: '/#vision', label: 'Vision' },
      { href: '/#projects', label: 'Fields' },
      { href: 'mailto:proverbs@christfields2717.com', label: 'proverbs@christfields2717.com' },
    ],
  },
];

/* ScholarFlow's scripture band speaks wisdom and skill: seeking understanding,
   handling the Word rightly, and using good tools well — Scripture itself
   commends the sharpened ax (Ecclesiastes 10:10, WEB: "skill brings success"). */
const marqueeOne = [
  'Wisdom is supreme. Get wisdom',
  'Proverbs 4:7',
  'If any of you lacks wisdom, ask',
  'James 1:5',
  'Properly handling the Word of Truth',
  '2 Timothy 2:15',
  'Skill brings success',
  'Ecclesiastes 10:10',
];

const marqueeTwo = [
  'In a multitude of counselors',
  'Proverbs 15:22',
  'The wise hear, and increase in learning',
  'Proverbs 1:5',
  'Better to get wisdom than gold',
  'Proverbs 16:16',
  'Instruct the wise, and they will be wiser',
  'Proverbs 9:9',
];

export default function ScholarFlowPage() {
  return (
    <>
      <Nav links={navLinks} alwaysScrolled />
      <main id="main" className="relative [overflow-wrap:anywhere]">
        <SFHero />
        <ProductShelf />
        <ScriptureMarquee lineOne={marqueeOne} lineTwo={marqueeTwo} />
        <WhatIsScholarFlow />
        <AnimatedDivider />
        <SFInvite />
      </main>
      <Footer columns={footerColumns} />
    </>
  );
}
