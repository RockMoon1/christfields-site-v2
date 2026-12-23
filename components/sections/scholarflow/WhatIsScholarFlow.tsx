import { Container } from '@/components/Container';
import { Button } from '@/components/Button';

export function WhatIsScholarFlow() {
  return (
    <section id="what" tabIndex={-1} className="scroll-mt-24 py-20 md:py-24" aria-labelledby="method-title">
      <Container className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
        <div>
          <p className="text-meta uppercase tracking-[.16em] text-gold-lt">Reading in context</p>
          <h2 id="method-title" className="mt-4 max-w-[17ch] font-display text-[clamp(2.4rem,4.5vw,3.75rem)] leading-[1.08] tracking-[-.025em]">
            What is biblical <em className="text-gold-lt">hermeneutics?</em>
          </h2>
        </div>
        <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-ivory-dim">
          <p>Hermeneutics is the practice of interpreting a text. When you study Scripture, start by asking what the writer was communicating to the people who first received it.</p>
          <p>In <a className="text-gold-lt underline underline-offset-4 hover:text-ivory" target="_blank" rel="noopener noreferrer" href="https://ebible.org/eng-web/ACT17.htm#V10">Acts 17:10–12</a>, the Bereans listened to Paul and examined the Scriptures daily to see whether his message was true. Bring that same care to what you read here. Begin by <a className="text-gold-lt underline underline-offset-4 hover:text-ivory" target="_blank" rel="noopener noreferrer" href="https://ebible.org/eng-web/JAS01.htm#V5">asking God for wisdom</a>.</p>
          <p>Consider the kind of writing in front of you. A proverb offers wisdom, a poem can speak in images, and a letter addresses people facing particular questions. Let that shape the questions you bring.</p>
          <h3 className="pt-3 font-display text-3xl leading-tight text-ivory">Try comparing two passages.</h3>
          <p>
            Read <a className="text-gold-lt underline underline-offset-4 hover:text-ivory" target="_blank" rel="noopener noreferrer" href="https://ebible.org/eng-web/MAT26.htm#V14">Matthew 26:14–25</a>.
            Write down how the disciples address Jesus at the table. What has Matthew already told you about Judas before the meal?
          </p>
          <p>
            Now read <a className="text-gold-lt underline underline-offset-4 hover:text-ivory" target="_blank" rel="noopener noreferrer" href="https://ebible.org/eng-web/JHN01.htm#V43">John 1:43–51</a>.
            What else does Nathanael say when he calls Jesus Rabbi? Which parts of your first reading still hold up? Which need more evidence?
          </p>
          <details className="border-y border-border-sub py-2 text-base">
            <summary className="cursor-pointer py-3 text-gold-lt hover:text-ivory">Compare the words in Greek</summary>
            <p className="pb-4">
              In <a className="underline underline-offset-4 hover:text-ivory" target="_blank" rel="noopener noreferrer" href="https://biblehub.com/interlinear/matthew/26-22.htm">Matthew 26:22</a> the disciples say <span lang="grc">κύριε</span> (Lord).
              Judas uses <span lang="grc">ῥαββί</span> (Rabbi) in <a className="underline underline-offset-4 hover:text-ivory" target="_blank" rel="noopener noreferrer" href="https://biblehub.com/interlinear/matthew/26-25.htm">verse 25</a>.
              Compare <a className="underline underline-offset-4 hover:text-ivory" target="_blank" rel="noopener noreferrer" href="https://biblehub.com/interlinear/john/1-49.htm">John 1:49</a>.
              What can you learn from a title alone, and what do the surrounding words and actions tell you?
            </p>
          </details>
          <Button href="#study" fx={false} variant="ghost">Back to my notes ↑</Button>
        </div>
      </Container>
    </section>
  );
}
