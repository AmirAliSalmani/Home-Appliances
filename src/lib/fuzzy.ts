import { normalizePersian } from "@/lib/persian";

const SEPARATORS = /[\s‌\-_/،,.()]+/;

/** Words of a text, normalised the same way search keys are (Persian letters and digits, no half-spaces). */
export function words(text: string): string[] {
  return normalizePersian(text).toLowerCase().split(SEPARATORS).filter(Boolean);
}

/** Edit distance, stopping early once it is certain to exceed `max` (so long words stay cheap). */
export function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const value = Math.min(previous[j]! + 1, row[j - 1]! + 1, previous[j - 1]! + cost);
      row.push(value);
      if (value < best) best = value;
    }
    if (best > max) return max + 1;
    previous = row;
  }
  return previous[b.length]!;
}

/** How many slips a word of this length may have: none for short words, one for medium, two for long. */
export function allowedTypos(length: number): number {
  if (length < 4) return 0;
  return length < 8 ? 1 : 2;
}

/**
 * True when every word the shopper typed matches some word of the text: exactly, as the start of a word (while typing),
 * or with a typo or two. Short words must match exactly or by prefix, so "هود" never matches "فود".
 */
export function fuzzyMatches(query: string, text: string): boolean {
  const single = words(text);
  // A half-space can split one word in two ("شومینه‌ای"), so neighbouring words are also tried joined.
  const have = [...single, ...single.slice(1).map((w, i) => single[i] + w)];
  const wanted = words(query);
  if (wanted.length === 0) return false;
  return wanted.every((w) => {
    const typos = allowedTypos(w.length);
    return have.some((h) => h.startsWith(w) || h.includes(w) || (typos > 0 && (editDistance(w, h, typos) <= typos || editDistance(w, h.slice(0, w.length), typos) <= typos)));
  });
}
