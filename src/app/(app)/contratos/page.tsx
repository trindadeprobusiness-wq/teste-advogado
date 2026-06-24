"use client";

import * as React from "react";
import {
  FileSignature,
  ChevronRight,
  ChevronLeft,
  Check,
  FileText,
  Download,
  History,
  PenLine,
  X,
  Sparkles,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { SectionHeader } from "@/components/ui/section-header";
import { formatBRL } from "@/lib/utils";
import { toast } from "sonner";

/* ── Contract templates ─────────────────────────────────────────── */
const contractTemplates = [
  { id: "cessao", name: "Cessão de Direitos Possessórios", icon: "📝" },
  { id: "compra-venda", name: "Compra e Venda de Imóvel Urbano", icon: "🏠" },
  { id: "procuracao", name: "Procuração Ad Judicia et Extra", icon: "⚖️" },
  { id: "requerimento", name: "Requerimento de REURB", icon: "📋" },
];

const clausulasOptions = [
  "Confidencialidade",
  "Multa rescisória",
  "Arras confirmatórias",
  "Tolerância de 30 dias",
  "Cláusula penal",
  "Foro eleito",
];

const stepLabels = ["Partes", "Objeto", "Condições", "Cláusulas"];

/* ── Sample data for auto-fill ───────────────────────────────────── */
const sampleData = {
  outorgante: "Joaquim Pereira da Silva",
  outorganteCpf: "123.456.789-00",
  outorganteRg: "12.345.678-9",
  outorganteNacionalidade: "Brasileiro",
  outorganteEstadoCivil: "Casado",
  outorganteEndereco: "Rua das Acácias, 245 — Campinas/SP",
  outorgado: "Maria de Lourdes Santos",
  outorgadoCpf: "987.654.321-00",
  outorgadoRg: "98.765.432-1",
  outorgadoNacionalidade: "Brasileira",
  outorgadoEstadoCivil: "Solteira",
  outorgadoEndereco: "Av. Brasil, 1102, apt. 42 — Campinas/SP",
  descricao: "Imóvel urbano situado na Rua das Acácias, 245, bairro Jardim das Flores, Campinas/SP, com área de 250m².",
  matricula: "12.345",
  area: "250 m²",
  cep: "13090-000",
  cidade: "Campinas/SP",
  valor: "185000",
  formaPagamento: "À vista, mediante transferência bancária.",
  prazo: "30 dias após assinatura",
  foro: "Comarca de Campinas/SP",
  clausulas: ["Confidencialidade", "Multa rescisória", "Arras confirmatórias"],
  clausulaLivre: "",
};

const emptyData = {
  outorgante: "", outorganteCpf: "", outorganteRg: "", outorganteNacionalidade: "",
  outorganteEstadoCivil: "", outorganteEndereco: "", outorgado: "", outorgadoCpf: "",
  outorgadoRg: "", outorgadoNacionalidade: "", outorgadoEstadoCivil: "", outorgadoEndereco: "",
  descricao: "", matricula: "", area: "", cep: "", cidade: "",
  valor: "", formaPagamento: "", prazo: "", foro: "",
  clausulas: [] as string[], clausulaLivre: "",
};

/* ── Version history mock ─────────────────────────────────────────── */
const versionHistory = [
  { v: 3, author: "Dra. Camila Andrade", date: "23/06/2026 14:32", note: "Cláusula de multa ajustada" },
  { v: 2, author: "Dra. Camila Andrade", date: "22/06/2026 09:10", note: "Dados do outorgado atualizados" },
  { v: 1, author: "Dra. Camila Andrade", date: "21/06/2026 16:45", note: "Versão inicial gerada" },
];

/* ── Signatories ──────────────────────────────────────────────────── */
type Signatory = { name: string; role: string; signed: boolean; timestamp?: string };

export default function ContratosPage() {
  const [selectedTemplate, setSelectedTemplate] = React.useState(contractTemplates[0]);
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState(emptyData);
  const [signModal, setSignModal] = React.useState(false);
  const [historyDrawer, setHistoryDrawer] = React.useState(false);
  const [signatories, setSignatories] = React.useState<Signatory[]>([
    { name: "", role: "Outorgante", signed: false },
    { name: "", role: "Outorgado", signed: false },
    { name: "", role: "Testemunha 1", signed: false },
  ]);

  // Update signatory names when form changes
  React.useEffect(() => {
    setSignatories((prev) => prev.map((s, i) => {
      if (i === 0) return { ...s, name: form.outorgante || "Outorgante" };
      if (i === 1) return { ...s, name: form.outorgado || "Outorgado" };
      return s;
    }));
  }, [form.outorgante, form.outorgado]);

  const updateField = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const toggleClausula = (c: string) =>
    setForm((prev) => ({
      ...prev,
      clausulas: prev.clausulas.includes(c)
        ? prev.clausulas.filter((x) => x !== c)
        : [...prev.clausulas, c],
    }));

  const fillSample = () => {
    setForm(sampleData);
    toast.success("Dados de exemplo preenchidos.");
  };

  const handleSign = (idx: number) => {
    setSignatories((prev) =>
      prev.map((s, i) =>
        i === idx
          ? { ...s, signed: true, timestamp: new Date().toLocaleString("pt-BR") }
          : s
      )
    );
    toast.success(`${signatories[idx].role} assinou digitalmente.`);
  };

  const handleExport = () => {
    window.print();
    toast.success("Contrato gerado e versionado (v3). Marca d'água e log de auditoria aplicados.");
  };

  /* ── Input helper ─────────────────────────────────────────────── */
  const Input = ({ label, field, placeholder }: { label: string; field: string; placeholder?: string }) => (
    <div>
      <label className="mb-1 block text-xs font-medium text-muted">{label}</label>
      <input
        type="text"
        className="w-full rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm outline-none transition-colors focus:border-emerald focus:ring-1 focus:ring-emerald/30"
        value={(form as Record<string, string | string[]>)[field] as string}
        onChange={(e) => updateField(field, e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );

  return (
    <div className="animate-fade-up space-y-6">
      {/* Header */}
      <SectionHeader
        title="Gerador de Contratos Inteligente"
        description="Selecione um modelo, preencha os dados e visualize o contrato em tempo real."
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setHistoryDrawer(true)}>
              <History className="h-4 w-4" /> Histórico
            </Button>
            <Button variant="gold" size="sm" onClick={() => setSignModal(true)}>
              <PenLine className="h-4 w-4" /> Assinatura Digital
            </Button>
          </div>
        }
      />

      {/* Template selector */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {contractTemplates.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelectedTemplate(t)}
            className={`rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
              selectedTemplate.id === t.id
                ? "border-emerald bg-emerald/5 shadow-sm"
                : "border-border bg-surface"
            }`}
          >
            <span className="text-2xl">{t.icon}</span>
            <p className="mt-2 text-sm font-medium leading-tight">{t.name}</p>
          </button>
        ))}
      </div>

      {/* Two columns: form + preview */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* LEFT — Stepper Form */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Preencher dados</CardTitle>
              <p className="mt-0.5 text-xs text-muted">Passo {step + 1} de 4 — {stepLabels[step]}</p>
            </div>
            <Button variant="ghost" size="sm" onClick={fillSample}>
              <Sparkles className="h-4 w-4" /> Exemplo
            </Button>
          </CardHeader>
          <CardContent>
            {/* Step indicator */}
            <div className="mb-6 flex items-center gap-2">
              {stepLabels.map((s, i) => (
                <React.Fragment key={i}>
                  <button
                    onClick={() => setStep(i)}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-all ${
                      i <= step
                        ? "bg-emerald text-white"
                        : "bg-surface-2 text-muted"
                    }`}
                  >
                    {i < step ? <Check className="h-4 w-4" /> : i + 1}
                  </button>
                  {i < 3 && (
                    <div
                      className={`h-0.5 flex-1 rounded-full transition-colors ${
                        i < step ? "bg-emerald" : "bg-border"
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Step content */}
            <div className="space-y-4">
              {step === 0 && (
                <>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Outorgante / Cedente</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input label="Nome completo" field="outorgante" />
                    <Input label="CPF" field="outorganteCpf" placeholder="000.000.000-00" />
                    <Input label="RG" field="outorganteRg" />
                    <Input label="Nacionalidade" field="outorganteNacionalidade" />
                    <Input label="Estado civil" field="outorganteEstadoCivil" />
                    <Input label="Endereço" field="outorganteEndereco" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">Outorgado / Cessionário</p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input label="Nome completo" field="outorgado" />
                    <Input label="CPF" field="outorgadoCpf" placeholder="000.000.000-00" />
                    <Input label="RG" field="outorgadoRg" />
                    <Input label="Nacionalidade" field="outorgadoNacionalidade" />
                    <Input label="Estado civil" field="outorgadoEstadoCivil" />
                    <Input label="Endereço" field="outorgadoEndereco" />
                  </div>
                </>
              )}

              {step === 1 && (
                <div className="space-y-3">
                  <Input label="Descrição do imóvel / posse" field="descricao" />
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Input label="Matrícula" field="matricula" />
                    <Input label="Área" field="area" />
                    <Input label="CEP" field="cep" />
                    <Input label="Cidade / UF" field="cidade" />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <Input label="Valor (R$)" field="valor" placeholder="0" />
                  <Input label="Forma de pagamento" field="formaPagamento" />
                  <Input label="Prazo" field="prazo" />
                  <Input label="Foro" field="foro" />
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Cláusulas adicionais</p>
                  <div className="flex flex-wrap gap-2">
                    {clausulasOptions.map((c) => (
                      <button
                        key={c}
                        onClick={() => toggleClausula(c)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                          form.clausulas.includes(c)
                            ? "border-emerald bg-emerald/10 text-emerald-600"
                            : "border-border bg-surface-2 text-muted hover:border-emerald/40"
                        }`}
                      >
                        {form.clausulas.includes(c) && "✓ "}{c}
                      </button>
                    ))}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-muted">Cláusula livre</label>
                    <textarea
                      className="w-full rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm outline-none transition-colors focus:border-emerald focus:ring-1 focus:ring-emerald/30"
                      rows={3}
                      value={form.clausulaLivre}
                      onChange={(e) => updateField("clausulaLivre", e.target.value)}
                      placeholder="Digite cláusulas adicionais..."
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="mt-6 flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                disabled={step === 0}
                onClick={() => setStep((s) => s - 1)}
              >
                <ChevronLeft className="h-4 w-4" /> Anterior
              </Button>
              {step < 3 ? (
                <Button size="sm" onClick={() => setStep((s) => s + 1)}>
                  Próximo <ChevronRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button size="sm" variant="gold" onClick={handleExport}>
                  <Download className="h-4 w-4" /> Gerar contrato
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* RIGHT — Live A4 Preview */}
        <div className="print-area">
          <Card className="overflow-hidden">
            <CardHeader className="flex-row items-center justify-between print:hidden">
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-muted" />
                Preview do Documento
              </CardTitle>
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4" /> Exportar PDF
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative mx-auto bg-white p-8 text-gray-900 shadow-inner sm:p-12" style={{ maxWidth: 680, minHeight: 900, fontFamily: "Georgia, serif" }}>
                {/* Watermark */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                  <div
                    className="whitespace-nowrap text-xl font-bold uppercase tracking-[0.3em] text-gray-100"
                    style={{ transform: "rotate(-35deg)" }}
                  >
                    LEXTERRA • CONFIDENCIAL
                  </div>
                </div>

                {/* Document content */}
                <div className="relative z-10 space-y-6 text-sm leading-relaxed">
                  {/* Header */}
                  <div className="text-center">
                    <div className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                      LEXTERRA — Plataforma Jurídica
                    </div>
                    <h2 className="text-lg font-bold uppercase tracking-wide">
                      Instrumento Particular de {selectedTemplate.name}
                    </h2>
                  </div>

                  {/* Qualificação */}
                  <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                      Qualificação das Partes
                    </h3>
                    <p>
                      <strong>OUTORGANTE:</strong>{" "}
                      {form.outorgante || "______________________________"},{" "}
                      {form.outorganteNacionalidade || "nacionalidade"},{" "}
                      {form.outorganteEstadoCivil || "estado civil"}, portador do RG nº{" "}
                      {form.outorganteRg || "_____________"} e CPF nº{" "}
                      {form.outorganteCpf || "___.___.___-__"}, residente em{" "}
                      {form.outorganteEndereco || "____________________________"}.
                    </p>
                    <p className="mt-2">
                      <strong>OUTORGADO:</strong>{" "}
                      {form.outorgado || "______________________________"},{" "}
                      {form.outorgadoNacionalidade || "nacionalidade"},{" "}
                      {form.outorgadoEstadoCivil || "estado civil"}, portador do RG nº{" "}
                      {form.outorgadoRg || "_____________"} e CPF nº{" "}
                      {form.outorgadoCpf || "___.___.___-__"}, residente em{" "}
                      {form.outorgadoEndereco || "____________________________"}.
                    </p>
                  </div>

                  {/* Cláusulas */}
                  <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                      Cláusulas
                    </h3>
                    <p>
                      <strong>Cláusula 1ª — Do Objeto:</strong>{" "}
                      {form.descricao || "O presente instrumento tem por objeto a transferência de direitos sobre o imóvel descrito."}
                      {form.matricula && ` Matrícula nº ${form.matricula}.`}
                      {form.area && ` Área total: ${form.area}.`}
                    </p>
                    {form.valor && (
                      <p className="mt-2">
                        <strong>Cláusula 2ª — Do Valor e Pagamento:</strong>{" "}
                        O valor acordado é de {formatBRL(Number(form.valor) || 0)},{" "}
                        {form.formaPagamento || "na forma pactuada entre as partes"}.
                        {form.prazo && ` Prazo: ${form.prazo}.`}
                      </p>
                    )}
                    {form.clausulas.map((c, i) => (
                      <p key={c} className="mt-2">
                        <strong>Cláusula {(form.valor ? 3 : 2) + i}ª — {c}:</strong>{" "}
                        As partes concordam com os termos de {c.toLowerCase()} conforme legislação vigente e costumes do comércio jurídico.
                      </p>
                    ))}
                    {form.clausulaLivre && (
                      <p className="mt-2">
                        <strong>Cláusula Adicional:</strong> {form.clausulaLivre}
                      </p>
                    )}
                  </div>

                  {/* Foro */}
                  <div>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                      Foro
                    </h3>
                    <p>
                      Fica eleito o foro da{" "}
                      {form.foro || "Comarca competente"} para dirimir quaisquer questões oriundas deste instrumento.
                    </p>
                  </div>

                  {/* Local e data */}
                  <p className="text-right">
                    {form.cidade || "Local"}, 23 de junho de 2026.
                  </p>

                  {/* Assinaturas */}
                  <div className="mt-8 grid grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="mx-auto mb-1 h-px w-48 bg-gray-400" />
                      <p className="text-xs font-medium">{form.outorgante || "Outorgante"}</p>
                      <p className="text-[10px] text-gray-500">CPF: {form.outorganteCpf || "___.___.___-__"}</p>
                    </div>
                    <div className="text-center">
                      <div className="mx-auto mb-1 h-px w-48 bg-gray-400" />
                      <p className="text-xs font-medium">{form.outorgado || "Outorgado"}</p>
                      <p className="text-[10px] text-gray-500">CPF: {form.outorgadoCpf || "___.___.___-__"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ── Signature Modal ───────────────────────────────────────── */}
      {signModal && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setSignModal(false)} />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-md">
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle>Assinatura Digital</CardTitle>
                <Button size="icon" variant="ghost" onClick={() => setSignModal(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {signatories.map((s, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-between rounded-xl border p-3 ${
                      s.signed ? "border-emerald/30 bg-emerald/5" : "border-border"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar initials={s.name.split(" ").map(w => w[0]).join("").slice(0,2) || "??"} seed={s.name} size="sm" />
                      <div>
                        <p className="text-sm font-medium">{s.name || s.role}</p>
                        <p className="text-xs text-muted">{s.role}</p>
                      </div>
                    </div>
                    {s.signed ? (
                      <div className="text-right">
                        <Badge tone="success">✓ Assinado</Badge>
                        <p className="mt-0.5 text-[10px] text-muted">{s.timestamp}</p>
                      </div>
                    ) : (
                      <Button size="sm" onClick={() => handleSign(i)}>
                        Assinar
                      </Button>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {/* ── History Drawer ─────────────────────────────────────────── */}
      {historyDrawer && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={() => setHistoryDrawer(false)} />
          <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-border bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border p-5">
              <h2 className="font-serif text-lg font-semibold">Histórico de Versões</h2>
              <Button size="icon" variant="ghost" onClick={() => setHistoryDrawer(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <ol className="relative space-y-6 border-l-2 border-border pl-6">
                {versionHistory.map((v) => (
                  <li key={v.v} className="relative">
                    <span className="absolute -left-[31px] flex h-7 w-7 items-center justify-center rounded-full border-2 border-border bg-surface text-xs font-bold text-muted">
                      v{v.v}
                    </span>
                    <div className="rounded-xl border border-border p-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{v.note}</p>
                      </div>
                      <p className="mt-1 text-xs text-muted">
                        {v.author} · {v.date}
                      </p>
                      {v.v < 3 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="mt-2"
                          onClick={() => {
                            toast.success(`Versão v${v.v} restaurada.`);
                            setHistoryDrawer(false);
                          }}
                        >
                          Restaurar
                        </Button>
                      )}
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
