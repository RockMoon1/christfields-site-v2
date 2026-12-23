import Link from 'next/link';
import { Container } from '../../Container';
import { Reveal } from '../../Reveal';
import { SectionHeader } from '@/components/SectionHeader';

export interface Resource {
  name: string;
  desc: string;
  url: string;
}

export interface ResourceGroup {
  id: string;
  title?: string;
  note?: string;
  resources: Resource[];
}

interface ResourcePageProps {
  eyebrow: string;
  titleLine1: string;
  /** Italic gold line that closes the heading */
  titleLine2: string;
  description: React.ReactNode;
  groups: ResourceGroup[];
}

/**
 * Shared layout used by both /faithflow-resources and /scholarflow-resources.
 * The header uses the family SectionHeader (h1, masked rise, drawing rule)
 * over a soft gold-and-emerald atmosphere so the page belongs to the same
 * world as the rest of the site. Resources render as a numbered editorial
 * index: oversized gold numerals, staggered entrances, and a transform-based
 * hover lift (no layout shift). Resource names, descriptions, and URLs pass
 * through verbatim.
 */
export function ResourcePage({
  eyebrow,
  titleLine1,
  titleLine2,
  description,
  groups,
}: ResourcePageProps) {
  return (
    <main id="main" className="pt-[var(--nav-h)]">
      <section className="relative overflow-hidden border-b border-border-sub py-12 md:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `
              radial-gradient(ellipse at 18% 0%, rgba(201, 165, 72, 0.07) 0%, transparent 55%),
              radial-gradient(ellipse at 85% 100%, rgba(45, 106, 79, 0.12) 0%, transparent 60%)
            `,
          }}
        />
        <Container>
          <Reveal>
            <Link
              href="/#projects"
              className="mb-6 inline-flex min-h-11 items-center text-[13px] font-medium uppercase tracking-[0.16em] text-silver transition-colors hover:text-gold-lt"
            >
              &larr; Back to Projects
            </Link>
          </Reveal>

          <SectionHeader
            align="left"
            as="h1"
            eyebrow={eyebrow}
            title={
              <>
                {titleLine1}
                <br />
                <em className="not-italic text-gold-lt">{titleLine2}</em>
              </>
            }
            titleClassName="text-[clamp(2.6rem,5vw,4rem)] leading-[1.05]"
            lede={description}
            ledeClassName="text-silver"
          />
          {groups.length > 1 && (
            <nav aria-label="Resource topics" className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
              {groups.map(({ id, title }) => (
                <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-gold-lt underline underline-offset-4 hover:text-ivory active:text-gold">
                  {title}
                </a>
              ))}
            </nav>
          )}
        </Container>
      </section>

      <Container className="pb-20">
        {groups.map(({ id, title, note, resources }) => (
          <section key={id} id={id} tabIndex={-1} aria-labelledby={title ? `${id}-title` : undefined} className="scroll-mt-14 pt-14 md:pt-20">
            {title && (
              <h2 id={`${id}-title`} className="mb-5 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-.02em] text-ivory">
                {title}
              </h2>
            )}
            {note && <p className="mb-7 max-w-[60ch] leading-relaxed text-ivory-dim">{note}</p>}
            <ResourceList resources={resources} grouped={!!title} />
          </section>
        ))}
      </Container>
    </main>
  );
}

function ResourceList({ resources, grouped }: { resources: Resource[]; grouped: boolean }) {
  const Heading = grouped ? 'h3' : 'h2';
  return (
    <ul className="border-t border-border-sub">
      {resources.map((r, i) => (
        <Reveal key={r.url} delay={0.06 * Math.min(i, 6)} as="li">
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-5 border-b border-border-sub py-7 hover:bg-gold/[0.04] active:bg-gold/[0.08] md:gap-7"
          >
            <span
              aria-hidden
              className="hidden w-12 shrink-0 self-start pt-1 font-display text-3xl font-light leading-none text-gold sm:block"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0 flex-1 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-x-1.5">
              <Heading className="mb-1.5 font-display text-2xl font-light text-ivory group-hover:text-gold-lt">
                {r.name}
              </Heading>
              <p className="max-w-[65ch] text-base leading-relaxed text-ivory-dim">{r.desc}</p>
            </div>
            <span
              aria-hidden
              className="self-start pt-1 text-xl text-gold opacity-70 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            >
              ↗
            </span>
          </a>
        </Reveal>
      ))}
    </ul>
  );
}
