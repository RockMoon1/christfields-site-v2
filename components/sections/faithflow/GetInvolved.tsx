'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '../../Button';
import { Container } from '../../Container';
import { SectionHeader } from '@/components/SectionHeader';
import { cn } from '@/lib/utils';
import { FAITHFLOW_CONTENT, type InterestKey } from '@/lib/content/faithflow';
import { FloatingInput } from '../../motion/FloatingInput';
import { FloatingTextarea } from '../../motion/FloatingTextarea';
import { ScriptureSymbol } from '../../motion/ScriptureSymbol';
import { TailoredSuccess } from './TailoredSuccess';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

const MAX_MESSAGE_CHARS = 1000;
const RATE_LIMIT_MS = 10_000;

const INTEREST_OPTIONS: { value: InterestKey; label: string }[] = [
  { value: 'community', label: "I'm interested in FaithFlow community" },
  { value: 'future-group', label: "I'd like to be considered for Iron and Ember" },
  { value: 'help-start', label: "I'm interested in leading a small group" },
  { value: 'learn-more', label: 'I just want to learn more' },
];

export function GetInvolved() {
  return (
    <section id="get-involved" className="relative z-[2] py-[110px]">
      <Container className="text-center">
        <SectionHeader
          eyebrow="Get involved"
          title={<>Ask about <em className="not-italic text-gold-lt">FaithFlow.</em></>}
          titleClassName="text-display-lg"
          lede="Come with a question about Iron and Ember, a local small group, or serving as a leader. Lisandro, our founder, makes each membership decision personally."
          ledeClassName="text-ivory-dim"
          className="mb-10"
        />
        <InquiryForm />
      </Container>
    </section>
  );
}

/** On the small-groups page, the visitor has already chosen the community inquiry. */
export function InquiryForm({ local = false }: { local?: boolean }) {
  const [message, setMessage] = useState('');
  const [interest, setInterest] = useState<InterestKey | ''>(local ? 'community' : '');
  const [state, setState] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [lastSubmitAt, setLastSubmitAt] = useState(0);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const sending = state === 'sending';
  useEffect(() => {
    if (state === 'success') confirmation.current?.focus();
  }, [state]);

  const charsClass = message.length > MAX_MESSAGE_CHARS * 0.85 ? 'text-gold' : 'text-muted';

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const now = Date.now();
    if (now - lastSubmitAt < RATE_LIMIT_MS) {
      setErrorMsg('Please wait a moment before trying again.');
      setState('error');
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const emailRe = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;

    if (!name || name.length > 100) {
      setErrorMsg('Please enter your name.');
      setState('error');
      return;
    }
    if (!email || !emailRe.test(email) || email.length > 254) {
      setErrorMsg('Please enter a valid email.');
      setState('error');
      return;
    }
    if (!interest) {
      setErrorMsg('Please select what brings you here.');
      setState('error');
      return;
    }

    setState('sending');
    setLastSubmitAt(now);

    try {
      // Send to our own API route, which emails the team and the person via
      // Resend. This does not rely on Netlify Forms intercepting the POST.
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formName: 'faithflow',
          name,
          email,
          interest,
          message: String(formData.get('message') || ''),
          botField: String(formData.get('bot-field') || ''),
        }),
      });
      if (!res.ok) {
        // Surface the server's own message (e.g. the 429 "please wait a
        // moment") instead of a generic error that invites an instant retry.
        // Handled inline, NOT thrown: the catch below must stay generic so a
        // network failure never leaks a raw browser string like
        // "Failed to fetch" into the UI.
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        setErrorMsg(
          typeof body?.error === 'string' && body.error
            ? body.error
            : 'Something went wrong. Please try again.',
        );
        setState('error');
        return;
      }

      setState('success');
    } catch {
      setErrorMsg('Something went wrong. Please try again.');
      setState('error');
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <p role="status" className="sr-only">{sending ? 'Sending your question…' : ''}</p>
      {state === 'success' ? (
        <div className="text-left">
          <h3 ref={confirmation} tabIndex={-1} className="scroll-mt-28 font-display text-4xl text-ivory">
            Thank you for reaching out.
          </h3>
          <p className="mt-4 leading-relaxed text-ivory-dim">
            We received your message. Lisandro will review it and can reach you by email. Membership requires a separate invitation.
          </p>
          {!local && interest && (
            <>
              <ScriptureSymbol className="my-5 block text-center text-3xl text-gold" />
              <TailoredSuccess content={FAITHFLOW_CONTENT[interest]} />
              <Button href="#what" className="mt-8" variant="ghost">← Back to FaithFlow</Button>
            </>
          )}
        </div>
      ) : (
        <form onSubmit={onSubmit} method="post" className="text-left" aria-busy={sending}>
          <p hidden><label>Do not fill this out <input name="bot-field" /></label></p>
          <div className={cn('grid gap-4', !local && 'md:grid-cols-2')}>
            <FloatingInput name="name" label={local ? 'First name' : 'Your name'} type="text" required readOnly={sending} autoComplete="given-name" maxLength={100} className="border-silver/70" />
            <FloatingInput name="email" label="Your email address" type="email" required readOnly={sending} autoComplete="email" maxLength={254} className="border-silver/70" />
          </div>

          {!local && (
            <fieldset className="mt-6" disabled={sending}>
              <legend className="mb-3 text-sm font-medium text-ivory-dim">What brings you here?</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {INTEREST_OPTIONS.map((opt) => (
                  <label key={opt.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="interest"
                      value={opt.value}
                      required
                      checked={interest === opt.value}
                      onChange={() => setInterest(opt.value)}
                      className="peer sr-only"
                    />
                    <span className="flex min-h-11 items-center rounded-sm border border-silver/70 bg-black-3 px-4 py-3 text-sm leading-snug text-ivory-dim hover:border-gold hover:text-ivory active:bg-black-4 peer-checked:border-gold peer-checked:bg-gold/10 peer-checked:text-gold-lt peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          <div className="mt-4">
            <FloatingTextarea
              name="message"
              label="Your question (optional)"
              hint="Your town or a question about meeting times is enough. Leave out private details."
              rows={local ? 3 : 4}
              readOnly={sending}
              className="border-silver/70"
              maxLength={MAX_MESSAGE_CHARS}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <div aria-hidden className={cn('mt-1 text-right text-sm', charsClass)}>
              {message.length} / {MAX_MESSAGE_CHARS}
            </div>
            {message.length > MAX_MESSAGE_CHARS * 0.85 && (
              <span role="status" className="sr-only">{MAX_MESSAGE_CHARS - message.length} characters left</span>
            )}
          </div>

          <div className="mt-4 text-center">
            <Button type="submit" fx={false} pending={sending} pendingLabel="Sending…" className="min-h-12 w-full active:bg-gold-lt">
              Get in touch <span aria-hidden>→</span>
            </Button>
          </div>
          <p role="alert" className="mt-3 text-sm text-danger-lt">
            {state === 'error' ? errorMsg : ''}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ivory-dim">
            Prefer email?{' '}
            <a href="mailto:proverbs@christfields2717.com" className="break-words text-gold-lt underline underline-offset-4 hover:text-ivory active:text-gold">
              proverbs@christfields2717.com
            </a>
          </p>
        </form>
      )}
    </div>
  );
}
