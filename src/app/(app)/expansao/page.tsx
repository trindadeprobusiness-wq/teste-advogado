"use client";

import * as React from "react";
import {
  Rocket,
  Building2,
  Users2,
  Layers,
  CreditCard,
  Key,
  ShoppingBag,
  Palette,
  TrendingUp,
  Scale,
  X,
  Mail,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { StatCard } from "@/components/ui/stat-card";
import { formatBRL } from "@/lib/utils";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

/* ── Capacity cards ──────────────────────────────────────────────── */
const capabilities = [
  { icon: Palette, title: "White Label", description: "Sua marca, sua identidade. Personalize logo, cores e domínio para oferecer a plataforma como se fosse sua." },
  { icon: Users2, title: "Multiusuários", description: "Gerencie equipes com permissões granulares. Cada advogado do escritório com seu próprio acesso." },
  { icon: Building2, title: "Multiempresas", description: "Atenda múltiplos escritórios em uma única instância. Isolamento total de dados e configurações." },
  { icon: CreditCard, title: "Assinaturas (MRR)", description: "Monetize com planos recorrentes. Dashboard de receita, churn e LTV integrados." },
  { icon: Key, title: "Licenciamento", description: "Licencie módulos individualmente. Venda cursos, contratos ou a IA separadamente." },
  { icon: ShoppingBag, title: "Marketplace Jurídico", description: "Permita que advogados publiquem e vendam seus próprios modelos, cursos e materiais." },
];

/* ── Projected metrics ───────────────────────────────────────────── */
const projectedData = [
  { mes: "Jul", mrr: 12000, tenants: 8, licenciamento: 4500 },
  { mes: "Ago", mrr: 18000, tenants: 14, licenciamento: 7200 },
  { mes: "Set", mrr: 24000, tenants: 22, licenciamento: 11000 },
  { mes: "Out", mrr: 35000, tenants: 31, licenciamento: 16800 },
  { mes: "Nov", mrr: 48000, tenants: 42, licenciamento: 22500 },
  { mes: "Dez", mrr: 62000, tenants: 55, licenciamento: 29000 },
];

export default function ExpansaoPage() {
  const [contactModal, setContactModal] = React.useState(false);

  return (
    <div className="animate-fade-up space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-navy-700 p-8 sm:p-12 text-white">
        <div className="absolute inset-0 lx-grid-pattern opacity-10" />
        <div className="relative max-w-2xl space-y-4">
          <Badge tone="gold" className="border-gold/30 bg-gold/15 text-gold">
            <Rocket className="h-3 w-3" /> Visão de Futuro
          </Badge>
          <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            LEXTERRA além do seu escritório
          </h1>
          <p className="text-base text-white/75 leading-relaxed">
            A plataforma que você usa hoje pode se transformar em um produto SaaS completo.
            Ofereça a mesma experiência premium para outros escritórios, gere receita recorrente
            e escale sua operação jurídica.
          </p>
        </div>
      </div>

      {/* Capabilities grid */}
      <SectionHeader
        title="Capacidades SaaS"
        description="Recursos que estão no roadmap para transformar a LEXTERRA em uma plataforma multi-tenant."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((cap) => (
          <Card
            key={cap.title}
            className="group transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 text-emerald-600 transition-transform group-hover:scale-110">
                  <cap.icon className="h-5 w-5" />
                </span>
                <Badge tone="gold">Roadmap</Badge>
              </div>
              <h3 className="font-serif text-base font-semibold">{cap.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {cap.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* White Label preview */}
      <Card>
        <CardHeader>
          <CardTitle>Preview: White Label</CardTitle>
          <p className="text-xs text-muted">
            A mesma plataforma com a identidade do seu cliente.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Original */}
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="flex items-center gap-2 bg-sidebar p-3">
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white text-xs"
                  style={{ backgroundImage: "linear-gradient(135deg,#0E8C6A,#0B1B33)" }}
                >
                  <Scale className="h-4 w-4" />
                </span>
                <span className="font-serif text-sm font-semibold text-white">LEXTERRA</span>
              </div>
              <div className="bg-background p-3 space-y-2">
                <div className="h-2 w-3/4 rounded bg-emerald/20" />
                <div className="h-1.5 w-full rounded bg-border" />
                <div className="h-1.5 w-5/6 rounded bg-border" />
              </div>
            </div>
            {/* White-labeled */}
            <div className="rounded-xl border border-border overflow-hidden">
              <div className="flex items-center gap-2 p-3" style={{ background: "#1a1a2e" }}>
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white text-xs font-bold"
                  style={{ backgroundImage: "linear-gradient(135deg,#e94560,#1a1a2e)" }}
                >
                  MF
                </span>
                <span className="font-serif text-sm font-semibold text-white">MOTTA & FILHO</span>
              </div>
              <div className="bg-background p-3 space-y-2">
                <div className="h-2 w-3/4 rounded" style={{ background: "rgba(233,69,96,0.2)" }} />
                <div className="h-1.5 w-full rounded bg-border" />
                <div className="h-1.5 w-5/6 rounded bg-border" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projected metrics */}
      <SectionHeader
        title="Métricas Projetadas"
        description="Estimativa de crescimento nos próximos 6 meses."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="MRR projetado (Dez)"
          value={62000}
          prefix="R$"
          icon={<TrendingUp className="h-5 w-5" />}
          accent="emerald"
        />
        <StatCard
          label="Tenants projetados"
          value={55}
          suffix=" escritórios"
          icon={<Building2 className="h-5 w-5" />}
          accent="info"
        />
        <StatCard
          label="Receita licenciamento"
          value={29000}
          prefix="R$"
          icon={<Key className="h-5 w-5" />}
          accent="gold"
        />
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Projeção de Receita</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectedData}>
                <defs>
                  <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-emerald)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--color-emerald)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="licGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-gold)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--color-gold)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "var(--muted)" }} />
                <YAxis tick={{ fontSize: 12, fill: "var(--muted)" }} />
                <Tooltip
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    fontSize: 13,
                  }}
                  formatter={(v) => formatBRL(Number(v ?? 0))}
                />
                <Area
                  type="monotone"
                  dataKey="mrr"
                  name="MRR"
                  stroke="var(--color-emerald)"
                  fill="url(#mrrGrad)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="licenciamento"
                  name="Licenciamento"
                  stroke="var(--color-gold)"
                  fill="url(#licGrad)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-gold to-gold-600 p-8 text-center text-navy">
        <h2 className="font-serif text-2xl font-semibold">
          Quero levar a LEXTERRA ao próximo nível
        </h2>
        <p className="mt-2 text-sm text-navy/70">
          Entre em contato e descubra como transformar sua plataforma em um produto SaaS.
        </p>
        <Button
          className="mt-4 bg-navy text-white hover:bg-navy-700"
          onClick={() => setContactModal(true)}
        >
          <Mail className="h-4 w-4" /> Falar com a equipe <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Contact modal */}
      {contactModal && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setContactModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle>Entre em contato</CardTitle>
                <Button size="icon" variant="ghost" onClick={() => setContactModal(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted">Nome</label>
                  <input className="w-full rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-emerald" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted">E-mail</label>
                  <input className="w-full rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-emerald" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted">Mensagem</label>
                  <textarea className="w-full rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm outline-none focus:border-emerald" rows={3} />
                </div>
                <Button className="w-full" variant="gold" onClick={() => { setContactModal(false); }}>
                  Enviar mensagem
                </Button>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
