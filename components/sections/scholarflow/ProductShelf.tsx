'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/Button';
import { Container } from '@/components/Container';
import { graceFlow, learnFlow, studyNotesPath } from '@/lib/content/scholarflow';
import loved from '@/public/assets/learnflow/loved.png';
import wind from '@/public/assets/learnflow/wind.png';
import light from '@/public/assets/learnflow/light.png';
import s from './shelf.module.css';

function Arrow({ external = false }: { external?: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={external ? 'M5 19 19 5M6 5h13v13' : 'M3 12h18m-7-7 7 7-7 7'} />
    </svg>
  );
}

type Study = (typeof learnFlow.studies)[number];
const previews = { Loved: loved, Wind: wind, Light: light };

function StudyLink({ study }: { study: Study }) {
  const [status, setStatus] = useState<'ready' | 'copying' | 'copied' | 'manual'>('ready');

  useEffect(() => {
    if (status !== 'copied') return;
    const timer = window.setTimeout(() => setStatus('ready'), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyLink() {
    setStatus('copying');
    try {
      await navigator.clipboard.writeText(study.href);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  }

  return (
    <>
      <div className={s.actions}>
        <a className={s.openStudy} href={study.href} target="_blank" rel="noopener noreferrer">
          Study John 3:{study.verse}<Arrow external /><span className="sr-only"> in LearnFlow in a new tab</span>
        </a>
        <button type="button" className={s.copyLink} onClick={copyLink} disabled={status === 'copying'}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
            <rect x="8" y="8" width="12" height="13" rx="2" />
            <path d="M5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v1" />
          </svg>
          {status === 'copying' ? 'Copying…' : status === 'copied' ? 'Copied' : 'Copy link'}
        </button>
      </div>
      <div role="status" className={s.feedback}>
        {status === 'copied' && <span className="sr-only">John 3:{study.verse} study link copied.</span>}
        {status === 'manual' && (
          <label>Copy this study link manually
            <input readOnly value={study.href} onFocus={event => event.currentTarget.select()} />
          </label>
        )}
      </div>
    </>
  );
}

function StudyDesk({ study }: { study: Study }) {
  const screenshot = `/assets/learnflow/${study.word.toLowerCase()}.png`;
  return (
    <figure className={s.preview}>
      <svg className={s.pages} aria-hidden="true" viewBox="0 0 400 560" fill="none">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M-40 ${120 + i * 18} Q80 ${110 + i * 18} 200 ${315 + i * 12} Q325 ${110 + i * 18} 440 ${120 + i * 18}`} />
        ))}
      </svg>
      <a href={screenshot} target="_blank" rel="noopener noreferrer"
        aria-label={`View the John 3:${study.verse} preview full size in a new tab`}>
        <Image key={screenshot} src={previews[study.word]} alt={`LearnFlow showing the Greek behind “${study.word.toLowerCase()}” in John 3:${study.verse}`}
          sizes="(max-width: 46.25em) 12.875rem, 13.875rem" priority />
      </a>
      <figcaption>John 3:{study.verse} in LearnFlow</figcaption>
    </figure>
  );
}

export function ProductShelf() {
  const [study, setStudy] = useState<Study>(learnFlow.studies[0]);
  const qr = `/assets/learnflow/${study.word.toLowerCase()}-qr.png`;
  return (
    <section id="products" aria-label="ScholarFlow apps and tools" className={s.shelf}>
      <Container className={s.layout}>
        <article id="learnflow" className={s.feature} aria-labelledby="learn-title">
          <div className={s.copy}>
            <h2 id="learn-title">{learnFlow.name}</h2>
            <p className={s.lead}>Your Bible study desk</p>
            <p>{learnFlow.description}</p>
            <div className={s.launch}>
              <Button href={learnFlow.href} target="_blank" rel="noopener noreferrer" fx={false}>
                {learnFlow.cta}<Arrow external /><span className="sr-only"> in a new tab</span>
              </Button>
              <span className={s.access}>Free to use</span>
            </div>
            <div className={s.example}>
              <div>
                <fieldset className={s.words}>
                  <legend>Choose a word in John 3</legend>
                  {learnFlow.studies.map((item) => (
                    <label key={item.word}>
                      <input type="radio" name="john-three" value={item.word} className="sr-only"
                        checked={study === item} onChange={() => setStudy(item)} />
                      <span>{item.word}</span>
                    </label>
                  ))}
                </fieldset>
                <div aria-live="polite" aria-atomic="true">
                  <p className={s.greek}>
                    Greek
                    <span lang="grc">{study.greek}</span>
                    <span lang="grc-Latn">{study.transliteration}</span>
                  </p>
                  <p className={s.question}>{study.question}</p>
                </div>
                <StudyLink key={study.href} study={study} />
              </div>
              <figure className={s.scan}>
                <Image key={qr} src={qr} width={246} height={246} unoptimized
                  alt={`QR code for the same John 3:${study.verse} study`} />
                <figcaption>Scan to study on your phone</figcaption>
              </figure>
            </div>
          </div>
          <StudyDesk study={study} />
        </article>
        <div className={s.more}>
          <article id="graceflow" aria-labelledby="grace-title">
            <h2 id="grace-title">{graceFlow.name}</h2>
            <p>{graceFlow.description} GraceFlow is free to start. GraceFlow+ is optional.</p>
            <a href={graceFlow.href} target="_blank" rel="noopener noreferrer">
              {graceFlow.cta}<Arrow external /><span className="sr-only"> in a new tab</span>
            </a>
          </article>
          {/* Preserve the anchors used by the former inline console. */}
          <article id="study" aria-labelledby="preview">
            <h2 id="preview">Study notes</h2>
            <p>A worksheet here on Christ Fields. Paste your passage, work through five questions and download your notes.</p>
            <a href={studyNotesPath}>Open the worksheet <Arrow /></a>
          </article>
        </div>
      </Container>
      <Container>
        <details className={s.install}>
          <summary>How do I add LearnFlow to my Android home screen?</summary>
          <p>Open <a href={learnFlow.href} target="_blank" rel="noopener noreferrer">LearnFlow</a> in Chrome on your phone.
            From the menu, choose <strong>Install and create shortcut</strong>, then <strong>Install</strong>.
            <a href="https://support.google.com/chrome/answer/9658361?hl=en&amp;co=GENIE.Platform%3DAndroid" target="_blank" rel="noopener noreferrer"> Chrome installation help</a></p>
        </details>
      </Container>
    </section>
  );
}
