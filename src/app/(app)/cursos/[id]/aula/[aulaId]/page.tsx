"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  CheckCircle2,
  Lock,
  FileText,
  Download,
  MessageSquare,
  Save,
  ThumbsUp,
  Clock,
  BookOpen,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ProgressBar } from "@/components/ui/progress";
import { courses } from "@/lib/mock";
import { toast } from "sonner";
import type { LessonStatus } from "@/lib/types";

const lessonStatusIcon: Record<LessonStatus, { Icon: React.ElementType; cls: string }> = {
  concluida: { Icon: CheckCircle2, cls: "text-emerald-600" },
  atual: { Icon: Play, cls: "text-emerald bg-emerald/10 rounded-full p-0.5" },
  bloqueada: { Icon: Lock, cls: "text-muted" },
};

/* ── Mock comments ──────────────────────────────────────────────── */
const initialComments = [
  { id: "c1", author: "Dr. Rafael Menezes", initials: "RM", text: "Excelente aula! A parte sobre notificação dos confrontantes é fundamental.", time: "há 2 dias", likes: 5 },
  { id: "c2", author: "Patrícia Lima", initials: "PL", text: "Alguém sabe se o prazo de impugnação pode ser estendido?", time: "há 1 dia", likes: 2 },
  { id: "c3", author: "Eduardo Santos", initials: "ES", text: "No meu caso, o cartório exigiu documento adicional. Alguém passou por isso?", time: "há 5 horas", likes: 1 },
];

const playerTabs = ["Aula", "PDF", "Materiais", "Observações", "Comunidade"];

