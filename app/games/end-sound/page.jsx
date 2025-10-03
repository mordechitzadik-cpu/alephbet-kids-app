'use client';
import { useEffect, useState } from 'react';
import TopBar from '@/components/TopBar';
import { getWordSet } from '@/components/gameUtils';
import { speak } from '@/components/TTS';
import { LETTER_NAMES } from '@/data/letters';

function lastHebrewLetter(word) {
  const m = Array.from(word).reverse().find(ch => /[א-ת]/.test(ch));
  return m || 'ת';
}

export default function EndSoundGame() {
  const [q, setQ] = useState(null);
  const [score, setScore] = useState(0);
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState('');

  useEffect(() => { next(); }, []);

  function next() {
    const s = getWordSet(false);
    s.letter = lastHebrewLetter(s.word);
    s.letterName = LETTER_NAMES[s.letter] || s.letter;
    const base = new Set([s.letter]);
    while (base.size < 4) {
      const l = String.fromCharCode(1488 + Math.floor(Math.random() * 22));
      base.add(l);
    }
    s.options = Array.from(base);
    for (let i = s.options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [s.options[i], s.options[j]] = [s.options[j], s.options[i]];
    }
    setQ(s);
    setMsg('');
    speak(`באיזה צליל נגמרת המילה ${s.word}?`);
  }

  function choose(l) {
    setCount(c => c + 1);
    const ok = l === q.letter;
    if (ok) {
      setScore(s => s + 1);
      setMsg('מצוין!');
      speak('מצוין!');
    } else {
      setMsg(`ננסה שוב. התשובה הנכונה היא ${q.letterName}`);
      speak(`התשובה הנכונה היא ${q.letterName}`);
    }
    setTimeout(next, 900);
  }

  if (!q) return null;

  return (
    <main>
      <TopBar/>
      <section className="mx-auto max-w-3xl px-4 py-6">
        <div className="card text-center">
          <div className="text-6xl">🎧</div>
          <div className="text-2xl font-display mt-2">צליל אחרון</div>
          <div className="text-6xl mt-3">{q.emoji}</div>
          <div className="text-3xl mt-2 font-display">{q.word}</div>
          <p className="mt-2">באיזה צליל נגמרת המילה?</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
            {q.options.map(o => (
              <button key={o} className="btn bg-emerald-500 text-white text-2xl font-display" onClick={() => choose(o)}>{o}</button>
            ))}
          </div>
          <div className="mt-3 opacity-90 font-display">{msg}</div>
          <div className="mt-3">ניקוד: {score} / {count}</div>
        </div>
      </section>
    </main>
  );
}
