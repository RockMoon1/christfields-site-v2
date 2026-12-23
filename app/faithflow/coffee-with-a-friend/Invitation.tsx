'use client';

import { useId, useRef, useState } from 'react';
import { Button } from '@/components/Button';
import s from './guide.module.css';

export function Invitation({ initial }: { initial: string }) {
  const id = useId();
  const input = useRef<HTMLTextAreaElement>(null);
  const [draft, setDraft] = useState(initial);
  const [copy, setCopy] = useState<'idle' | 'pending' | 'done' | 'manual'>('idle');

  async function copyInvitation() {
    setCopy('pending');
    try {
      await navigator.clipboard.writeText(draft.trim());
      setCopy('done');
    } catch {
      input.current?.focus();
      input.current?.select();
      setCopy('manual');
    }
  }

  return (
    <div className={s.invitation}>
      <label className={s.label} htmlFor={id}>Your invitation</label>
      <textarea
        ref={input}
        id={id}
        rows={6}
        value={draft}
        readOnly={copy === 'pending'}
        aria-describedby={id + '-hint'}
        autoComplete="off"
        onChange={(e) => { setDraft(e.target.value); setCopy('idle'); }}
      />
      <p id={id + '-hint'} className={s.note}>Edit this here, then paste it into your own message. Christ Fields never receives your draft.</p>
      <div className={s.actions}>
        <Button fx={false} onClick={copyInvitation} pending={copy === 'pending'} pendingLabel="Copying…" disabled={!draft.trim()}>
          Copy invitation
        </Button>
        <Button fx={false} variant="ghost" onClick={() => window.print()}>Print guide</Button>
      </div>
      <p className={s.note} role="status">
        {copy === 'done' && 'Copied. Paste it into your message when you’re ready.'}
        {copy === 'manual' && 'Automatic copying is unavailable. Use Copy on the selected text.'}
        {!draft.trim() && 'Write a few words to copy an invitation.'}
      </p>
    </div>
  );
}
