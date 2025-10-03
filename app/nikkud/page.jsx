'use client';
import { NIKKUD } from '@/data/letters';
import TopBar from '@/components/TopBar';
import { speak } from '@/components/TTS';

export default function NikkudPage() {
  return (
    <main>
      <TopBar/>
      <section className="mx-auto max-w-3xl px-4 py-6">
        <h1 className="text-3xl font-display font-semibold mb-4">סימני הניקוד</h1>
        <ul className="grid gap-3">
          {NIKKUD.map((n, i) => (
            <li key={i} className="flex items-center justify-between card">
              <div className="text-4xl font-display">{n.sign}</div>
              <div className="text-lg">{n.name}</div>
              <div className="text-lg font-display">{n.example}</div>
              <button className="btn bg-sky-500 text-white" onClick={() => speak(`${n.name}. דוגמה: ${n.example}`)}>🔊</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
