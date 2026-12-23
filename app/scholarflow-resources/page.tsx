import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { ResourcePage, type Resource } from '@/components/sections/resources/ResourcePage';
import { readingUrl, studyExample } from '@/lib/scripture';

const description = 'Read the surrounding chapter, explore biblical genres or compare the way a word is used in different passages.';
export const metadata: Metadata = {
  title: 'ScholarFlow | Bible study resources',
  description,
  alternates: { canonical: 'https://christfields2717.com/scholarflow-resources' },
  openGraph: {
    images: ['/assets/og-image.png'],
    title: 'ScholarFlow study resources',
    description,
    url: 'https://christfields2717.com/scholarflow-resources',
  },
};

const resources: Resource[] = [
  {
    name: 'New American Standard Bible 1995 (NASB 1995)',
    desc: `For close study, read ${studyExample}. Notice what Judas does before the meal and how each disciple addresses Jesus at the table.`,
    url: readingUrl(studyExample, 'NASB1995'),
  },
  {
    name: 'English Standard Version (ESV)',
    desc: `For easier reading, follow the same account in ${studyExample}. Read the whole scene aloud. Where does the conversation change?`,
    url: readingUrl(studyExample, 'ESV'),
  },
  {
    name: 'How to Read the Bible · BibleProject',
    desc: 'Explore narrative, poetry and other forms of biblical writing. Choose an introduction that fits the passage in front of you.',
    url: 'https://bibleproject.com/videos/collections/how-to-read-the-bible/',
  },
  {
    name: 'Blue Letter Bible',
    desc: 'Look up a Greek or Hebrew word and compare other places where it appears. Check which sense of the word fits the sentence you started with.',
    url: 'https://www.blueletterbible.org/',
  },
];

const footerColumns = [
  {
    heading: 'Christ Fields',
    links: [
      { href: '/', label: 'Main Site' },
      { href: '/#vision', label: 'Vision' },
      { href: '/scholarflow', label: 'ScholarFlow' },
      { href: '/#projects', label: 'Projects' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { href: 'mailto:proverbs@christfields2717.com', label: 'proverbs@christfields2717.com' },
    ],
  },
];

export default function ScholarFlowResourcesPage() {
  return (
    <>
      <Nav alwaysScrolled />
      <ResourcePage
        eyebrow="ScholarFlow · Reference library"
        titleLine1="Tools for studying"
        titleLine2="Scripture."
        description={description}
        groups={[{ id: 'sources', resources }]}
      />
      <Footer columns={footerColumns} />
    </>
  );
}
