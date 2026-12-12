/** The last few things a shopper searched for, kept in their own browser only. */
const KEY = "ha:recent:v1";
export const MAX_RECENT = 5;

export function parseRecent(raw: string | null): string[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    return Array.isArray(data) ? data.filter((x): x is string => typeof x === "string" && x.trim() !== "").slice(0, MAX_RECENT) : [];
  } catch {
    return [];
  }
}

/** New search first; the same search typed again moves to the front instead of repeating. */
export function addRecent(list: string[], text: string): string[] {
  const clean = text.trim().slice(0, 60);
  if (clean.length < 2) return list;
  return [clean, ...list.filter((t) => t !== clean)].slice(0, MAX_RECENT);
}

export function loadRecent(): string[] {
  try {
    return parseRecent(localStorage.getItem(KEY));
  } catch {
    return [];
  }
}

export function saveRecent(text: string): string[] {
  const next = addRecent(loadRecent(), text);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* blocked or full: searching still works, it just is not remembered */
  }
  return next;
}

export function clearRecent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
}
