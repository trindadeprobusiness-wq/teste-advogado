"use client";

import * as React from "react";
import {
  User,
  Building,
  Mail,
  Shield,
  Crown,
  Check,
  Bell,
  BellOff,
  Moon,
  Sun,
  BarChart3,
  GraduationCap,
  FileSignature,
  Sparkles,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { ProgressBar } from "@/components/ui/progress";
import { SectionHeader } from "@/components/ui/section-header";
import { user, stats } from "@/lib/mock";
import { useTheme } from "next-themes";
import { toast } from "sonner";

const planBenefits = [
  "Acesso a todos os cursos e módulos",
  "Gerador de contratos ilimitado",
  "IA Jurídica com respostas avançadas",
  "Biblioteca completa com downloads",
  "Painel de Segurança & Anti-Fraude",
  "Watermark forense em todos os PDFs",
  "Suporte prioritário",
];

export default function ContaPage() {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = React.useState(true);
  const [emailUpdates, setEmailUpdates] = React.useState(true);

  return (
    <div className="animate-fade-up space-y-8">
      <SectionHeader
        title="Minha Conta"
        description="Gerencie seus dados, plano e preferências."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left — Profile + Plan */}
        <div className="space-y-6 lg:col-span-2">
          {/* Profile card */}
          <Card>
            <CardHeader>
              <CardTitle>Dados do Escritório</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <Avatar initials={user.initials} seed={user.name} size="lg" />
                <div className="flex-1 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-muted">Nome</label>
                      <p className="text-sm font-medium">{user.name}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted">OAB</label>
                      <p className="text-sm font-medium">{user.oab}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted">Escritório</label>
                      <p className="text-sm font-medium">{user.office}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted">E-mail</label>
                      <p className="text-sm font-medium">{user.email}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted">Função</label>
                      <p className="text-sm font-medium">{user.role}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted">Membro desde</label>
                      <p className="text-sm font-medium">{user.memberSince}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => toast.success("Dados atualizados com sucesso.")}>
                    Editar dados
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Plan card */}
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-gold/10 to-gold/5 border-b border-gold/20 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-gold-600">
                  <Crown className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg font-semibold">Plano Pro</h3>
                    <Badge tone="gold" className="uppercase text-[10px] font-bold tracking-wider">
                      Ativo
                    </Badge>
                  </div>
                  <p className="text-xs text-muted">Acesso completo a todas as funcionalidades</p>
                </div>
              </div>
            </div>
            <CardContent className="p-5">
              <div className="space-y-2">
                {planBenefits.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
              <Button variant="gold" className="mt-4" onClick={() => toast.success("Redirecionando para gerenciamento de assinatura...")}>
                Gerenciar assinatura
              </Button>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Preferências</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Theme */}
              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div className="flex items-center gap-3">
                  {theme === "dark" ? (
                    <Moon className="h-5 w-5 text-muted" />
                  ) : (
                    <Sun className="h-5 w-5 text-gold" />
                  )}
                  <div>
                    <p className="text-sm font-medium">Tema</p>
                    <p className="text-xs text-muted">
                      {theme === "dark" ? "Modo escuro" : "Modo claro"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    theme === "dark" ? "bg-emerald" : "bg-border"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      theme === "dark" ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Notifications */}
              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div className="flex items-center gap-3">
                  {notifications ? (
                    <Bell className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <BellOff className="h-5 w-5 text-muted" />
                  )}
                  <div>
                    <p className="text-sm font-medium">Notificações</p>
                    <p className="text-xs text-muted">Receber alertas no navegador</p>
                  </div>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    notifications ? "bg-emerald" : "bg-border"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      notifications ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>

              {/* Email updates */}
              <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-info" />
                  <div>
                    <p className="text-sm font-medium">E-mails de atualização</p>
                    <p className="text-xs text-muted">Receber novidades por e-mail</p>
                  </div>
                </div>
                <button
                  onClick={() => setEmailUpdates(!emailUpdates)}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    emailUpdates ? "bg-emerald" : "bg-border"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      emailUpdates ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right — Usage summary */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-muted" />
                Resumo de Uso
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-emerald-600" />
                    Progresso geral
                  </span>
                  <span className="font-medium">{stats.overallProgress}%</span>
                </div>
                <ProgressBar value={stats.overallProgress} />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-border p-3">
                  <span className="flex items-center gap-2 text-sm">
                    <GraduationCap className="h-4 w-4 text-info" />
                    Cursos iniciados
                  </span>
                  <span className="text-sm font-semibold">
                    {stats.coursesStarted}/{stats.coursesTotal}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border p-3">
                  <span className="flex items-center gap-2 text-sm">
                    <Download className="h-4 w-4 text-gold" />
                    Materiais acessados
                  </span>
                  <span className="text-sm font-semibold">{stats.materialsAccessed}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border p-3">
                  <span className="flex items-center gap-2 text-sm">
                    <FileSignature className="h-4 w-4 text-emerald-600" />
                    Contratos gerados
                  </span>
                  <span className="text-sm font-semibold">{stats.contractsGenerated}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border p-3">
                  <span className="flex items-center gap-2 text-sm">
                    <Sparkles className="h-4 w-4 text-emerald" />
                    Consultas à IA
                  </span>
                  <span className="text-sm font-semibold">47</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-muted" />
                Segurança
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted">Autenticação</span>
                <Badge tone="success">Ativa</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">2FA</span>
                <Badge tone="warning">Não configurado</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted">Último login</span>
                <span className="text-muted">Hoje, 14:32</span>
              </div>
              <Button variant="outline" size="sm" className="mt-2 w-full">
                Configurar 2FA
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
