"use client";

import { Bell, Menu, Search } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { user } from "@/lib/mock";

export function Topbar({
  onMenu,
  onSearch,
}: {
  onMenu: () => void;
  onSearch: () => void;
}) {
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
