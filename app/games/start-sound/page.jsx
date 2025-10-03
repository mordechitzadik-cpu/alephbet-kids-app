'use client';
import { useEffect, useState } from 'react';
import TopBar from '@/components/TopBar';
import { getWordSet } from '@/components/gameUtils';
import { speak } from '@/components/TTS';
import { LETTER_NAMES } from '@/data/letters';

export default function StartSoundGame() {
  const [q, setQ] = useState(null);
  const [score, setScore] = useState(0);
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState('');

  useEffect(() => { next(); }, []);

  function next() {
    const s = getWordSet(true);
    setQ(s);
    setMsg('');
    speak(`באיזה צליל מתחילה המילה ${s.word}?`);
  }

  function choose(l) {
    setCount(c => c + 1);
    const ok = l === q.letter;
    if (ok) {
      setScore(s => s + 1);
      setMsg('כל הכבוד!');
      speak('כל הכבוד!');
    } else {
      setMsg(`ננסה שוב. התשובה הנכונה היא ${LETTER_NAMES[q.letter]}`);
      speak(`התשובה הנכונה היא ${LETTER_NAMES[q.letter]}`);
    }
    setTimeout(next, 900);
  }

  if (!q) return null;

  return (
    <main>
      <TopBar/>
      <section className="mx-auto max-w-3xl px-4 py-6">
        <div className="card text-center">
          <div className="text-6xl">🧠</div>
          <div className="text-2xl font-display mt-2">צליל ראשון</div>
          <div className="text-6xl mt-3">{q.emoji}</div>
          <div className="text-3xl mt-2 font-display">{q.word}</div>
          <p className="mt-2">באיזה צליל מתחילה המילה?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
            {q.options.map(o => (
              <button key={o} className="btn bg-sky-500 text-white text-2xl font-display" onClick={() => choose(o)}>{o}</button>
            ))}
          </div>
          <div className="mt-3 opacity-90 font-display">{msg}</div>
          <div className="mt-3">ניקוד: {score} / {count}</div>
        </div>
      </section>
    </main>
  );
}
