"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scale, LogOut } from "lucide-react";
import { NAV_MAIN, NAV_FOOTER } from "@/lib/nav";
import { user } from "@/lib/mock";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

function NavLink({
  href,
  label,
  Icon,
  badge,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  Icon: React.ElementType;
  badge?: string;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
        active
          ? "bg-sidebar-active text-white"
          : "text-sidebar-foreground/75 hover:bg-sidebar-active/60 hover:text-white",
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-emerald" />
      )}
      <Icon className="h-[18px] w-[18px] shrink-0" />
      <span className="flex-1 truncate">{label}</span>
      {badge && (
        <span className="rounded-md bg-emerald/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald">
          {badge}
        </span>
      )}
    </Link>
  );
}

export function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <div
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-2.5 px-5">
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
            style={{ backgroundImage: "linear-gradient(135deg,#0E8C6A,#0B1B33)" }}
          >
            <Scale className="h-5 w-5" />
          </span>
          <div className="leading-none">
            <div className="font-serif text-lg font-semibold tracking-tight text-white">
              LEXTERRA
            </div>
            <div className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-sidebar-muted">
              Jurídico
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted">
            Plataforma
          </p>
          {NAV_MAIN.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              Icon={item.icon}
              badge={item.badge}
              active={isActive(item.href)}
              onNavigate={onClose}
            />
          ))}
          <div className="my-3 border-t border-sidebar-border" />
          {NAV_FOOTER.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              Icon={item.icon}
              active={isActive(item.href)}
              onNavigate={onClose}
            />
          ))}
        </nav>

        {/* User card */}
        <div className="border-t border-sidebar-border p-3">
          <div className="flex items-center gap-3 rounded-xl bg-sidebar-active/50 p-2.5">
            <Avatar initials={user.initials} seed={user.name} size="md" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-medium text-white">
                  {user.name}
                </span>
                <span className="rounded-md bg-gold/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-gold">
                  {user.plan}
                </span>
              </div>
              <div className="truncate text-[11px] text-sidebar-muted">
                {user.oab}
              </div>
            </div>
            <Link
              href="/login"
              aria-label="Sair"
              className="rounded-lg p-1.5 text-sidebar-muted transition-colors hover:bg-white/5 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
