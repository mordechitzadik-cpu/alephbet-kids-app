'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function TopBar() {
  const [contrastHigh, setContrastHigh] = useState(false);
  const [fontXL, setFontXL] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem('pref-contrast') === 'high';
      const f = localStorage.getItem('pref-font') === 'xl';
      setContrastHigh(c);
      setFontXL(f);
    } catch (e) {}
  }, []);

  function toggleContrast() {
    const doc = document.documentElement;
    const next = !contrastHigh;
    setContrastHigh(next);
    if (next) {
      doc.setAttribute('data-contrast','high');
      localStorage.setItem('pref-contrast','high');
    } else {
      doc.removeAttribute('data-contrast');
      localStorage.removeItem('pref-contrast');
    }
  }

  function toggleFont() {
    const doc = document.documentElement;
    const next = !fontXL;
    setFontXL(next);
    if (next) {
      doc.setAttribute('data-font','xl');
      localStorage.setItem('pref-font','xl');
    } else {
      doc.removeAttribute('data-font');
      localStorage.removeItem('pref-font');
    }
  }

  return (
    <header className="sticky top-0 z-10 topbar backdrop-blur">
      <nav className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-2xl font-display font-bold text-white drop-shadow">
          אלף-בית 🐣
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* טוגלי נגישות */}
          <button
            className="btn bg-yellow-400 text-black"
            onClick={toggleContrast}
            aria-pressed={contrastHigh}
            aria-label="הפעל/כבה ניגודיות גבוהה"
            title="ניגודיות גבוהה"
          >
            ⚫️⬜ ניגודיות
          </button>
          <button
            className="btn bg-indigo-400 text-white"
            onClick={toggleFont}
            aria-pressed={fontXL}
            aria-label="הגדלת טקסט"
            title="הגדלת טקסט"
          >
            A+
          </button>

          {/* ניווט משחקים */}
          <Link className="btn bg-sky-500 text-white" href="/games/start-sound" aria-label="משחק צליל ראשון">✨ צליל ראשון</Link>
          <Link className="btn bg-emerald-500 text-white" href="/games/end-sound" aria-label="משחק צליל אחרון">🎯 צליל אחרון</Link>
          <Link className="btn bg-violet-500 text-white" href="/nikkud" aria-label="סימני ניקוד">🔡 ניקוד</Link>
        </div>
      </nav>
    </header>
  );
}
