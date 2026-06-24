// ─────────────────────────────────────────────────────────────────────────────
// LEXTERRA — Tipos do domínio (demo). Todos os dados são fictícios.
// ─────────────────────────────────────────────────────────────────────────────

export type CourseStatus = "novo" | "em-andamento" | "concluido";
export type LessonStatus = "concluida" | "atual" | "bloqueada";
export type ContractStatus = "rascunho" | "em-revisao" | "assinado" | "gerado";
export type RiskLevel = "baixo" | "medio" | "alto";
export type DownloadStatus = "liberado" | "hold" | "bloqueado";

export interface User {
  name: string;
  firstName: string;
  role: string;
  oab: string;
  office: string;
  plan: "Pro" | "Essencial" | "Enterprise";
  initials: string;
  email: string;
  memberSince: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string; // mm:ss
  status: LessonStatus;
  hasPdf: boolean;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorInitials: string;
  category: string;
  level: "Introdutório" | "Intermediário" | "Avançado";
  modulesCount: number;
  lessonsCount: number;
  duration: string;
  rating: number;
  students: number;
  progress: number; // 0-100
  status: CourseStatus;
  gradient: [string, string];
  lastLesson?: string;
  modules?: CourseModule[];
}

export interface Contract {
  id: string;
  name: string;
  type: string;
  date: string; // dd/mm/aaaa
  status: ContractStatus;
  version: number;
}

export interface AiRecommendation {
  id: string;
  kind: "aula" | "modelo" | "ebook";
  title: string;
  reason: string;
}

export interface ActivityEvent {
  id: string;
  icon: "check" | "file" | "book" | "shield" | "play" | "robot";
  text: string;
  time: string;
}

export interface LibraryItem {
  id: string;
  title: string;
  category: string;
  fileType: "PDF" | "DOCX" | "XLSX";
  size: string;
  downloads: number;
  favorite: boolean;
  date: string;
}

export interface SecurityUser {
  id: string;
  name: string;
  initials: string;
  plan: string;
  risk: RiskLevel;
  download: DownloadStatus;
  holdDays?: number;
  city: string;
  device: string;
  lastSeen: string;
}

export interface AiSeed {
  id: string;
  question: string;
  answer: string;
  recommendations: AiRecommendation[];
}

export interface KpiSpark {
  id: string;
  spark: number[];
}
