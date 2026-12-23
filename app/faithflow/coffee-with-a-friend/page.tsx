import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/Container';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { communityMetadata, communitySchema, serializeSchema } from '@/lib/community-seo';
import { Invitation } from './Invitation';
import s from './guide.module.css';

const path = '/faithflow/coffee-with-a-friend';
const title = 'Coffee with a friend | Christian conversation guide';
const description = 'A free, printable guide for two friends. Start a conversation, read a Bible passage together, and choose a way to follow up. No account needed.';
const photo = '/assets/journal/covers/coffee-with-a-friend.webp';
const alt = 'Two cups of coffee and a leather Bible on a sunlit table';
const meta = communityMetadata(path, title, description);
export const metadata = {
  ...meta,
  openGraph: { ...meta.openGraph, images: [{ url: photo, width: 1536, height: 1024, alt }] },
  twitter: { ...meta.twitter, images: [photo] },
};

const conversations = [
  {
    topic: 'Getting acquainted',
    invite: 'Hey, I’m glad we got to talk on Sunday. Want to grab coffee this weekend? I’d love to hear more about how you ended up here.',
    question: 'Who made you feel welcome when you were new somewhere? What did they do?',
    reading: 'John 1:35–51',
    href: 'https://ebible.org/eng-web/JHN01.htm#V35',
    notice: 'Andrew brings his brother to Jesus. Philip goes looking for Nathanael. What does Philip do when Nathanael has doubts?',
    next: 'Think of someone you could make room for next Sunday. Decide together how you’ll introduce yourselves.',
  },
  {
    topic: 'Catching up',
    invite: 'It’s been a while and I’ve missed you. Have time for a walk or a cup of coffee this week? I’d love to catch up.',
    question: 'What’s changed in your everyday life since we last had time to talk?',
    reading: 'Luke 24:13–35',
    href: 'https://ebible.org/eng-web/LUK24.htm#V13',
    notice: 'On the road to Emmaus, two disciples tell the risen Jesus what they had hoped for before they recognize him. What do you notice about the way he joins their conversation?',
    next: 'Pick one thing you’d both enjoy doing again, even if it’s just a short walk. Find a day that works before you part.',
  },
  {
    topic: 'A hard week',
    invite: 'I’ve been thinking of you. Want some company this week? I could bring coffee or take a walk with you. We don’t have to talk about anything heavy.',
    question: 'Would it help to talk, have some quiet company, or get a hand with something practical?',
    reading: 'Romans 12:9–18',
    href: 'https://ebible.org/eng-web/ROM12.htm#V9',
    notice: 'Paul writes to Christians in Rome about love, hospitality, and sharing in both joy and sorrow. Which of those would you most like to receive this week?',
    next: 'Offer something you can follow through on, like bringing dinner or checking in on Thursday. Let your friend decide what would help.',
  },
];

const links = [
  { href: '/faithflow', label: 'FaithFlow' },
  { href: '/faithflow/studies', label: 'Group studies' },
  { href: '/journal', label: 'Journal' },
  { href: '/small-groups', label: 'Local small groups', cta: true },
];

export default function CoffeeGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSchema(communitySchema(path, 'Coffee with a friend', description)) }} />
      <Nav links={links} alwaysScrolled />
      <main id="main" className={s.page}>
        <Container>
          <header className={s.header}>
            <div>
              <p className={s.label}>FaithFlow · A guide for two</p>
              <h1>Coffee with <em>a friend.</em></h1>
              <p className={s.intro}>Have someone in mind? Choose a conversation, make the invitation your own, and take one question to the table.</p>
              <p className={s.note}>Free to use and print. No sign-in needed.</p>
            </div>
            <Image src={photo} alt={alt} width={1536} height={1024} sizes="(min-width: 768px) 540px, 100vw" priority />
          </header>

          <fieldset className={s.guide}>
            <legend className={s.label}>What brings you together?</legend>
            <div className={s.topics}>
              {conversations.map((item, i) => (
                <div className={s.choice} key={item.topic}>
                  <label>
                    <input type="radio" name="conversation" defaultChecked={i === 0} aria-controls={`guide-${i}`} />
                    {item.topic}
                  </label>
                  <article id={`guide-${i}`} aria-label={item.topic}>
                    <h2 className={s.printOnly}>{item.topic}</h2>
                    <Invitation initial={item.invite} />
                    <div className={s.reading}>
                      <h2 className={s.label}>At the table</h2>
                      <p className={s.question}>{item.question}</p>
                      <p>Take turns. Leave a little silence before you answer. Either of you can pass.</p>
                      <h3>If you’d like to read together</h3>
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.reading} <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span>
                      </a>
                      <span className={s.edition}>World English Bible Classic</span>
                      <p>{item.notice}</p>
                      <h3>Before you go</h3>
                      <p>Ask, “Would you like me to pray with you?” Give your friend room to say yes or no.</p>
                      <p>{item.next}</p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </fieldset>
          <p className={s.printOnly}>Christ Fields · christfields2717.com{path}</p>
          <aside className={s.more} aria-label="More from FaithFlow">
            <h2>Keep going together.</h2>
            <Link href="/journal/how-to-read-the-bible-with-a-friend">Read the Bible with a friend →</Link>
            <Link href="/journal/how-to-make-friends-after-church">How do you make friends after church? →</Link>
            <Link href="/small-groups">Small groups near Centennial and Parker →</Link>
          </aside>
        </Container>
      </main>
      <Footer />
    </>
  );
}
