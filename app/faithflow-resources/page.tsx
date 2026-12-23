import { ImmediateSupport } from '@/components/community/ImmediateSupport';
import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { EmberField } from '@/components/sections/faithflow/EmberField';
import { ResourcePage, type ResourceGroup } from '@/components/sections/resources/ResourcePage';

const description = 'Find Christian recovery groups, support for quitting pornography, tools for managing distractions and resources for studying Scripture.';
export const metadata: Metadata = {
  title: 'FaithFlow | Recovery, accountability and Bible study resources',
  description,
  alternates: { canonical: 'https://christfields2717.com/faithflow-resources' },
  openGraph: {
    images: ['/assets/og-image.png'],
    title: 'FaithFlow Resources by Christ Fields',
    description,
    url: 'https://christfields2717.com/faithflow-resources',
  },
};

const groups: ResourceGroup[] = [
  {
    id: 'support',
    title: 'Recovery and accountability',
    note: 'If you choose an accountability app, read what it records and who can see it. Talk with the person you trust before sharing any activity.',
    resources: [
      {
        name: 'Celebrate Recovery',
        desc: 'Look for a Christ-centered recovery group near you or find an online meeting.',
        url: 'https://www.celebraterecovery.com/',
      },
      {
        name: 'Victory by Covenant Eyes',
        desc: 'For people working to quit pornography. Block explicit content and invite someone you trust to support you.',
        url: 'https://www.covenanteyes.com/victory/',
      },
      {
        name: 'Ever Accountable',
        desc: 'Share reports of your device activity with a chosen accountability partner and talk through what you need help with.',
        url: 'https://everaccountable.com/',
      },
    ],
  },
  {
    id: 'focus',
    title: 'Time and focus',
    resources: [
      {
        name: 'Freedom',
        desc: 'Schedule a break from distracting websites and apps while you read or spend time with someone.',
        url: 'https://freedom.to/',
      },
      {
        name: 'Opal',
        desc: 'Set screen time limits and choose which apps to block during a focus session.',
        url: 'https://www.opal.so/',
      },
      {
        name: 'Reclaim.ai',
        desc: 'Reserve time in your calendar for regular habits, such as reading or meeting a friend.',
        url: 'https://reclaim.ai/',
      },
    ],
  },
  {
    id: 'study',
    title: 'Bible study and community',
    resources: [
      {
        name: 'BibleProject',
        desc: 'Watch a visual overview of a biblical book or follow a theme across Scripture.',
        url: 'https://bibleproject.com/',
      },
      {
        name: 'The Bible Recap',
        desc: 'Follow a yearlong Bible reading plan with a companion podcast or video for each day.',
        url: 'https://www.thebiblerecap.com/',
      },
      {
        name: 'Bible Study Fellowship',
        desc: 'Find a group to study the Bible with or look through a sample lesson.',
        url: 'https://www.bsfinternational.org/bsf/',
      },
      {
        name: 'LifeChange Series',
        desc: 'Explore study guides from The Navigators for reading a book of the Bible alone or in a group.',
        url: 'https://www.navigators.org/resource/life-change-series/',
      },
      {
        name: 'ESV reading plans',
        desc: 'Choose a plan from Crossway for reading the New Testament or another part of Scripture.',
        url: 'https://www.esv.org/resources/reading-plans/',
      },
      {
        name: 'Desiring God',
        desc: 'Read articles or listen to sermons and podcasts about following Christ.',
        url: 'https://www.desiringgod.org/',
      },
    ],
  },
];

const footerColumns = [
  {
    heading: 'Christ Fields',
    links: [
      { href: '/', label: 'Main Site' },
      { href: '/#vision', label: 'Vision' },
      { href: '/#projects', label: 'Projects' },
      { href: '/faithflow', label: 'FaithFlow' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { href: 'mailto:proverbs@christfields2717.com', label: 'proverbs@christfields2717.com' },
    ],
  },
];

export default function FaithFlowResourcesPage() {
  return (
    <>
      {/* Same ambient ember layer as /faithflow, so the resources page
          belongs to the same world instead of feeling like a plain index. */}
      <EmberField />
      <Nav alwaysScrolled />
      <ResourcePage
        eyebrow="FaithFlow · Resources"
        titleLine1="Where to turn"
        titleLine2="for help."
        description={
          <>
            Christ Fields is new. These groups and tools offer support we can’t yet provide ourselves.
            Scripture is our authority. We encourage you to test what you hear against it.{' '}
            <a className="text-gold-lt underline underline-offset-4 hover:text-ivory" href="https://ebible.org/eng-web/1TH05.htm#V19">1 Thessalonians 5:19–22</a>
            {' · '}
            <a className="text-gold-lt underline underline-offset-4 hover:text-ivory" href="https://ebible.org/eng-web/ACT17.htm#V10">Acts 17:10–12</a>
            <div className="mt-5 border-l-2 border-gold pl-4 text-base leading-relaxed text-ivory-dim [&_a]:text-gold-lt [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-ivory">
              <ImmediateSupport />
            </div>
          </>
        }
        groups={groups}
      />
      <Footer columns={footerColumns} />
    </>
  );
}
