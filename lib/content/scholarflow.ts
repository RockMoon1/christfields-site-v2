/**
 * PRICES: say what a visitor pays TODAY. GraceFlow and LearnFlow are open to
 * everyone while PREMIUM_ENABLED and LEARNFLOW_ENABLED are false in the
 * GraceFlow repo's config.js. When those switches change, change this file in
 * the same sitting.
 *
 * Related tools available outside the Scripture study console.
 * Note on LearnFlow: today it is the deep-study tier that lives inside the
 * GraceFlow app (the "Study" / Omega tab), so its link points into GraceFlow.
 * If it ever gets its own home, just change its `href`.
 */

export interface SFProduct {
  key: string;
  name: string;
  /** One-line hook. */
  tagline: string;
  /** Plain-words description of what it is. */
  description: string;
  /** Who it is for, one line. */
  forWho: string;
  /** A few concrete things you get. */
  features: string[];
  /** Headline price. */
  price: string;
  /** Smaller price note (e.g. a paid tier or yearly option). */
  priceNote?: string;
  /** Short status pill, e.g. "Live now". */
  statusLabel: string;
  /** Where the product lives. A path on this site, or a full link. */
  href: string;
  /** Button label. */
  cta: string;
  /** Optional clarifying note under the description. */
  note?: string;
  /** Cursor-glow colour for the card. */
  glow: string;
  /** A short glyph shown in the card's mark. */
  mark: string;
}

export const SCHOLARFLOW_PRODUCTS: SFProduct[] = [
  {
    key: 'graceflow',
    name: 'GraceFlow',
    tagline: 'Scripture for whatever you are facing.',
    description:
      'A faith companion you install on your phone. It meets you in the moment with a real Bible verse, in its true context, plus a short reflection and a prayer.',
    forWho: 'For anyone who wants the right Scripture, right when they need it.',
    features: [
      'A real verse for the moment',
      'The verse in its true context',
      'A short reflection and a prayer',
      'Installs like an app, works offline',
    ],
    price: 'Free',
    priceNote: 'Everything is open during the beta.',
    statusLabel: 'Open beta',
    href: 'https://graceflows.netlify.app',
    cta: 'Open GraceFlow',
    glow: 'rgba(201, 165, 72, 0.18)',
    mark: '✦',
  },
  {
    key: 'learnflow',
    name: 'LearnFlow',
    tagline: 'Go deep. The original languages, one tap away.',
    description:
      'The deep-study side of GraceFlow. Tap any word for the original Greek or Hebrew, with cross-references, full context, search, a word concordance, and audio.',
    forWho: 'For students and anyone who wants to study the Word at the source.',
    features: [
      'Tap-a-word Greek and Hebrew',
      "Strong's numbers and lexicon",
      'Cross-references and full context',
      'Word concordance, search, and audio',
    ],
    price: 'Free',
    priceNote: 'Everything is open during the beta.',
    statusLabel: 'Open beta',
    href: 'https://graceflows.netlify.app',
    cta: 'Open GraceFlow',
    note: 'LearnFlow lives inside GraceFlow. Open the app and choose Study.',
    glow: 'rgba(45, 106, 79, 0.18)',
    mark: 'Ω',
  },
];
