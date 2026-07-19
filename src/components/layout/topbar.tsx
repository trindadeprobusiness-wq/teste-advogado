"use client";

import { Bell, Menu, Search, Lock, Unlock, Timer } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { user } from "@/lib/mock";
import { useSessionTimer } from "@/lib/session-timer-context";

export function Topbar({
  onMenu,
  onSearch,
}: {
  onMenu: () => void;
  onSearch: () => void;
}) {
  const { isLocked, display, progress, remaining } = useSessionTimer();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <button
        aria-label="Abrir menu"
        onClick={onMenu}
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:bg-surface-2 hover:text-foreground lg:hidden"
      >
        <Menu className="h-[18px] w-[18px]" />
      </button>

      {/* Search trigger */}
      <button
        onClick={onSearch}
        className="group hidden h-9 max-w-md flex-1 items-center gap-2 rounded-xl border border-border bg-surface px-3 text-sm text-muted transition-colors hover:bg-surface-2 sm:flex"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">
          Buscar cursos, contratos, materiais…
        </span>
        <kbd className="rounded-md border border-border bg-surface-2 px-1.5 py-0.5 text-[10px] font-medium text-muted">
          ⌘K
        </kbd>
      </button>

      <button
        onClick={onSearch}
        aria-label="Buscar"
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:bg-surface-2 hover:text-foreground sm:hidden"
      >
        <Search className="h-[18px] w-[18px]" />
      </button>

      <div className="flex-1 sm:hidden" />

      <div className="flex items-center gap-2">
        {/* Session Timer Badge */}
        {remaining > 0 && remaining < 60 && (
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-500 ${
              isLocked
                ? "border-amber-400/50 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-950/50 dark:text-amber-400"
                : "border-emerald/50 bg-emerald-soft text-emerald-700 dark:border-emerald/30 dark:bg-emerald-950/50 dark:text-emerald-400"
            }`}
          >
            {/* Circular progress */}
            <div className="relative h-6 w-6">
              <svg className="h-6 w-6 -rotate-90" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  opacity={0.2}
                />
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray={`${2 * Math.PI * 10}`}
                  strokeDashoffset={`${2 * Math.PI * 10 * (1 - progress / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-linear"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                {isLocked ? (
                  <Lock className="h-3 w-3" />
                ) : (
                  <Unlock className="h-3 w-3" />
                )}
              </div>
            </div>
            <div className="flex flex-col">
              <span className="tabular-nums leading-tight">{display}</span>
              <span className="text-[9px] font-medium opacity-70 leading-tight">
                {isLocked ? "Downloads bloqueados" : "Liberado!"}
              </span>
            </div>
          </div>
        )}

        {/* Unlocked indicator (after timer completes) */}
        {remaining === 0 && (
          <div className="flex items-center gap-1.5 rounded-xl border border-emerald/50 bg-emerald-soft px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald/30 dark:bg-emerald-950/50 dark:text-emerald-400">
            <Unlock className="h-3.5 w-3.5" />
            <span>Downloads liberados</span>
          </div>
        )}

        <button
          aria-label="Notificações"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald px-1 text-[9px] font-bold text-white">
            3
          </span>
        </button>
        <ThemeToggle />
        <button
          aria-label="Perfil"
          className="ml-1 rounded-full ring-2 ring-transparent transition hover:ring-emerald/30"
        >
          <Avatar initials={user.initials} seed={user.name} size="sm" />
        </button>
      </div>
    </header>
  );
}
