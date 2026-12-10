"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { Suggestion } from "@/lib/suggest";
import "./SearchBox.css";

/**
 * Search with live suggestions (ARIA combobox). Works as a normal GET form when scripting is off.
 */
export function SearchBox({ ds = false }: { ds?: boolean } = {}) {
  const router = useRouter();
  const listId = useId();
  const [value, setValue] = useState("");
  const [fetched, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLFormElement>(null);
  // Short input never shows stale suggestions from an earlier, longer query.
  const items = value.trim().length >= 2 ? fetched : [];

  useEffect(() => {
    const text = value.trim();
    if (text.length < 2) return;
    const ctrl = new AbortController();
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/suggest?q=${encodeURIComponent(text)}`, { signal: ctrl.signal });
        if (!res.ok) return;
        setItems((await res.json()) as Suggestion[]);
        setActive(-1);
        setOpen(true);
      } catch {
        /* aborted or offline: keep the plain search form working */
      }
    }, 160);
    return () => {
      window.clearTimeout(t);
      ctrl.abort();
    };
  }, [value]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || items.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? items.length - 1 : a - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      const item = items[active];
      if (item) {
        setOpen(false);
        router.push(item.href);
      }
    }
  }

  const expanded = open && items.length > 0;

  return (
    <form action="/search" role="search" className={ds ? "ds-search" : "search"} ref={box} autoComplete="off">
      <label htmlFor="q" className="sr-only ds-visually-hidden">جستجوی محصول</label>
      <input
        id="q"
        name="q"
        type="search"
        placeholder="جستجو: سینک، هود، لولا…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => items.length > 0 && setOpen(true)}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
      />
      <button type="submit">جستجو</button>
      <ul id={listId} role="listbox" className={ds ? "ds-search__list" : "suggest"} hidden={!expanded}>
        {items.map((s, i) => (
          <li key={s.href} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
            <a href={s.href} onClick={() => setOpen(false)} tabIndex={-1}>
              <span>{s.label}</span>
              {s.hint && <small>{s.hint}</small>}
            </a>
          </li>
        ))}
      </ul>
    </form>
  );
}
