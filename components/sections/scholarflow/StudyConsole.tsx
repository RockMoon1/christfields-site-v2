'use client';

import { useRef, useState } from 'react';
import { Container } from '@/components/Container';
import { Button } from '@/components/Button';
import { readingUrl, studyEditions, studyExample, studyReference } from '@/lib/scripture';
import s from './study.module.css';

const methods = [
  {
    label: 'Observation',
    question: 'What does it say?',
    prompt: 'Mark repeated words, shifts in tone and who is speaking. Include verse numbers so you can check your observations.',
  },
  {
    label: 'Context',
    question: 'What comes before and after?',
    prompt: 'Read the surrounding paragraphs. Who first heard or read these words? What kind of writing is this? Note what you still need to find out.',
  },
  {
    label: 'Words',
    question: 'Which words matter most?',
    prompt: 'Choose a word or phrase. Check the Hebrew, Aramaic or Greek, then compare its use in another passage. Which meaning fits this sentence? Note your sources and any uncertainty.',
  },
  {
    label: 'Interpretation',
    question: 'What does it mean?',
    prompt: 'Put the main thought in one sentence. Which verses support your reading? Compare a related passage and record anything that challenges your first impression.',
  },
  {
    label: 'Application',
    question: 'How will I live it?',
    prompt: 'Start with what the passage meant to its first audience. What carries over to your life today? Which details belong to that particular setting?',
  },
];

function CompareNotes({ value, onChange }: { value: string; onChange: (text: string) => void }) {
  const [earlier, setEarlier] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const picker = useRef<HTMLInputElement>(null);

  async function readFile(file: File) {
    setError('');
    setEarlier('');
    if (!/\.txt$/i.test(file.name) || file.size > 1024 * 1024) {
      setError('Choose a plain text (.txt) file up to 1 MB.');
      return;
    }
    setLoading(true);
    try {
      const text = await file.text();
      if (text.includes('\0') || !text.trim()) {
        setError('No readable notes found. Choose another text file.');
      } else {
        setEarlier(text);
      }
    } catch {
      setError('This file could not be read. Try a different copy.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <details className={s.compare}>
      <summary>Compare with an earlier study{value.trim() ? ' · Reflection added' : ''}</summary>
      <div className={s.columns}>
        <div>
          <label htmlFor="previous-study">Earlier notes</label>
          <p id="file-help">Open a .txt file up to 1 MB. It stays on this device and stays separate from your new download.</p>
          <input id="previous-study" ref={picker} type="file" accept=".txt,text/plain" aria-describedby="file-help"
            disabled={loading} onChange={event => {
              const file = event.target.files?.[0];
              if (file) void readFile(file);
            }} />
          <p role="status">{loading ? 'Reading file…' : error || (earlier && 'Earlier notes opened.')}</p>
          {earlier && <div className={s.earlier} role="region" aria-label="Earlier study text" tabIndex={0}>{earlier}</div>}
          {(earlier || error) && <Button variant="quiet" size="sm" fx={false} onClick={() => {
            setEarlier('');
            setError('');
            if (picker.current) {
              picker.current.value = '';
              picker.current.focus();
            }
          }}>Close file</Button>}
        </div>
        <div>
          <label htmlFor="reflection">What holds up on a second reading?</label>
          <p id="compare-help">Which verses support your first impression? What did you assume? Look for a detail that might challenge your reading.</p>
          <textarea id="reflection" aria-describedby="compare-help" rows={6}
            value={value} onChange={event => onChange(event.target.value)} placeholder="What I see now and why…" />
        </div>
      </div>
    </details>
  );
}

export function StudyConsole() {
  const [reference, setReference] = useState('');
  const [passage, setPassage] = useState('');
  const [selected, setSelected] = useState(0);
  const [notes, setNotes] = useState(() => methods.map(() => ''));
  const [reflection, setReflection] = useState('');
  const [error, setError] = useState('');
  const method = methods[selected];
  const empty = ![reference, passage, ...notes, reflection].some((value) => value.trim());
  const reading = studyReference(reference);

  function download() {
    setError('');
    const output = [
      reference.trim() || 'Scripture study',
      passage.trim(),
      ...methods.map(({ label }, i) => notes[i].trim() && label + '\n' + notes[i].trim()),
      reflection.trim() && 'Second reading\n' + reflection.trim(),
    ].filter(Boolean).join('\n\n');
    try {
      const link = document.createElement('a');
      const url = URL.createObjectURL(new Blob([output], { type: 'text/plain;charset=utf-8' }));
      link.href = url;
      link.download = 'scholarflow-notes.txt';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError('Could not create a file. Copy your notes from each section before you leave.');
    }
  }

  return (
    <section id="study" tabIndex={-1} aria-label="Study console" className={s.console}>
      <Container>
        <div className={s.desk}>
          <div className={s.source}>
            <h2 id="preview" className="scroll-mt-28">Your passage</h2>
            <label htmlFor="reference">Bible reference</label>
            <input type="text" id="reference" placeholder={`e.g. ${studyExample}`} aria-describedby="reading-hint"
              autoComplete="off" value={reference} onChange={(e) => setReference(e.target.value)} />
            <p id="reading-hint" className={s.hint}>
              {!reading ? 'Use a reference like John 1:35–51 to open a passage.'
                : reference.trim() ? 'Open your passage on Bible Gateway'
                : `Try ${studyExample} on Bible Gateway`}
            </p>
            <div className={s.editions}>
              {studyEditions.map(({ version, label, purpose }) => (
                <a key={version} href={reading ? readingUrl(reading, version) : undefined}
                  aria-disabled={!reading || undefined} target="_blank" rel="noopener noreferrer">
                  <span>{label} <span aria-hidden>↗</span></span>
                  <span className={s.purpose}>{purpose}</span>
                  {reading && <span className="sr-only">Open {reading} in a new tab</span>}
                </a>
              ))}
            </div>
            <label htmlFor="passage">Passage text <span>(optional)</span></label>
            <textarea id="passage" rows={6} value={passage} onChange={(e) => setPassage(e.target.value)}
              placeholder="Paste the verses here or read from your own Bible." />
            <a href="https://www.blueletterbible.org/" target="_blank" rel="noopener noreferrer">
              Word lookup <span aria-hidden>↗</span><span className="sr-only"> in Blue Letter Bible in a new tab</span>
            </a>
          </div>
          <div className={s.notes}>
            <h2>Five questions</h2>
            <fieldset>
              <legend className="sr-only">Choose a section of your notes</legend>
              <div className={s.methods}>
                {methods.map(({ label }, i) => (
                  <label key={label}>
                    <input className="sr-only" type="radio" name="method" value={label}
                      checked={selected === i} onChange={() => setSelected(i)} />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <div aria-live="polite">
              <label className={s.question} htmlFor="study-notes">{method.question}</label>
              <p id="prompt" className={s.prompt}>{method.prompt}</p>
            </div>
            <textarea key={selected} id="study-notes" aria-describedby="prompt" rows={6}
              placeholder="Write your own notes…" value={notes[selected]}
              onChange={(e) => setNotes(notes.map((value, i) => i === selected ? e.target.value : value))} />
          </div>
          <CompareNotes value={reflection} onChange={setReflection} />
          <div className={s.actions}>
            <p>Reading links share only the reference. This page does not save drafts. Download your notes before leaving or refreshing.</p>
            <Button type="button" fx={false} disabled={empty} onClick={download}>Download notes</Button>
            {error && <p role="alert">{error}</p>}
          </div>
        </div>
      </Container>
    </section>
  );
}
