import Link from 'next/link';
import { CommunityPage, communityStyles as s } from '@/components/community/CommunityPage';
import { communityMetadata } from '@/lib/community-seo';

const description = 'In a FaithFlow study season, a small group spends several gatherings in one book of the Bible. The group reads aloud, asks questions and prays together.';
export const metadata = communityMetadata('/faithflow/studies', 'Seasonal small-group Bible studies | FaithFlow', description);

// A proposed outline only. Meeting dates and locations belong to the group.
const gatherings = [
  {
    title: 'Come and see',
    reference: 'John 1:35–51',
    url: 'https://ebible.org/eng-web/JHN01.htm#V35',
    question: 'Who brings whom to Jesus? Listen for the different things people call him. What do they believe about him at this point?',
    together: 'Think of someone who made room for your questions about Jesus. What did they do that helped?',
  },
  {
    title: 'A conversation at the well',
    reference: 'John 4:4–30, 39–42',
    url: 'https://ebible.org/eng-web/JHN04.htm#V4',
    question: 'What does the woman understand by water at first? How does her understanding of Jesus change as they talk?',
    together: 'Read verses 39–42 again. Talk about the difference between hearing someone’s story about Jesus and hearing him for yourself.',
  },
  {
    title: 'The vine and the branches',
    reference: 'John 15:1–17',
    url: 'https://ebible.org/eng-web/JHN15.htm#V1',
    question: 'What can a branch do on its own? Where does Jesus connect remaining in him with the way his disciples love one another?',
    together: 'Is there a practical need in the group that someone would welcome help with this week?',
  },
  {
    title: 'Why John wrote',
    reference: 'John 20:19–31',
    url: 'https://ebible.org/eng-web/JHN20.htm#V19',
    question: 'What does Thomas ask for, and how does Jesus meet him? Compare Thomas’s words with what John says about his purpose in verses 30–31.',
    together: 'Come back to the names people used for Jesus at the first gathering. What would you say about him now? What question do you still have?',
  },
];

export default function GroupStudies() {
  return (
    <CommunityPage path="/faithflow/studies" label="Group studies" eyebrow="FaithFlow · Small groups"
      title="A season in Scripture." description={description}
      action={{ href: '#season', label: 'Preview a study in John' }}>
      <section className={s.section} aria-labelledby="season-title" id="season">
        <div>
          <p className={s.eyebrow}>Season one · Preview</p>
          <h2 className="mt-4" id="season-title">Meeting Jesus in John.</h2>
        </div>
        <div>
          <p>Here’s one way a group could spend four gatherings in John. This outline is a preview. No dates have been announced.</p>
          <p>At the table, a leader invites someone to read. Give everyone a moment to sit with the passage. Take turns pointing to the words that shaped your answer. Anyone can pass.</p>
          <p>Before you leave, ask what you can pray for. Next time, begin by checking in on one another.</p>
        </div>
      </section>
      {gatherings.map((meeting, index) => (
        <section key={meeting.reference} className={s.section} aria-labelledby={`meeting-${index}`}>
          <div>
            <p className={s.eyebrow}>Gathering {index + 1}</p>
            <h2 className="mt-4" id={`meeting-${index}`}>{meeting.title}</h2>
          </div>
          <div>
            <p><a href={meeting.url}>Read {meeting.reference}</a> · World English Bible Classic</p>
            <p>{meeting.question}</p>
            <p>{meeting.together}</p>
          </div>
        </section>
      ))}
      <section className={s.section} aria-labelledby="prepare">
        <h2 id="prepare">Between gatherings.</h2>
        <p>Bring an unanswered question to your next meeting. To prepare on your own, open the <Link href="/scholarflow">ScholarFlow study console</Link> and write down the verses that led you to ask it.</p>
      </section>
    </CommunityPage>
  );
}
