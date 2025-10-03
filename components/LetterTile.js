'use client';
import Link from 'next/link';

function paletteClass(letter) {
  const palette = [
    'tile-gradient-0','tile-gradient-1','tile-gradient-2',
    'tile-gradient-3','tile-gradient-4','tile-gradient-5','tile-gradient-6'
  ];
  const code = (letter?.codePointAt?.(0) ?? 0);
  return palette[code % palette.length];
}

export default function LetterTile({ letter, name }) {
  const grad = paletteClass(letter);
  return (
    <Link
      href={`/letter/${encodeURIComponent(letter)}`}
      className={`tile ${grad} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white`}
      aria-label={`אות ${name}`}
    >
      <div className="text-3xl font-display drop-shadow">{letter}</div>
      <div className="text-sm opacity-95 mt-1">{name}</div>
    </Link>
  );
}
