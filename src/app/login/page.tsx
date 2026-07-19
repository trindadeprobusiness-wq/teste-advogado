"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Scale,
  Mail,
  Lock,
  Loader2,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSessionTimer } from "@/lib/session-timer-context";

const PROOFS = [
  { value: "+2.400", label: "advogados na plataforma" },
  { value: "98%", label: "de aprovação dos alunos" },
  { value: "Lei 13.465/17", label: "conteúdo sempre atualizado" },
];

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const { start } = useSessionTimer();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    start(); // Start the 60-second session timer
    setTimeout(() => router.push("/"), 850);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left — brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-navy p-12 text-white lg:flex">
        <div className="absolute inset-0 lx-grid-pattern opacity-30" />
        <div
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(circle,#0E8C6A,transparent 70%)" }}
        />
        <div className="relative flex items-center gap-3">
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ backgroundImage: "linear-gradient(135deg,#0E8C6A,#0B1B33)" }}
          >
            <Scale className="h-6 w-6" />
          </span>
          <span className="font-serif text-2xl font-semibold tracking-tight">
            LEXTERRA
          </span>
        </div>

        <div className="relative max-w-md">
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight">
            Inteligência jurídica para regularização fundiária.
          </h1>
          <p className="mt-4 text-sidebar-foreground/80">
            Cursos, contratos inteligentes, biblioteca e uma IA jurídica — tudo
            em uma plataforma premium feita para o seu escritório.
          </p>
        </div>

        <div className="relative flex gap-8">
          {PROOFS.map((p) => (
            <div key={p.label}>
              <div className="font-serif text-2xl font-semibold text-gold">
                {p.value}
              </div>
              <div className="mt-1 max-w-[8rem] text-xs text-sidebar-foreground/70">
                {p.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right — login card */}
      <div className="flex items-center justify-center bg-background p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white"
              style={{ backgroundImage: "linear-gradient(135deg,#0E8C6A,#0B1B33)" }}
            >
              <Scale className="h-5 w-5" />
            </span>
            <span className="font-serif text-xl font-semibold">LEXTERRA</span>
          </div>

          <h2 className="font-serif text-2xl font-semibold tracking-tight">
            Bem-vinda de volta
          </h2>
          <p className="mt-1 text-sm text-muted">
            Acesse a plataforma para continuar seus estudos.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">E-mail</label>
              <div className="flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-3 focus-within:ring-2 focus-within:ring-emerald/30">
                <Mail className="h-4 w-4 text-muted" />
                <input
                  type="email"
                  defaultValue="camila@andrade.adv.br"
                  className="flex-1 bg-transparent text-sm outline-none"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Senha</label>
                <a className="text-xs text-emerald-600 hover:underline" href="#">
                  Esqueci minha senha
                </a>
              </div>
              <div className="flex h-11 items-center gap-2 rounded-xl border border-border bg-surface px-3 focus-within:ring-2 focus-within:ring-emerald/30">
                <Lock className="h-4 w-4 text-muted" />
                <input
                  type="password"
                  defaultValue="demo-lexterra"
                  className="flex-1 bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full justify-center"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Entrando…
                </>
              ) : (
                <>
                  Entrar na plataforma <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>

            <button
              type="button"
              onClick={submit}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface text-sm font-medium transition-colors hover:bg-surface-2"
            >
              <BadgeCheck className="h-4 w-4 text-emerald-600" /> Entrar com OAB
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-muted">
            Ambiente de demonstração — dados fictícios.
          </p>
        </div>
      </div>
    </div>
  );
}
