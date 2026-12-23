import Image from 'next/image';
import Link from 'next/link';
import { CommunityPage, communityStyles as s } from '@/components/community/CommunityPage';
import { communityMetadata } from '@/lib/community-seo';

const title = 'Christian small groups near Centennial and Parker';
const description = 'Looking for Christian friends near Centennial or Parker, Colorado? Our FaithFlow small groups meet in person to read Scripture and pray for one another.';
export const metadata = communityMetadata('/small-groups', title, description);

export default function SmallGroupsPage() {
  return (
    <CommunityPage path="/small-groups" label="Small groups" eyebrow="FaithFlow · South Denver, Colorado" title="Meet Iron and Ember." description={description}>
      <section className={s.section} aria-labelledby="community">
        <h2 id="community">What does a small group look like?</h2>
        <div>
          <p>You might share a meal, read a passage together, or catch up with a friend who remembers to ask how that difficult conversation went. Group leaders help everyone take part in <Link href="/faithflow/studies">a season of Bible study</Link>.</p>
          <p>FaithFlow supports life in a local church. Read <Link href="/beliefs">what our leaders believe</Link>, learn <Link href="/faithflow">how FaithFlow works</Link>, or explore <Link href="/journal/iron-and-ember-our-community">the story of Iron and Ember</Link>.</p>
          <Image className={s.localImage} src="/assets/journal/covers/iron-and-ember-our-community.webp" width={1600} height={1067} sizes="(min-width: 768px) 660px, 100vw" alt="A campfire in a clearing at dusk" />
        </div>
      </section>
      <section className={s.section} aria-labelledby="area">
        <h2 id="area">Is there a group near me?</h2>
        <div>
          <p>Our outreach focuses on Centennial, Parker, and nearby communities in the south Denver area. If you’re looking within roughly a 35-minute drive of Centennial, you’re welcome to ask. Travel times depend on traffic and the meeting place.</p>
          <p>A first message can be as simple as “I live near Parker. Are there any groups with room for someone who works evenings?” There’s no need to share your street address or your personal story.</p>
        </div>
      </section>
      <section className={s.section} aria-labelledby="questions">
        <h2 id="questions">Before you make plans</h2>
        <dl className={s.faq}>
          <div><dt id="begin" className="scroll-mt-28">Are there openings right now?</dt><dd><Link href="#get-involved">Ask Lisandro about a group</Link>. Tell him your general area and what you’re looking for. He’ll check availability and discuss the next step with you.</dd></div>
          <div><dt>Can I drop in?</dt><dd>Please ask first. Lisandro can discuss current openings and meeting details with you. Sending a question doesn’t reserve a spot.</dd></div>
          <div><dt>Are there age requirements or costs?</dt><dd>Ask us about the group or activity you’re considering so we can confirm the details before you commit.</dd></div>
          <div><dt>Can I participate online?</dt><dd>Iron and Ember meets in person. Wherever you live, you can use <Link href="/faithflow/coffee-with-a-friend">Coffee with a friend</Link> over the phone or <Link href="/scholarflow">study a passage in ScholarFlow</Link>.</dd></div>
          <div><dt>What if I’m mostly looking for friendship?</dt><dd>That’s a good reason to reach out. We also have a short guide to <Link href="/finding-community">finding Christian community when you feel disconnected</Link>.</dd></div>
        </dl>
      </section>
    </CommunityPage>
  );
}
