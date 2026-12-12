"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { clearRecent, loadRecent, saveRecent } from "@/lib/recent-searches";
import type { Suggestion } from "@/lib/suggest";
import "./SearchBox.css";

type Option = { href: string; label: string; hint?: string; group: string };

/** Where to go when there is nothing typed yet: the shop's own doors. */
const START: Option[] = [
  { href: "/category/sinks", label: "سینک ظرفشویی", group: "دسته‌های پرمراجعه" },
  { href: "/category/hoods", label: "هود آشپزخانه", group: "دسته‌های پرمراجعه" },
  { href: "/category/mdf", label: "ورق MDF و های‌گلاس", group: "دسته‌های پرمراجعه" },
  { href: "/category/hardware", label: "یراق‌آلات کابینت", group: "دسته‌های پرمراجعه" },
];

/**
 * Search that answers while you type, in groups (categories, then products), with recent searches when the box is empty.
 * Fully keyboard driven: arrows move, Enter opens, Escape closes, and "/" or Ctrl+K jumps into the box from anywhere.
 * Without scripting it is a plain GET form to the results page.
 */
export function SearchBox({ ds = false }: { ds?: boolean } = {}) {
  const router = useRouter();
  const listId = useId();
  const [value, setValue] = useState("");
  const [fetched, setFetched] = useState<Suggestion[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const text = value.trim();

  const options = useMemo<Option[]>(() => {
    // Short input never shows stale suggestions from an earlier, longer query.
    const found = text.length >= 2 ? fetched : [];
    if (text.length < 2) {
      return [...recent.map((t) => ({ href: `/search?q=${encodeURIComponent(t)}`, label: t, group: "جستجوهای اخیر" })), ...START];
    }
    const categories = found.filter((s) => s.type === "category").map((s) => ({ href: s.href, label: s.label, hint: s.hint, group: "دسته‌ها" }));
    const products = found.filter((s) => s.type === "product").map((s) => ({ href: s.href, label: s.label, hint: s.hint, group: "محصولات" }));
    return [...categories, ...products, { href: `/search?q=${encodeURIComponent(text)}`, label: `همه‌ی نتایج «${text}»`, group: "" }];
  }, [text, fetched, recent]);

  useEffect(() => {
    if (text.length < 2) return;
    const ctrl = new AbortController();
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/suggest?q=${encodeURIComponent(text)}`, { signal: ctrl.signal });
        if (!res.ok) return;
        setFetched((await res.json()) as Suggestion[]);
        setActive(-1);
      } catch {
        /* aborted or offline: keep the plain search form working */
      }
    }, 160);
    return () => {
      window.clearTimeout(t);
      ctrl.abort();
    };
  }, [text]);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const shortcut = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest("input, textarea, select, [contenteditable]");
      if ((e.key === "/" && !typing && !e.ctrlKey && !e.metaKey) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        input.current?.focus();
        input.current?.select();
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", shortcut);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", shortcut);
    };
  }, []);

  function go(option: Option) {
    setOpen(false);
    if (option.href.startsWith("/search?q=")) setRecent(saveRecent(decodeURIComponent(option.href.slice(10))));
    router.push(option.href);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!open || options.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? options.length - 1 : a - 1));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      const option = options[active];
      if (option) go(option);
    }
  }

  const expanded = open && options.length > 0;
  let lastGroup: string | null = null;

  return (
    <form
      action="/search"
      role="search"
      className={ds ? "ds-search" : "search"}
      ref={box}
      autoComplete="off"
      onSubmit={() => {
        if (text.length >= 2) setRecent(saveRecent(text));
        setOpen(false);
      }}
    >
      <label htmlFor="q" className="sr-only ds-visually-hidden">
        جستجوی محصول
      </label>
      <input
        id="q"
        ref={input}
        name="q"
        type="search"
        placeholder="جستجو: سینک، هود، لولا…"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setOpen(true);
        }}
        onFocus={() => {
          setRecent(loadRecent());
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        aria-keyshortcuts="/ Control+K"
      />
      <button type="submit">جستجو</button>
      <ul id={listId} role="listbox" aria-label="پیشنهادها" className={ds ? "ds-search__list" : "suggest"} hidden={!expanded}>
        {options.map((o, i) => {
          const heading = o.group !== lastGroup && o.group !== "" ? o.group : null;
          lastGroup = o.group;
          return (
            <li key={`${o.group}:${o.href}`} role="presentation" className={o.group === "" ? "ds-search__all" : undefined}>
              {heading && (
                <span className="ds-search__group" role="presentation">
                  {heading}
                  {heading === "جستجوهای اخیر" && (
                    <button
                      type="button"
                      className="ds-search__clear"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        clearRecent();
                        setRecent([]);
                      }}
                    >
                      پاک کردن
                    </button>
                  )}
                </span>
              )}
              <div id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                <a href={o.href} onClick={(e) => { e.preventDefault(); go(o); }} tabIndex={-1}>
                  <span>{o.label}</span>
                  {o.hint && <small>{o.hint}</small>}
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </form>
  );
}
