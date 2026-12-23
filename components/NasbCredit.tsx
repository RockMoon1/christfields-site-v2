import { nasb1995Credit } from '@/lib/scripture';

// Use once beside verified NASB 1995 quotations. A reading link alone is not a quotation.
export function NasbCredit() {
  return (
    <small className="block max-w-[65ch] text-sm leading-relaxed text-silver">
      {nasb1995Credit.notice}{' '}
      <a className="text-gold-lt underline underline-offset-4 hover:text-ivory active:text-gold"
        href={nasb1995Credit.url}>www.Lockman.org</a>
    </small>
  );
}
