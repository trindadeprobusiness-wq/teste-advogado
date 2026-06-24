"use client";

import * as React from "react";
import {
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
  Lock,
  Unlock,
  Eye,
  Download,
  Activity,
  AlertTriangle,
  X,
  Monitor,
  MapPin,
  Fingerprint,
  Clock,
  FileText,
  Play,
  Ban,
  ChevronRight,
  Stamp,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { SectionHeader } from "@/components/ui/section-header";
import { securityUsers, securityStats } from "@/lib/mock";
import { formatBRL } from "@/lib/utils";
import { toast } from "sonner";

/* ── risk colour mapping ────────────────────────────────────────────── */
const riskMeta = {
  baixo: { label: "Baixo", tone: "success" as const },
  medio: { label: "Médio", tone: "warning" as const },
  alto: { label: "Alto", tone: "danger" as const },
};

const dlStatusLabel: Record<string, React.ReactNode> = {
  liberado: (
    <span className="flex items-center gap-1.5 text-emerald-600">
      <Unlock className="h-3.5 w-3.5" /> Liberado
    </span>
  ),
  hold: null, // dynamic
  bloqueado: (
    <span className="flex items-center gap-1.5 text-danger">
      <Ban className="h-3.5 w-3.5" /> Bloqueado
    </span>
  ),
};

/* ── Forensic timeline mock ─────────────────────────────────────────── */
function getTimeline(userId: string) {
  const base = [
    { type: "login", text: "Login realizado", detail: "IP 189.34.72.101 · Guarulhos/SP · Windows · Chrome 126", time: "14:32", icon: Monitor, danger: false },
    { type: "aula", text: "Aula assistida — \"Requerimento e instauração\"", detail: "Tempo: 14:30 · Conclusão: 100%", time: "14:35", icon: Play, danger: false },
    { type: "view", text: "PDF visualizado — \"Material de apoio Módulo 2\"", detail: "Hash: a7f3c2…d9e1 · Watermark aplicada", time: "14:48", icon: Eye, danger: false },
    { type: "download", text: "Download — \"Material de apoio Módulo 2\"", detail: "Hash: a7f3c2…d9e1 · Watermark: OAB/SP 214.873 · Tamanho: 4.2 MB", time: "14:49", icon: Download, danger: false },
  ];
  if (userId === "u1" || userId === "u4") {
    base.push({
      type: "mass-download",
      text: "⚠️ Tentativa de download em massa — 14 arquivos em 3 minutos",
      detail: "Device fingerprint: 8bc1e0…3fa2 · Ação automática: hold aplicado · IP: 189.34.72.101",
      time: "14:52",
      icon: AlertTriangle,
      danger: true,
    });
  }
  return base;
}

/* ── City access data ───────────────────────────────────────────────── */
const cityAccess = [
  { city: "São Paulo/SP", count: 142 },
  { city: "Campinas/SP", count: 87 },
  { city: "Guarulhos/SP", count: 64 },
  { city: "Belo Horizonte/MG", count: 53 },
  { city: "Curitiba/PR", count: 41 },
  { city: "Rio de Janeiro/RJ", count: 38 },
];

/* ── Alerts ─────────────────────────────────────────────────────────── */
const alerts = [
  { id: "a1", text: "14 downloads em 3 min — conta jrocha_2 — ação automática: hold aplicado", time: "há 20 min", severity: "danger" as const },
  { id: "a2", text: "Login de dispositivo não reconhecido — João Rocha (Windows · Chrome, Guarulhos/SP)", time: "há 1 hora", severity: "warning" as const },
  { id: "a3", text: "3 tentativas de acesso com IP diferente em 15 min — Eduardo Santos", time: "há 3 horas", severity: "warning" as const },
];

export default function SegurancaPage() {
  const [drawerUser, setDrawerUser] = React.useState<string | null>(null);
  const [users, setUsers] = React.useState(securityUsers);

  const handleRelease = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, download: "liberado" as const, holdDays: undefined } : u))
    );
    toast.success("Download liberado para o usuário.");
  };

  const handleExtend = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, holdDays: (u.holdDays ?? 0) + 7 } : u
      )
    );
    toast.success("Hold estendido em +7 dias.");
  };

  const selectedUser = users.find((u) => u.id === drawerUser);
  const maxCity = Math.max(...cityAccess.map((c) => c.count));

  return (
    <div className="animate-fade-up space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          Segurança & Anti-Fraude
        </h1>
        <p className="mt-1 text-sm text-muted">
          Monitore acessos, proteja conteúdo e previna fraudes em tempo real.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Fraudes bloqueadas"
          value={securityStats.fraudBlocked}
          delta={securityStats.fraudBlockedDelta}
          icon={<ShieldX className="h-5 w-5" />}
          accent="emerald"
          spark={[8, 12, 15, 18, 20, 22, 24, 25, 27]}
        />
        <StatCard
          label="Reembolsos evitados"
          value={securityStats.refundsAvoided}
          prefix="R$\u00a0"
          icon={<ShieldCheck className="h-5 w-5" />}
          accent="gold"
          spark={[3200, 5100, 7000, 8400, 9600, 11200, 12800, 13500, 14200]}
        />
        <StatCard
          label="Downloads monitorados"
          value={securityStats.downloadsMonitored}
          icon={<Download className="h-5 w-5" />}
          accent="info"
          spark={[1200, 1600, 2000, 2400, 2800, 3100, 3400, 3700, 3982]}
        />
        <StatCard
          label="Score médio de confiança"
          value={securityStats.avgTrustScore}
          suffix="%"
          icon={<Shield className="h-5 w-5" />}
          accent="emerald"
          spark={[78, 80, 82, 83, 84, 85, 85, 86, 86]}
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Left — User control table */}
        <div className="space-y-6 xl:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Controle de Reembolso & Hold de Download</CardTitle>
              <p className="text-xs text-muted">
                Downloads ficam em hold durante a janela de reembolso (7 dias) e
                são liberados automaticamente após o período.
              </p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted">
                      <th className="px-3 py-2.5 font-medium">Usuário</th>
                      <th className="hidden px-3 py-2.5 font-medium md:table-cell">Plano</th>
                      <th className="px-3 py-2.5 font-medium">Risco</th>
                      <th className="px-3 py-2.5 font-medium">Download</th>
                      <th className="hidden px-3 py-2.5 font-medium lg:table-cell">Cidade</th>
                      <th className="px-3 py-2.5 font-medium text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr
                        key={u.id}
                        className="group border-b border-border last:border-0 transition-colors hover:bg-surface-2 cursor-pointer"
                        onClick={() => setDrawerUser(u.id)}
                      >
                        <td className="px-3 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar initials={u.initials} seed={u.name} size="sm" />
                            <div>
                              <div className="font-medium">{u.name}</div>
                              <div className="text-xs text-muted">{u.lastSeen}</div>
                            </div>
                          </div>
                        </td>
                        <td className="hidden px-3 py-3 md:table-cell">
                          <Badge tone={u.plan === "Pro" ? "gold" : "neutral"}>
                            {u.plan}
                          </Badge>
                        </td>
                        <td className="px-3 py-3">
                          <Badge tone={riskMeta[u.risk].tone} dot>
                            {riskMeta[u.risk].label}
                          </Badge>
                        </td>
                        <td className="px-3 py-3 text-sm">
                          {u.download === "hold" ? (
                            <span className="flex items-center gap-1.5 text-warning">
                              <Lock className="h-3.5 w-3.5" /> Em hold — libera em {u.holdDays}d
                            </span>
                          ) : (
                            dlStatusLabel[u.download]
                          )}
                        </td>
                        <td className="hidden px-3 py-3 text-muted lg:table-cell">
                          {u.city}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                            {u.download === "hold" && (
                              <>
                                <Button
                                  size="sm"
                                  variant="primary"
                                  onClick={() => handleRelease(u.id)}
                                >
                                  Liberar
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleExtend(u.id)}
                                >
                                  +7d
                                </Button>
                              </>
                            )}
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => setDrawerUser(u.id)}
                            >
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-warning" />
                Alertas de Comportamento Suspeito
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {alerts.map((a) => (
                <div
                  key={a.id}
                  className={`flex items-start gap-3 rounded-xl border p-3 transition-colors ${
                    a.severity === "danger"
                      ? "border-danger/30 bg-danger/5"
                      : "border-warning/30 bg-warning/5"
                  }`}
                >
                  <AlertTriangle
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      a.severity === "danger" ? "text-danger" : "text-warning"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{a.text}</p>
                    <p className="mt-0.5 text-xs text-muted">{a.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* City chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted" />
                Acessos por Cidade
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {cityAccess.map((c) => (
                <div key={c.city}>
                  <div className="flex items-center justify-between text-sm">
                    <span>{c.city}</span>
                    <span className="font-medium">{c.count}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-border/70">
                    <div
                      className="h-full rounded-full bg-emerald transition-all duration-700"
                      style={{ width: `${(c.count / maxCity) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Watermark card */}
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Stamp className="h-4 w-4 text-emerald-600" />
                Watermark Forense
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted">
                Todo PDF baixado na plataforma recebe automaticamente uma marca
                d'água invisível e visível com os dados do usuário, garantindo
                rastreabilidade total.
              </p>
              {/* Visual watermark preview */}
              <div className="relative overflow-hidden rounded-xl border border-border bg-white p-6">
                <div className="space-y-2">
                  <div className="h-2.5 w-3/4 rounded bg-gray-200" />
                  <div className="h-2 w-full rounded bg-gray-100" />
                  <div className="h-2 w-full rounded bg-gray-100" />
                  <div className="h-2 w-5/6 rounded bg-gray-100" />
                  <div className="mt-3 h-2.5 w-1/2 rounded bg-gray-200" />
                  <div className="h-2 w-full rounded bg-gray-100" />
                  <div className="h-2 w-3/4 rounded bg-gray-100" />
                </div>
                {/* Diagonal watermark */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <div
                    className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.25em] text-danger/15"
                    style={{ transform: "rotate(-35deg)" }}
                  >
                    CAMILA ANDRADE • OAB/SP 214.873 • 23/06/2026 14:49 • a7f3c2d9e1
                  </div>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-muted">
                <div className="flex items-center gap-2">
                  <Fingerprint className="h-3.5 w-3.5 text-emerald-600" />
                  Nome completo + OAB do usuário
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-emerald-600" />
                  Timestamp do download (UTC)
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-3.5 w-3.5 text-emerald-600" />
                  Hash SHA-256 do arquivo original
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ── Drawer: Forensic Timeline ──────────────────────────────── */}
      {drawerUser && selectedUser && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={() => setDrawerUser(null)}
          />
          <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl">
            {/* Drawer header */}
            <div className="flex items-center justify-between border-b border-border p-5">
              <div className="flex items-center gap-3">
                <Avatar
                  initials={selectedUser.initials}
                  seed={selectedUser.name}
                  size="lg"
                />
                <div>
                  <h2 className="font-serif text-lg font-semibold">
                    {selectedUser.name}
                  </h2>
                  <p className="text-xs text-muted">
                    {selectedUser.city} · {selectedUser.device}
                  </p>
                </div>
              </div>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setDrawerUser(null)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* User meta */}
            <div className="flex items-center gap-3 border-b border-border px-5 py-3">
              <Badge tone={riskMeta[selectedUser.risk].tone} dot>
                Score: {riskMeta[selectedUser.risk].label}
              </Badge>
              <Badge tone={selectedUser.plan === "Pro" ? "gold" : "neutral"}>
                {selectedUser.plan}
              </Badge>
            </div>

            {/* Timeline */}
            <div className="flex-1 overflow-y-auto p-5">
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
                Timeline Forense
              </h3>
              <ol className="relative space-y-6 border-l-2 border-border pl-6">
                {getTimeline(selectedUser.id).map((ev, i) => (
                  <li key={i} className="relative">
                    <span
                      className={`absolute -left-[31px] flex h-7 w-7 items-center justify-center rounded-full border-2 ${
                        ev.danger
                          ? "border-danger bg-danger/10 text-danger"
                          : "border-border bg-surface text-muted"
                      }`}
                    >
                      <ev.icon className="h-3.5 w-3.5" />
                    </span>
                    <div
                      className={`rounded-xl border p-3 ${
                        ev.danger
                          ? "border-danger/30 bg-danger/5"
                          : "border-border"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <p className={`text-sm font-medium ${ev.danger ? "text-danger" : ""}`}>
                          {ev.text}
                        </p>
                        <span className="shrink-0 text-xs text-muted">
                          {ev.time}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted">{ev.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
