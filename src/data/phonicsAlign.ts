import type { PhonicsChunk } from '../types';

export type PhonicsSpan = {
  index: number;
  start: number;
  span: number;
};

/** Column span for each phonics chunk, measured in letters of `english`. */
export function phonicsColumns(english: string, phonics: PhonicsChunk[]): PhonicsSpan[] {
  const letters = english.toLowerCase();
  let cursor = 0;
  return phonics.map((chunk, index) => {
    const grapheme = chunk.grapheme.toLowerCase();
    const remaining = Math.max(0, letters.length - cursor);
    let span = grapheme.length;
    if (!(grapheme.length > 0 && letters.startsWith(grapheme, cursor))) {
      span = remaining > 0 ? Math.min(Math.max(grapheme.length, 1), remaining) : 1;
    }
    const start = letters.length === 0 ? 0 : Math.min(cursor, letters.length - 1);
    const room = Math.max(1, letters.length - start);
    span = Math.max(1, Math.min(span, room));
    cursor += span;
    return { index, start, span };
  });
}
