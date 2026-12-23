import type { ReactNode } from 'react';
import { readingUrl } from '@/lib/scripture';

interface ScriptureLinkProps {
  reference: string;
  children?: ReactNode;
  className?: string;
  showVersion?: boolean;
}

/** Reading links open separately so forms and study notes survive the trip. */
export function ScriptureLink({ reference, children, className, showVersion = false }: ScriptureLinkProps) {
  return (
    <a href={readingUrl(reference)} target="_blank" rel="noopener noreferrer"
      title={`Read ${reference} in the ESV on Bible Gateway`}
      className={className ?? 'text-gold-lt underline underline-offset-4 hover:text-ivory active:text-gold'}>
      {children ?? reference}
      <span className={showVersion ? undefined : 'sr-only'}> in the ESV</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
