"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import "./Toast.css";

type ToastItem = { id: number; message: string; tone: "success" | "error" };
type ToastApi = { show: (message: string, tone?: ToastItem["tone"]) => void };

const ToastContext = createContext<ToastApi | null>(null);

/** Auto-dismiss time. Errors stay longer because they usually need reading twice. */
const LIFETIME = { success: 4000, error: 7000 } as const;

/**
 * Mount once near the root. The live region is always in the DOM (screen readers only announce changes
 * to a region that already exists), and each message names what happened, using the action's own verb.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const next = useRef(0);

  const dismiss = useCallback((id: number) => setItems((all) => all.filter((t) => t.id !== id)), []);

  const show = useCallback(
    (message: string, tone: ToastItem["tone"] = "success") => {
      const id = ++next.current;
      setItems((all) => [...all.slice(-2), { id, message, tone }]);
      window.setTimeout(() => dismiss(id), LIFETIME[tone]);
    },
    [dismiss],
  );

  const api = useMemo(() => ({ show }), [show]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="ds-toasts" role="status" aria-live="polite" aria-atomic="false">
        {items.map((t) => (
          <div key={t.id} className={`ds-toast ds-toast--${t.tone}`}>
            <span>{t.message}</span>
            <button type="button" className="ds-toast__close" onClick={() => dismiss(t.id)} aria-label="بستن پیام">
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
