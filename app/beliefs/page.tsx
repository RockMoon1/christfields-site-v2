import { ScriptureLink } from '@/components/ScriptureLink';
import Link from 'next/link';
import { CommunityPage, communityStyles as s } from '@/components/community/CommunityPage';
import { communityMetadata } from '@/lib/community-seo';
import { DOCTRINE } from '@/lib/leaders/assessment';

const description =
  'We believe Jesus Christ is the living Son of God. He walked among us, died for our sins and rose again. Everyone who trusts in him has eternal life.';
export const metadata = communityMetadata('/beliefs', 'What we believe', description);

/** The one statement that is about leading rather than about the faith. */
const LEADER_PROMISE = 'doc_report_change';

/** A heading for each statement. The statements themselves are not reworded:
 *  they come from the leader readiness form, so the two can never disagree. */
const HEADINGS: Record<string, string> = {
  doc_scripture: 'The Bible',
  doc_trinity: 'One God',
  doc_christ: 'Jesus Christ',
  doc_cross: 'The cross and the empty tomb',
  doc_grace: 'Grace',
  doc_return: 'He is coming back',
  doc_church: 'The Church',
};

export default function BeliefsPage() {
  const beliefs = DOCTRINE.filter((d) => d.id !== LEADER_PROMISE);
  const promise = DOCTRINE.find((d) => d.id === LEADER_PROMISE);
  return (
    <CommunityPage path="/beliefs" label="Beliefs" eyebrow="What we believe" title="Faith in Jesus Christ." description={description} action={{ href: '#living-faith', label: 'What does living faith look like?' }}>
      <section id="living-faith" className={s.section} aria-labelledby="faith">
        <h2 id="faith">A faith that bears fruit.</h2>
        <div>
          <p>
            I can go to church every Sunday, know the words of Scripture and look like a Christian
            to everyone around me. None of that can save me. The question is personal.
            <em className="text-gold-lt"> Am I trusting Jesus himself to save me?</em>
          </p>
          <p>
            In <ScriptureLink reference="John 17:3" />, Jesus speaks of
            eternal life as knowing the only true God and Jesus Christ, whom he sent. We believe
            what God has revealed in Scripture and entrust our lives to the One it tells us about.
          </p>
          <p>
            God saves us by grace through faith. As we remain in Christ, that relationship bears
            fruit. We ask forgiveness when we hurt someone. We love a neighbor when it costs us
            something. Those works grow out of the life Jesus gives us. They could never earn it.
          </p>
          <p>
            <ScriptureLink reference="John 3:16" /> ·{' '}
            <ScriptureLink reference="Ephesians 2:8–10" /> ·{' '}
            <ScriptureLink reference="John 15:1–17" />
          </p>
        </div>
      </section>
      <section className={s.section} aria-labelledby="table">
        <h2 id="table">At the table with Jesus.</h2>
        <div>
          <p>
            Judas was one of the Twelve. By the time he sat down to eat with Jesus, he had already
            agreed to betray him. When Jesus told them one of them would do it, the disciples
            began asking, “It isn’t me, is it, Lord?” Matthew records Judas asking,
            “It isn’t me, is it, Rabbi?”
          </p>
          <p className="!text-sm">
            Quotations from Matthew 26:22, 25 (World English Bible Classic).{' '}
            <ScriptureLink reference="Matthew 26:14–25" showVersion>Read Matthew 26:14–25</ScriptureLink>
          </p>
          <p>
            That difference catches our attention. In <ScriptureLink reference="John 1:49" />,
            Nathanael also calls Jesus Rabbi as he confesses him to be the Son of God.
            And in <ScriptureLink reference="Matthew 7:21–23" />, Jesus warns
            that even people who call him Lord can be strangers to him.
          </p>
          <p>
            What troubles us about Judas is how close he could sit to Jesus while choosing to betray him.
            A profession of faith can be empty. Jesus knows whether we belong to him.
          </p>
          <p>
            Before we look across the table at anyone else, we want to ask ourselves what it means
            to follow Jesus when no one else can see us.
          </p>
        </div>
      </section>
      <section className={s.section} aria-labelledby="who">
        <h2 id="who">What our leaders affirm.</h2>
        <div>
          <p>
            We ask every person who leads in FaithFlow to affirm these words. We do not ask you to sign
            anything before you visit, write to us, or use what we make.
          </p>
          <p>
            Christians have confessed these things together for a very long time. We chose them for that
            reason. If you are still working out what you think, you are welcome to say so.
          </p>
        </div>
      </section>
      {beliefs.map((d) => (
        <section key={d.id} className={s.section} aria-labelledby={d.id}>
          <h2 id={d.id}>{HEADINGS[d.id] ?? 'We believe'}</h2>
          <figure className="m-0">
            <p className="!text-lg !text-ivory">{d.statement}</p>
            <blockquote className="mt-5 border-t border-border-sub pt-5">
              <p>{d.scripture.text}</p>
              <footer className="mt-2 text-sm text-gold-lt">{d.scripture.ref}</footer>
            </blockquote>
          </figure>
        </section>
      ))}
      {promise && (
        <section className={s.section} aria-labelledby={promise.id}>
          <h2 id={promise.id}>And one promise our leaders make.</h2>
          <figure className="m-0">
            <p className="!text-lg !text-ivory">{promise.statement}</p>
            <blockquote className="mt-5 border-t border-border-sub pt-5">
              <p>{promise.scripture.text}</p>
              <footer className="mt-2 text-sm text-gold-lt">{promise.scripture.ref}</footer>
            </blockquote>
          </figure>
        </section>
      )}
      <section className={s.section} aria-labelledby="read">
        <h2 id="read">Want to look for yourself?</h2>
        <div>
          <p>
            Read <ScriptureLink reference="John 20:24–31" /> and look at
            what John says about why he wrote. You can also <Link href="/scholarflow">study a passage
            in ScholarFlow</Link> or <Link href="/faithflow/studies">see how a group studies together</Link>.
          </p>
        </div>
      </section>
    </CommunityPage>
  );
}
