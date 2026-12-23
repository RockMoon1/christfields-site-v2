import { Button } from '@/components/Button';
import { Container } from '@/components/Container';

export function SFInvite() {
  return (
    <section id="invite" tabIndex={-1} className="scroll-mt-24 py-20">
      <Container className="flex flex-wrap items-center justify-between gap-8">
        <div>
          <h2 className="font-display text-4xl leading-tight tracking-tight">Questions to take further</h2>
          <p className="mt-4 max-w-[55ch] leading-relaxed text-ivory-dim">
            Look up a word, read a whole book in context or explore a literary genre. Resources open in a new tab so you can return to your notes.
          </p>
        </div>
        <Button href="/scholarflow-resources" target="_blank" rel="noopener noreferrer" fx={false}>Study resources ↗</Button>
      </Container>
    </section>
  );
}
