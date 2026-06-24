import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileSignature,
  FileText,
  GraduationCap,
  Library,
  Play,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { SectionHeader } from "@/components/ui/section-header";
import { StatCard } from "@/components/ui/stat-card";
import { ActivityChart } from "@/components/dashboard/activity-chart";
import {
  activityFeed,
  aiRecommendations,
  courses,
  currentCourse,
  kpiSparks,
  recentContracts,
  stats,
  user,
} from "@/lib/mock";
import type { ActivityEvent, Contract } from "@/lib/types";

const contractStatus: Record<
  Contract["status"],
  { label: string; tone: BadgeTone }
> = {
  assinado: { label: "Assinado", tone: "success" },
  "em-revisao": { label: "Em revisão", tone: "warning" },
  gerado: { label: "Gerado", tone: "info" },
  rascunho: { label: "Rascunho", tone: "neutral" },
};

const feedIcon: Record<ActivityEvent["icon"], React.ElementType> = {
  check: CheckCircle2,
  file: FileText,
  book: BookOpen,
  shield: ShieldCheck,
  play: PlayCircle,
  robot: Sparkles,
};

const recKind: Record<
  "aula" | "modelo" | "ebook",
  { label: string; Icon: React.ElementType }
> = {
  aula: { label: "Aula", Icon: GraduationCap },
  modelo: { label: "Modelo", Icon: FileText },
  ebook: { label: "E-book", Icon: BookOpen },
};

export default function DashboardPage() {
  const continueCourses = courses.filter((c) => c.status === "em-andamento");

  return (
    <div className="animate-fade-up space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted">23 de junho de 2026</p>
        <h1 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          Bom dia, Dra. {user.firstName} 👋
        </h1>
        <p className="text-sm text-muted">
          Você está a{" "}
          <span className="font-medium text-foreground">
            {currentCourse.lessonsLeft} aulas
          </span>{" "}
          de concluir{" "}
          <span className="font-medium text-foreground">
            {currentCourse.title}
          </span>
          .
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Progresso geral de aprendizado"
          value={stats.overallProgress}
          suffix="%"
          delta={stats.overallProgressDelta}
          spark={kpiSparks.progress}
          icon={<TrendingUp className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          label="Cursos iniciados"
          value={stats.coursesStarted}
          suffix={` / ${stats.coursesTotal}`}
          delta={stats.coursesDelta}
          spark={kpiSparks.courses}
          icon={<GraduationCap className="h-5 w-5" />}
          accent="info"
        />
        <StatCard
          label="Materiais acessados"
          value={stats.materialsAccessed}
          delta={stats.materialsDelta}
          spark={kpiSparks.materials}
          icon={<Library className="h-5 w-5" />}
          accent="gold"
        />
        <StatCard
          label="Contratos gerados"
          value={stats.contractsGenerated}
          delta={stats.contractsDelta}
          spark={kpiSparks.contracts}
          icon={<FileSignature className="h-5 w-5" />}
          accent="emerald"
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Continue learning */}
          <section className="space-y-4">
            <SectionHeader
              title="Continue de onde parou"
              description="Retome seus cursos em andamento."
              action={
                <Link href="/cursos">
                  <Button variant="ghost" size="sm">
                    Ver todos <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              }
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {continueCourses.slice(0, 3).map((c) => (
                <Link
                  key={c.id}
                  href={`/cursos/${c.id}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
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
                    <span className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-navy shadow-md transition-transform group-hover:scale-110">
                      <Play className="h-4 w-4 translate-x-0.5 fill-current" />
                    </span>
                  </div>
                  <div className="space-y-3 p-4">
                    <h3 className="line-clamp-2 text-sm font-medium leading-snug">
                      {c.title}
                    </h3>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] text-muted">
                        <span>{c.progress}% concluído</span>
                        <span>{c.duration}</span>
                      </div>
                      <ProgressBar value={c.progress} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Activity chart */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Sua atividade</CardTitle>
                <p className="mt-0.5 text-xs text-muted">Últimos 14 dias</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald" /> Aulas
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-gold" /> Materiais
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <ActivityChart />
            </CardContent>
          </Card>

          {/* Recent contracts */}
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Contratos recentes</CardTitle>
              <Link href="/contratos">
                <Button variant="ghost" size="sm">
                  Abrir gerador <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-xl border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-surface-2 text-left text-xs text-muted">
                      <th className="px-4 py-2.5 font-medium">Documento</th>
                      <th className="hidden px-4 py-2.5 font-medium sm:table-cell">
                        Data
                      </th>
                      <th className="px-4 py-2.5 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentContracts.map((c) => (
                      <tr
                        key={c.id}
                        className="border-b border-border last:border-0 transition-colors hover:bg-surface-2"
                      >
                        <td className="px-4 py-3">
                          <div className="font-medium leading-tight">
                            {c.name}
                          </div>
                          <div className="text-xs text-muted">{c.type}</div>
                        </td>
                        <td className="hidden px-4 py-3 text-muted sm:table-cell">
                          {c.date}
                        </td>
                        <td className="px-4 py-3">
                          <Badge tone={contractStatus[c.status].tone}>
                            {contractStatus[c.status].label}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Current course ring */}
          <Card>
            <CardHeader>
              <CardTitle>Curso atual</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center">
              <ProgressRing
                value={currentCourse.progress}
                label={`${currentCourse.progress}%`}
                sublabel="concluído"
              />
              <h3 className="mt-4 text-sm font-medium">
                {currentCourse.title}
              </h3>
              <p className="mt-1 text-xs text-muted">
                {currentCourse.timeRemaining}
              </p>
              <Link
                href={`/cursos/${currentCourse.id}`}
                className="mt-4 w-full"
              >
                <Button className="w-full" size="sm">
                  <Play className="h-4 w-4 fill-current" /> Retomar curso
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* AI recommendations */}
          <Card>
            <CardHeader className="flex-row items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-soft text-emerald-600">
                <Sparkles className="h-4 w-4" />
              </span>
              <CardTitle>Recomendações da IA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {aiRecommendations.map((r) => {
                const meta = recKind[r.kind];
                return (
                  <div
                    key={r.id}
                    className="group flex gap-3 rounded-xl border border-border p-3 transition-colors hover:bg-surface-2"
                  >
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-muted">
                      <meta.Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
                          {meta.label}
                        </span>
                      </div>
                      <p className="text-sm font-medium leading-snug">
                        {r.title}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{r.reason}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Activity feed */}
          <Card>
            <CardHeader>
              <CardTitle>Atividade recente</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="relative space-y-4 border-l border-border pl-5">
                {activityFeed.map((e) => {
                  const Icon = feedIcon[e.icon];
                  return (
                    <li key={e.id} className="relative">
                      <span className="absolute -left-[27px] flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface text-muted">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <p className="text-sm leading-snug">{e.text}</p>
                      <p className="mt-0.5 text-xs text-muted">{e.time}</p>
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
