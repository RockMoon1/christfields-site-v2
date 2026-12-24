import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from '../Container';
import { Reveal } from '../Reveal';
import { SectionHeader } from '../SectionHeader';
import { GlowCard } from '../motion/GlowCard';

/**
 * A bento grid of the three fields Christ Fields is building, as an honest
 * "status and access" map. Each tile says who the field is for and what its real
 * door is right now: open, invite-only, or in development.
 *
 * This was the LLM Council's verdict (2026-06-03) for the public site: first-time
 * visitors could not tell which field was for them or how to actually get in, and
 * the only genuinely open door (ScholarFlow early access) was buried. So every
 * tile now answers "is this for me, and how do I get in?" in plain words, instead
 * of selling a funnel that does not exist yet.
 *
 * Motion: the header uses the shared SectionHeader entrance; tiles are unveiled
 * with the clip-path grammar (Reveal variant="clip") on a light stagger, and the
 * per-tile cursor glow stays. The "Open" affordance is visible at rest on touch
 * and only becomes hover-revealed on pointer devices.
 *
 * This section owns the #projects anchor (nav and footer link to it).
 */

interface Tile {
  href?: string;
  external?: boolean;
  badge?: string;
  badgeTone?: 'active' | 'dev' | 'flagship';
  title: string;
  body: string;
  /** Who this field is for, in one short line. */
  forWho?: string;
  /** The real door right now, in plain words. */
  access?: string;
  accessTone?: 'open' | 'invite' | 'soon';
  /** Grid span classes (desktop). */
  span: string;
  /** Larger title for the hero tile. */
  big?: boolean;
  glow?: string;
  /** Tinted resting surface so the tile pops off the page background. */
  surface?: string;
  /** Per-field border tint (rest + hover). */
  borderClass?: string;
  /** Decorative picture on the empty side of the wide tile. Desktop only. */
  image?: string;
  /** Label for the always-visible action hint (defaults to "Open"). */
  ctaLabel?: string;
}

const TILES: Tile[] = [
  {
    href: '/faithflow',
    badge: 'By invitation',
    badgeTone: 'active',
    title: 'FaithFlow',
    body: 'Iron and Ember is our in-person community in Colorado. Small groups gather to read Scripture and pray. Between gatherings, members can check the schedule and share prayer requests.',
    access: 'Ask about a group near Centennial or Parker.',
    ctaLabel: 'Explore FaithFlow',
    accessTone: 'invite',
    span: 'md:col-span-4 md:row-span-2',
    big: true,
    image: '/assets/journal/covers/iron-and-ember-our-community.webp',
    glow: 'rgba(45, 106, 79, 0.18)',
    surface: 'linear-gradient(135deg, rgba(45, 106, 79, 0.30) 0%, rgba(13, 20, 16, 0.96) 62%)',
    borderClass: 'border-emerald-lt/30 hover:border-emerald-lt/60',
  },
  {
    badge: 'Live now',
    badgeTone: 'flagship',
    title: 'ScholarFlow',
    body: 'Study Scripture with LearnFlow, make time for prayer with GraceFlow or open a worksheet to record what you notice.',
    access: 'LearnFlow is free. GraceFlow is free to start.',
    ctaLabel: 'Explore the apps',
    accessTone: 'open',
    span: 'md:col-span-2',
    href: '/scholarflow',
    glow: 'rgba(228, 201, 122, 0.16)',
    surface: 'linear-gradient(135deg, rgba(201, 165, 72, 0.24) 0%, rgba(19, 16, 10, 0.96) 62%)',
    borderClass: 'border-gold/35 hover:border-gold/70',
  },
  {
    badge: 'In development',
    badgeTone: 'dev',
    title: 'OSINT & Trace',
    body: 'Open-source intelligence software to help find missing people. Technical skill in service of the lost.',
    access: 'You can send feedback while we build.',
    accessTone: 'soon',
    span: 'md:col-span-2',
    href: '/osint-feedback',
    glow: 'rgba(196, 123, 60, 0.16)',
    surface: 'linear-gradient(135deg, rgba(196, 123, 60, 0.20) 0%, rgba(18, 13, 9, 0.96) 62%)',
    borderClass: 'border-[#c47b3c]/30 hover:border-[#c47b3c]/60',
    ctaLabel: 'Give feedback',
  },
];

const badgeStyles: Record<NonNullable<Tile['badgeTone']>, string> = {
  active: 'border-emerald-lt/40 bg-emerald-lt/15 text-emerald-bright',
  flagship: 'border-gold/40 bg-gold/15 text-gold-lt',
  dev: 'border-border-sub bg-black-4 text-silver',
};

