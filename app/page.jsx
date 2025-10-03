'use client';
import TopBar from '@/components/TopBar';
import LetterTile from '@/components/LetterTile';
import { LETTERS, LETTER_NAMES } from '@/data/letters';

export default function Home() {
  return (
    <main>
      <TopBar/>
      <section className="mx-auto max-w-5xl px-4 py-6">
        <h1 className="text-3xl font-display font-semibold mb-2">בחרו אות ללמוד</h1>
        <p className="opacity-80 mb-4">לחיצה על אות תפתח מסך עם שם האות, צליל נכון ודוגמאות מנוקדות.</p>
        <div className="grid-auto">
          {LETTERS.map(l => (
            <LetterTile key={l} letter={l} name={LETTER_NAMES[l]}/>
          ))}
        </div>
      </section>
    </main>
  );
}