export default function AulaPage() {
  const params = useParams();
  const courseId = params?.id as string;
  const aulaId = params?.aulaId as string;

  const course = courses.find((c) => c.id === courseId);
  const modules = course?.modules ?? [];
  const allLessons = modules.flatMap((m) => m.lessons);
  const lessonIdx = allLessons.findIndex((l) => l.id === aulaId);
  const lesson = allLessons[lessonIdx];
  const prevLesson = lessonIdx > 0 ? allLessons[lessonIdx - 1] : null;
  const nextLesson = lessonIdx < allLessons.length - 1 ? allLessons[lessonIdx + 1] : null;

  // Current module
  const currentModule = modules.find((m) => m.lessons.some((l) => l.id === aulaId));

  const [activeTab, setActiveTab] = React.useState(0);
  const [notes, setNotes] = React.useState("");
  const [saved, setSaved] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [comments, setComments] = React.useState(initialComments);
  const [newComment, setNewComment] = React.useState("");

  // Load notes from localStorage
  React.useEffect(() => {
    const key = `lexterra-notes-${courseId}-${aulaId}`;
    const saved = localStorage.getItem(key);
    if (saved) setNotes(saved);
  }, [courseId, aulaId]);

  const saveNotes = () => {
    localStorage.setItem(`lexterra-notes-${courseId}-${aulaId}`, notes);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    setComments((prev) => [
      { id: `c${Date.now()}`, author: "Dra. Camila Andrade", initials: "CA", text: newComment, time: "agora", likes: 0 },
      ...prev,
    ]);
    setNewComment("");
    toast.success("Comentário publicado.");
  };

  // Simulate player progress
  React.useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return p + 0.5;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!course || !lesson) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <BookOpen className="h-12 w-12 text-muted/40" />
        <p className="mt-3 font-serif text-lg font-medium">Aula não encontrada</p>
        <Link href="/cursos">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="h-4 w-4" /> Voltar
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-up space-y-6">
      {/* Back */}
      <Link
        href={`/cursos/${courseId}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Voltar ao curso
      </Link>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-4">
        {/* Main content */}
        <div className="xl:col-span-3 space-y-6">
          {/* Video player */}
          <div className="overflow-hidden rounded-2xl border border-border bg-black">
            <div className="relative aspect-video flex items-center justify-center"
              style={{
                backgroundImage: `linear-gradient(135deg, ${course.gradient[0]}, ${course.gradient[1]})`,
              }}
            >
              <div className="absolute inset-0 lx-grid-pattern opacity-20" />
              {/* Play button */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-navy shadow-xl transition-transform hover:scale-110 active:scale-95"
              >
                {isPlaying ? (
                  <Pause className="h-7 w-7 fill-current" />
                ) : (
                  <Play className="h-7 w-7 translate-x-0.5 fill-current" />
                )}
              </button>
              {/* Title overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                <p className="text-xs text-white/70">{currentModule?.title}</p>
                <p className="text-sm font-medium">{lesson.title}</p>
              </div>
            </div>
            {/* Progress bar */}
            <div className="h-1 bg-gray-800">
              <div
                className="h-full bg-emerald transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Content tabs */}
          <Card>
            <CardHeader>
              <div className="flex gap-1 overflow-x-auto rounded-xl bg-surface-2 p-1">
                {playerTabs.map((t, i) => (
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
              {/* Tab: Aula */}
              {activeTab === 0 && (
                <div className="space-y-3 text-sm leading-relaxed text-muted">
                  <h3 className="font-serif text-base font-semibold text-foreground">
                    {lesson.title}
                  </h3>
                  <p>
                    Nesta aula, abordamos os aspectos práticos e legais relacionados ao tema,
                    com exemplos reais e orientações para aplicação em casos concretos de
                    regularização fundiária e direito imobiliário.
                  </p>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {lesson.duration}
                    </span>
                    <Badge tone={lesson.status === "concluida" ? "success" : "info"}>
                      {lesson.status === "concluida" ? "Concluída" : "Em andamento"}
                    </Badge>
                  </div>
                </div>
              )}

              {/* Tab: PDF */}
              {activeTab === 1 && (
                <div className="space-y-4">
                  {lesson.hasPdf ? (
                    <div className="flex items-center justify-between rounded-xl border border-border p-4">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-danger" />
                        <div>
                          <p className="text-sm font-medium">Material de apoio — {lesson.title}</p>
                          <p className="text-xs text-muted">PDF · 2.4 MB</p>
                        </div>
                      </div>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => toast.success("Download registrado e marcado com sua watermark.")}
                      >
                        <Download className="h-4 w-4" /> Baixar PDF
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-8 text-center">
                      <FileText className="h-10 w-10 text-muted/40" />
                      <p className="mt-2 text-sm text-muted">
                        Esta aula não possui PDF anexo.
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Tab: Materiais */}
              {activeTab === 2 && (
                <div className="flex flex-col items-center py-8 text-center">
                  <BookOpen className="h-10 w-10 text-muted/40" />
                  <p className="mt-2 text-sm text-muted">
                    Materiais complementares estarão disponíveis em breve.
                  </p>
                </div>
              )}

              {/* Tab: Observações */}
              {activeTab === 3 && (
                <div className="space-y-3">
                  <textarea
                    className="w-full rounded-xl border border-border bg-surface-2 p-3 text-sm outline-none transition-colors focus:border-emerald focus:ring-1 focus:ring-emerald/30"
                    rows={6}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Escreva suas observações sobre esta aula..."
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted">
                      {saved ? (
                        <span className="flex items-center gap-1 text-emerald-600">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Salvo ✓
                        </span>
                      ) : (
                        "As observações são salvas localmente."
                      )}
                    </span>
                    <Button size="sm" onClick={saveNotes}>
                      <Save className="h-4 w-4" /> Salvar
                    </Button>
                  </div>
                </div>
              )}

              {/* Tab: Comunidade */}
              {activeTab === 4 && (
                <div className="space-y-4">
                  {/* New comment */}
                  <div className="flex gap-3">
                    <Avatar initials="CA" seed="Camila Andrade" size="sm" />
                    <div className="flex-1">
                      <textarea
                        className="w-full rounded-xl border border-border bg-surface-2 p-3 text-sm outline-none transition-colors focus:border-emerald focus:ring-1 focus:ring-emerald/30"
                        rows={2}
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Escreva um comentário..."
                      />
                      <Button size="sm" className="mt-2" onClick={addComment}>
                        <MessageSquare className="h-4 w-4" /> Comentar
                      </Button>
                    </div>
                  </div>

                  {/* Comments list */}
                  <div className="space-y-3">
                    {comments.map((c) => (
                      <div
                        key={c.id}
                        className="flex gap-3 rounded-xl border border-border p-3"
                      >
                        <Avatar initials={c.initials} seed={c.author} size="sm" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{c.author}</span>
                            <span className="text-xs text-muted">{c.time}</span>
                          </div>
                          <p className="mt-1 text-sm text-muted">{c.text}</p>
                          <button className="mt-2 flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors">
                            <ThumbsUp className="h-3 w-3" /> {c.likes}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            {prevLesson ? (
              <Link href={`/cursos/${courseId}/aula/${prevLesson.id}`}>
                <Button variant="outline" size="sm">
                  <ChevronLeft className="h-4 w-4" /> Anterior
                </Button>
              </Link>
            ) : <div />}
            {nextLesson ? (
              <Link href={`/cursos/${courseId}/aula/${nextLesson.id}`}>
                <Button size="sm">
                  Próxima <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : <div />}
          </div>
        </div>

        {/* Sidebar — Lesson list */}
        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="text-sm">{currentModule?.title ?? "Módulo"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 p-3">
              {(currentModule?.lessons ?? []).map((l) => {
                const { Icon, cls } = lessonStatusIcon[l.status];
                const isCurrent = l.id === aulaId;
                return (
                  <Link
                    key={l.id}
                    href={l.status !== "bloqueada" ? `/cursos/${courseId}/aula/${l.id}` : "#"}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                      isCurrent
                        ? "bg-emerald/10 font-medium text-emerald-600"
                        : l.status === "bloqueada"
                        ? "cursor-not-allowed opacity-50"
                        : "hover:bg-surface-2"
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${cls}`} />
                    <span className="flex-1 truncate text-xs">{l.title}</span>
                    <span className="text-[10px] text-muted">{l.duration}</span>
                  </Link>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
