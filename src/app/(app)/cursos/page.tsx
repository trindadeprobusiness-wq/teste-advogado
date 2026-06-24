"use client";

import * as React from "react";
import Link from "next/link";
import {
  Play,
  Search,
  Star,
  Clock,
  Users,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ProgressBar } from "@/components/ui/progress";
import { courses, currentCourse } from "@/lib/mock";
import type { CourseStatus } from "@/lib/types";

const tabs = [
  { id: "todos", label: "Todos" },
  { id: "em-andamento", label: "Em andamento" },
  { id: "concluido", label: "Concluídos" },
  { id: "novo", label: "Novos" },
] as const;

const statusBadge: Record<CourseStatus, { label: string; tone: "success" | "warning" | "info" | "emerald" }> = {
  "em-andamento": { label: "Em andamento", tone: "warning" },
  concluido: { label: "Concluído", tone: "success" },
  novo: { label: "Novo", tone: "info" },
};

export default function CursosPage() {
  const [tab, setTab] = React.useState<string>("todos");
  const [search, setSearch] = React.useState("");

  const filtered = courses.filter((c) => {
    const matchesTab = tab === "todos" || c.status === tab;
    const matchesSearch =
      !search ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="animate-fade-up space-y-8">
      {/* Hero — Current course */}
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{
          backgroundImage: `linear-gradient(135deg, ${currentCourse.gradient[0]}, ${currentCourse.gradient[1]})`,
        }}
      >
        <div className="absolute inset-0 lx-grid-pattern opacity-30" />
        <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex-1 space-y-3 text-white">
            <Badge tone="emerald" className="border-white/20 bg-white/15 text-white">
              Em andamento — {currentCourse.progress}%
            </Badge>
            <h1 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              {currentCourse.title}
            </h1>
            <p className="text-sm text-white/80">
              {currentCourse.instructor} · {currentCourse.timeRemaining} ·{" "}
              {currentCourse.lessonsLeft} aulas restantes
            </p>
            <ProgressBar
              value={currentCourse.progress}
              className="mt-2 bg-white/20"
              barClassName="bg-white"
            />
            <Link href={`/cursos/${currentCourse.id}`}>
              <Button className="mt-2 bg-white text-navy hover:bg-white/90">
                <Play className="h-4 w-4 fill-current" /> Continuar curso
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1 overflow-x-auto rounded-xl bg-surface-2 p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                tab === t.id
                  ? "bg-surface text-foreground shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Buscar curso..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface-2 py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-emerald focus:ring-1 focus:ring-emerald/30 sm:w-72"
          />
        </div>
      </div>

      {/* Course grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <BookOpen className="h-12 w-12 text-muted/40" />
          <p className="mt-3 font-serif text-lg font-medium">
            Nenhum curso encontrado
          </p>
          <p className="mt-1 text-sm text-muted">
            Tente ajustar os filtros ou buscar por outro termo.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <Link
              key={c.id}
              href={`/cursos/${c.id}`}
              className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Thumbnail */}
              <div
                className="relative aspect-video"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${c.gradient[0]}, ${c.gradient[1]})`,
                }}
              >
                <div className="absolute inset-0 lx-grid-pattern opacity-40" />
                <span className="absolute left-3 top-3 rounded-md bg-black/25 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                  {c.category}
                </span>
                <Badge
                  tone={statusBadge[c.status].tone}
                  className="absolute right-3 top-3"
                >
                  {statusBadge[c.status].label}
                </Badge>
                <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-navy shadow-md opacity-0 transition-all group-hover:opacity-100 group-hover:scale-110">
                  <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                </span>
              </div>

              {/* Info */}
              <div className="space-y-3 p-4">
                <h3 className="font-serif text-sm font-semibold leading-snug line-clamp-2">
                  {c.title}
                </h3>

                <div className="flex items-center gap-2">
                  <Avatar
                    initials={c.instructorInitials}
                    seed={c.instructor}
                    size="sm"
                  />
                  <span className="text-xs text-muted">{c.instructor}</span>
                </div>

                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5" /> {c.lessonsCount} aulas
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {c.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" />{" "}
                    {c.rating}
                  </span>
                </div>

                {c.progress > 0 && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-muted">
                      <span>{c.progress}% concluído</span>
                    </div>
                    <ProgressBar value={c.progress} />
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
