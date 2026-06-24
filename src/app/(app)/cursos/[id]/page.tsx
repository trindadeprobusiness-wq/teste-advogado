"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Play,
  CheckCircle2,
  Lock,
  Star,
  Users,
  Clock,
  BookOpen,
  FileText,
  ChevronDown,
  ChevronRight,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { courses } from "@/lib/mock";
import type { LessonStatus } from "@/lib/types";

const lessonIcon: Record<LessonStatus, { Icon: React.ElementType; cls: string }> = {
  concluida: { Icon: CheckCircle2, cls: "text-emerald-600" },
  atual: { Icon: Play, cls: "text-white bg-emerald rounded-full p-0.5" },
  bloqueada: { Icon: Lock, cls: "text-muted" },
};

const detailTabs = ["Visão geral", "Materiais", "Comunidade"];

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params?.id as string;
  const course = courses.find((c) => c.id === courseId);
  const [openModule, setOpenModule] = React.useState<string | null>(course?.modules?.[0]?.id ?? null);
  const [activeTab, setActiveTab] = React.useState(0);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <BookOpen className="h-12 w-12 text-muted/40" />
        <p className="mt-3 font-serif text-lg font-medium">Curso não encontrado</p>
        <Link href="/cursos">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="h-4 w-4" /> Voltar
          </Button>
        </Link>
      </div>
    );
  }

  const modules = course.modules ?? [];
  const allLessons = modules.flatMap((m) => m.lessons);
  const currentLesson = allLessons.find((l) => l.status === "atual");

  return (
    <div className="animate-fade-up space-y-6">
      {/* Back */}
      <Link
        href="/cursos"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Voltar aos cursos
      </Link>

      {/* Hero */}
      <div
        className="relative overflow-hidden rounded-2xl"
        style={{
          backgroundImage: `linear-gradient(135deg, ${course.gradient[0]}, ${course.gradient[1]})`,
        }}
      >
        <div className="absolute inset-0 lx-grid-pattern opacity-30" />
        <div className="relative p-6 sm:p-8 text-white">
          <Badge tone="gold" className="mb-3 border-white/20 bg-white/15 text-white">
            {course.level}
          </Badge>
          <h1 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            {course.title}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <Avatar initials={course.instructorInitials} seed={course.instructor} size="sm" />
              {course.instructor}
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-gold text-gold" /> {course.rating}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" /> {course.students.toLocaleString("pt-BR")} alunos
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" /> {course.lessonsCount} aulas
            </span>
          </div>
          {currentLesson && (
            <Link href={`/cursos/${course.id}/aula/${currentLesson.id}`}>
              <Button className="mt-4 bg-white text-navy hover:bg-white/90">
                <Play className="h-4 w-4 fill-current" /> Continuar de onde parou
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left — Curriculum */}
        <div className="lg:col-span-2 space-y-6">
          {/* Curriculum accordion */}
          <Card>
            <CardHeader>
              <CardTitle>Currículo do Curso</CardTitle>
              <p className="text-xs text-muted">
                {modules.length} módulos · {allLessons.length} aulas
              </p>
            </CardHeader>
            <CardContent className="space-y-2">
              {modules.map((mod) => {
                const isOpen = openModule === mod.id;
                const completed = mod.lessons.filter((l) => l.status === "concluida").length;
                return (
                  <div key={mod.id} className="rounded-xl border border-border overflow-hidden">
                    <button
                      onClick={() => setOpenModule(isOpen ? null : mod.id)}
                      className="flex w-full items-center justify-between bg-surface-2 px-4 py-3 text-left transition-colors hover:bg-surface-2/80"
                    >
                      <div>
                        <p className="text-sm font-medium">{mod.title}</p>
                        <p className="text-xs text-muted">
                          {completed}/{mod.lessons.length} aulas concluídas
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronDown className="h-4 w-4 text-muted" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-muted" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="divide-y divide-border">
                        {mod.lessons.map((lesson) => {
                          const { Icon, cls } = lessonIcon[lesson.status];
                          return (
                            <Link
                              key={lesson.id}
                              href={
                                lesson.status !== "bloqueada"
                                  ? `/cursos/${course.id}/aula/${lesson.id}`
                                  : "#"
                              }
                              className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                                lesson.status === "bloqueada"
                                  ? "cursor-not-allowed opacity-50"
                                  : "hover:bg-surface-2"
                              } ${lesson.status === "atual" ? "bg-emerald/5" : ""}`}
                            >
                              <Icon className={`h-4 w-4 shrink-0 ${cls}`} />
                              <span className="flex-1">{lesson.title}</span>
                              <div className="flex items-center gap-2 text-xs text-muted">
                                {lesson.hasPdf && (
                                  <FileText className="h-3.5 w-3.5" />
                                )}
                                <span>{lesson.duration}</span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Tabs below */}
          <Card>
            <CardHeader>
              <div className="flex gap-1 overflow-x-auto rounded-xl bg-surface-2 p-1">
                {detailTabs.map((t, i) => (
                  <button
                    key={t}
                    onClick={() => setActiveTab(i)}
                    className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                      activeTab === i
                        ? "bg-surface text-foreground shadow-sm"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              {activeTab === 0 && (
                <div className="space-y-3 text-sm text-muted leading-relaxed">
                  <p>
                    Este curso oferece uma abordagem prática e completa sobre{" "}
                    <strong className="text-foreground">{course.title.toLowerCase()}</strong>, cobrindo
                    desde os fundamentos legais até a aplicação prática em casos reais.
                  </p>
                  <p>
                    Ministrado por <strong className="text-foreground">{course.instructor}</strong>,
                    o conteúdo é voltado para advogados e profissionais do direito que desejam
                    aprofundar seus conhecimentos na área de {course.category.toLowerCase()}.
                  </p>
                  <p>
                    Ao final do curso, você terá domínio prático dos instrumentos e procedimentos
                    necessários para atuar com segurança e eficiência.
                  </p>
                </div>
              )}
              {activeTab === 1 && (
                <div className="space-y-3">
                  {allLessons
                    .filter((l) => l.hasPdf)
                    .map((l) => (
                      <div
                        key={l.id}
                        className="flex items-center justify-between rounded-xl border border-border p-3 transition-colors hover:bg-surface-2"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-danger" />
                          <div>
                            <p className="text-sm font-medium">{l.title}</p>
                            <p className="text-xs text-muted">PDF · Material de apoio</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" /> Baixar
                        </Button>
                      </div>
                    ))}
                </div>
              )}
              {activeTab === 2 && (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Users className="h-10 w-10 text-muted/40" />
                  <p className="mt-2 text-sm font-medium">Comunidade</p>
                  <p className="mt-1 text-xs text-muted">
                    As discussões da comunidade estarão disponíveis em breve.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right — Progress ring */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Seu progresso</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center text-center">
              <ProgressRing
                value={course.progress}
                label={`${course.progress}%`}
                sublabel="concluído"
              />
              <p className="mt-4 text-sm text-muted">
                {allLessons.filter((l) => l.status === "concluida").length} de{" "}
                {allLessons.length} aulas concluídas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Instrutor</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3">
              <Avatar initials={course.instructorInitials} seed={course.instructor} size="lg" />
              <div>
                <p className="font-medium">{course.instructor}</p>
                <p className="text-xs text-muted">{course.category}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
