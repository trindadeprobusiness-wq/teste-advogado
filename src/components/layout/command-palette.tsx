"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, CornerDownLeft } from "lucide-react";
import { NAV_MAIN, NAV_FOOTER } from "@/lib/nav";
import { courses, libraryItems, recentContracts } from "@/lib/mock";
import { cn } from "@/lib/utils";

interface Item {
  label: string;
  sub: string;
  href: string;
}

const INDEX: Item[] = [
  ...NAV_MAIN.map((n) => ({ label: n.label, sub: "Navegação", href: n.href })),
  ...NAV_FOOTER.map((n) => ({ label: n.label, sub: "Navegação", href: n.href })),
  ...courses.map((c) => ({
    label: c.title,
    sub: `Curso · ${c.category}`,
    href: `/cursos/${c.id}`,
  })),
  ...recentContracts.map((c) => ({
    label: c.name,
    sub: `Contrato · ${c.type}`,
    href: "/contratos",
  })),
  ...libraryItems.map((l) => ({
    label: l.title,
    sub: `Biblioteca · ${l.category}`,
    href: "/biblioteca",
  })),
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  React.useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? INDEX.filter(
          (i) =>
            i.label.toLowerCase().includes(q) ||
            i.sub.toLowerCase().includes(q),
        )
      : INDEX;
    return list.slice(0, 8);
  }, [query]);

  if (!open) return null;

  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[12vh]">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      <div className="animate-fade-up relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-4 w-4 text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown")
                setActive((a) => Math.min(a + 1, results.length - 1));
              if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
              if (e.key === "Enter" && results[active])
                go(results[active].href);
            }}
            placeholder="Buscar em toda a plataforma…"
            className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <kbd className="rounded-md border border-border bg-surface-2 px-1.5 py-0.5 text-[10px] text-muted">
            ESC
          </kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 && (
            <div className="px-3 py-8 text-center text-sm text-muted">
              Nenhum resultado para “{query}”.
            </div>
          )}
          {results.map((r, i) => (
            <button
              key={`${r.href}-${i}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(r.href)}
              className={cn(
                "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                active === i ? "bg-surface-2" : "hover:bg-surface-2",
              )}
            >
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{r.label}</div>
                <div className="truncate text-xs text-muted">{r.sub}</div>
              </div>
              {active === i && (
                <CornerDownLeft className="h-4 w-4 shrink-0 text-muted" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