// Honest "door" colour cue: open = green, invite-only = gold, in development = grey.
const accessDot: Record<NonNullable<Tile['accessTone']>, string> = {
  open: 'bg-emerald-lt',
  invite: 'bg-gold',
  soon: 'bg-silver',
};

const accessText: Record<NonNullable<Tile['accessTone']>, string> = {
  open: 'text-emerald-bright',
  invite: 'text-gold-lt',
  soon: 'text-silver',
};

function TileInner({ tile }: { tile: Tile }) {
  return (
    <GlowCard
      glowColor={tile.glow}
      className={`h-full rounded-md border shadow-[0_18px_60px_rgba(0,0,0,0.45)] transition-[border-color,transform] duration-200 motion-safe:group-hover/tile:-translate-y-1 group-focus-visible/tile:border-gold ${
        tile.borderClass ?? 'border-border-sub hover:border-border-gold'
      }`}
      style={{ background: tile.surface ?? 'var(--color-black-2, #101512)' }}
    >
      {tile.image && (
        <Image
          src={tile.image}
          alt=""
          fill
          sizes="(min-width: 768px) 700px, 1px"
          className="hidden object-cover object-[70%_60%] opacity-80 [mask-image:linear-gradient(100deg,transparent_34%,black_78%)] md:block"
        />
      )}
      <div className="relative flex h-full flex-col p-7 md:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-gold-lt to-transparent opacity-0 transition-[transform,opacity] duration-200 group-hover/tile:scale-x-100 group-hover/tile:opacity-100 group-focus-visible/tile:scale-x-100 group-focus-visible/tile:opacity-100 group-focus-visible/tile:duration-0 motion-reduce:transition-none"
        />
        {tile.badge && (
          <span
            className={`mb-4 inline-block w-fit rounded-sm border px-3 py-1 text-sm font-medium uppercase tracking-[0.1em] ${
              badgeStyles[tile.badgeTone ?? 'dev']
            }`}
          >
            {tile.badge}
          </span>
        )}
        <h3
          className={`font-display font-light text-ivory ${
            tile.big ? 'text-3xl md:text-4xl' : 'text-2xl'
          }`}
        >
          {tile.title}
        </h3>
        <p
          className={`mt-3 leading-relaxed text-ivory-dim ${
            tile.big ? 'max-w-md text-base' : 'text-sm'
          }`}
        >
          {tile.body}
        </p>

        {/* Honest status + access: who it's for and the real door right now. */}
        <div className="mt-auto pt-6">
          {tile.forWho && <p className="text-sm leading-relaxed text-silver">{tile.forWho}</p>}
          {tile.access && (
            <p className="mt-2 flex items-start gap-2 text-sm font-medium leading-relaxed">
              <span
                aria-hidden
                className={`mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full ${accessDot[tile.accessTone ?? 'soon']}`}
              />
              <span className={`text-balance ${accessText[tile.accessTone ?? 'soon']}`}>{tile.access}</span>
            </p>
          )}
          {tile.href && (
            // Always visible: these tiles are the doors to each field's page,
            // so the action hint must not hide behind hover.
            <span className="mt-4 inline-block text-sm font-medium uppercase tracking-[0.1em] text-gold transition-[transform,color] duration-200 motion-safe:group-hover/tile:translate-x-0.5 group-focus-visible/tile:text-gold-lt">
              {tile.ctaLabel ?? 'Open'} &rarr;
            </span>
          )}
        </div>
      </div>
    </GlowCard>
  );
}

function TileShell({ tile, children }: { tile: Tile; children: ReactNode }) {
  // The grid span lives on the Reveal wrapper (the grid item). This shell just
  // fills that item's height, as a link when the tile navigates somewhere.
  if (!tile.href) {
    return <div className="h-full">{children}</div>;
  }
  return (
    <Link href={tile.href} prefetch className="group/tile block h-full rounded-md">
      {children}
    </Link>
  );
}

export function BentoGrid() {
  return (
    <section id="projects" className="py-section">
      <Container>
        <SectionHeader
          align="left"
          eyebrow="One company, many fields"
          title={
            <>
              The <em className="not-italic text-gold-lt">whole field.</em>
            </>
          }
          lede="Our community meets in Colorado. Our reading guides and study tools are available wherever you live."
        />
        <Reveal delay={0.4}>
          <p className="mt-3 text-sm text-muted">Started and built by Lisandro Pellow.</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[minmax(190px,1fr)]">
          {TILES.map((tile, i) => (
            <Reveal
              key={tile.title}
              variant="clip"
              delay={Math.min(i * 0.09, 0.36)}
              className={tile.span}
            >
              <TileShell tile={tile}>
                <TileInner tile={tile} />
              </TileShell>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
