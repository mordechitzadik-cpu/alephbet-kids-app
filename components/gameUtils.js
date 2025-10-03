'use client';
import { LETTERS, LETTER_NAMES, EXAMPLES } from '@/data/letters';

export function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function getWordSet(start=true) {
  // pool of base letters (exclude finals for challenges)
  const baseLetters = LETTERS.slice(0, 22);
  const letter = randomChoice(baseLetters);
  const ex = (EXAMPLES[letter] || [])[0] || null;
  if (!ex) return getWordSet(start);
  const word = ex.word;
  // options: one correct + 3 random distractors
  const options = new Set([letter]);
  while (options.size < 4) {
    options.add(randomChoice(baseLetters));
  }
  const optionList = Array.from(options);
  // shuffle
  for (let i = optionList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [optionList[i], optionList[j]] = [optionList[j], optionList[i]];
  }
  return { letter, letterName: LETTER_NAMES[letter], word, emoji: ex.emoji, options: optionList };
}