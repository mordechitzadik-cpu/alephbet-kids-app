'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { LETTER_NAMES, EXAMPLES } from '@/data/letters';
import { speak } from '@/components/TTS';
import TopBar from '@/components/TopBar';

export default function LetterPage({ params }) {
  const letter = decodeURIComponent(params.id);
  const name = LETTER_NAMES[letter] ?? letter;
  const examples = EXAMPLES[letter] ?? [];

  useEffect(() => {
    speak(name.replace(/-/g, ' '));
  }, [name]);

  return (
    <main>
      <TopBar/>
      <section className="mx-auto max-w-3xl px-4 py-6">
        <Link href="/" className="text-sky-700 underline">חזרה לרשימת האותיות</Link>

        <div className="card mt-4 flex flex-col items-center gap-4">
          <div className="letter-bubble">
            <div className="big-letter" aria-label={`אות ${name}`}>{letter}</div>
          </div>
          <div className="text-2xl font-display">{name}</div>
          <div className="flex gap-3">
            <button className="btn bg-sky-500 text-white" onClick={() => speak(`שם האות: ${name}`)}>🔊 השמע את שם האות</button>
          </div>
        </div>

        <div className="card mt-4">
          <h2 className="text-xl font-display font-semibold mb-3">מילים שמתחילות באות</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {examples.map((e, i) => (
              <li key={i} className="flex items-center justify-between border rounded-xl p-3 bg-white/70">
                <span className="text-3xl">{e.emoji}</span>
                <span className="text-xl font-display">{e.word}</span>
                <button className="btn bg-emerald-500 text-white" onClick={() => speak(e.word)} aria-label={`השמע ${e.word}`}>🔊</button>
              </li>
            ))}
          </ul>
          {examples.length === 0 && <p className="opacity-70">עודכן בקרוב…</p>}
        </div>
      </section>
    </main>
  );
}
