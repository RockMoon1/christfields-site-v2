import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { StudyConsole } from '@/components/sections/scholarflow/StudyConsole';
import { WhatIsScholarFlow } from '@/components/sections/scholarflow/WhatIsScholarFlow';
import { studyNotesPath } from '@/lib/content/scholarflow';
import s from '@/components/sections/scholarflow/study.module.css';

const title = 'Bible study notes | ScholarFlow worksheet';
const description = 'Work through a passage in five steps. Compare earlier notes with a fresh reading and download a plain text copy to keep.';
const url = 'https://christfields2717.com' + studyNotesPath;

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images: ['/assets/og-image.png'] },
  twitter: { title, description },
};

export default function StudyNotesPage() {
  return (
    <>
      <Nav alwaysScrolled links={[
        { href: '/scholarflow', label: 'ScholarFlow apps' },
        { href: '#what', label: 'Hermeneutics' },
        { href: '#study', label: 'My notes', cta: true },
      ]} />
      <main id="main">
        <header className={s.hero}>
          <Container className={s.heading}>
            <div>
              <p className={s.kicker}>ScholarFlow worksheet</p>
              <h1>Study <em>notes.</em></h1>
            </div>
            <div className={s.intro}>
              <p>Ask God for wisdom as you open your Bible. Follow the writer’s thought, examine the context and put your understanding into words.</p>
              <a href="#what">How to use biblical hermeneutics <span aria-hidden>↓</span></a>
            </div>
          </Container>
        </header>
        <StudyConsole />
        <WhatIsScholarFlow worksheet />
      </main>
      <Footer />
    </>
  );
}
