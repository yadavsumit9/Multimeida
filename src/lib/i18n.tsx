import { useEffect, useSyncExternalStore } from "react";

export type Lang = "en" | "mr";
const KEY = "mm-lang";
const listeners = new Set<() => void>();
let current: Lang | null = null;

function read(): Lang {
  if (current) return current;
  try {
    current = localStorage.getItem(KEY) === "mr" ? "mr" : "en";
  } catch {
    current = "en";
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const syncStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    current = null;
    listener();
  };
  window.addEventListener("storage", syncStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", syncStorage);
  };
}

export function setLang(l: Lang) {
  current = l;
  try {
    localStorage.setItem(KEY, l);
  } catch {
    /* ignore */
  }
  listeners.forEach((fn) => fn());
}

export function useLang(): Lang {
  const lang = useSyncExternalStore(
    subscribe,
    read,
    () => "en" as Lang,
  );
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return lang;
}

/** Pick the string for the active language. */
export function useT() {
  const lang = useLang();
  return <T,>(en: T, mr: T): T => (lang === "mr" ? mr : en);
}

export function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const opts: { v: Lang; label: string; full: string }[] = [
    { v: "en", label: "EN", full: "English" },
    { v: "mr", label: "मरा", full: "मराठी" },
  ];
  return (
    <div
      role="group"
      aria-label={lang === "mr" ? "भाषा निवडा" : "Select language"}
      className={`inline-flex items-center rounded-full border border-border bg-secondary p-1 ${className}`}
    >
      {opts.map((o) => (
        <button
          key={o.v}
          type="button"
          onClick={() => setLang(o.v)}
          aria-pressed={lang === o.v}
          aria-label={o.full}
          className={`min-w-[44px] rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            lang === o.v
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
