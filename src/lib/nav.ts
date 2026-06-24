import {
  LayoutDashboard,
  GraduationCap,
  FileSignature,
  Sparkles,
  Library,
  ShieldCheck,
  Rocket,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export const NAV_MAIN: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Área de Membros", href: "/cursos", icon: GraduationCap },
  { label: "Gerador de Contratos", href: "/contratos", icon: FileSignature },
  { label: "IA Jurídica", href: "/assistente", icon: Sparkles, badge: "IA" },
  { label: "Biblioteca", href: "/biblioteca", icon: Library },
  { label: "Anti-Fraude", href: "/seguranca", icon: ShieldCheck },
  { label: "Expansão", href: "/expansao", icon: Rocket },
];

export const NAV_FOOTER: NavItem[] = [
  { label: "Configurações", href: "/conta", icon: Settings },
];
