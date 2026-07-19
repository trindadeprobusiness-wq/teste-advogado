"use client";

import * as React from "react";
import {
  Search,
  FileText,
  FileSpreadsheet,
  File,
  Star,
  Download,
  Eye,
  X,
  BookOpen,
  Filter,
  Lock,
  Timer,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/ui/section-header";
import { libraryItems } from "@/lib/mock";
import { toast } from "sonner";
import { useSessionTimer } from "@/lib/session-timer-context";
import { ScreenCaptureShield } from "@/components/ui/screen-capture-shield";

const categories = [
  "Todos",
  "Regularização Fundiária",
  "Interesse Social",
  "Direito Imobiliário",
  "Modelos & Petições",
  "Jurisprudência",
  "Cálculos",
];

const fileTypes = ["Todos", "PDF", "DOCX", "XLSX"];

const fileIcons: Record<string, { Icon: React.ElementType; cls: string }> = {
  PDF: { Icon: FileText, cls: "text-danger" },
  DOCX: { Icon: File, cls: "text-info" },
  XLSX: { Icon: FileSpreadsheet, cls: "text-emerald-600" },
};

export default function BibliotecaPage() {
  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState("Todos");
  const [fileType, setFileType] = React.useState("Todos");
  const [showFavOnly, setShowFavOnly] = React.useState(false);
  const [items, setItems] = React.useState(libraryItems);
  const [previewItem, setPreviewItem] = React.useState<string | null>(null);
  const { isLocked, display, remaining } = useSessionTimer();

  const toggleFavorite = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, favorite: !item.favorite } : item
      )
    );
  };

  const filtered = items.filter((item) => {
    const matchesSearch =
      !search || item.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      category === "Todos" || item.category === category;
    const matchesFileType =
      fileType === "Todos" || item.fileType === fileType;
    const matchesFav = !showFavOnly || item.favorite;
    return matchesSearch && matchesCategory && matchesFileType && matchesFav;
  });

  const favorites = items.filter((i) => i.favorite);
  const recent = [...items].sort(
    (a, b) => new Date(b.date.split("/").reverse().join("-")).getTime() - new Date(a.date.split("/").reverse().join("-")).getTime()
  ).slice(0, 3);

  const previewData = items.find((i) => i.id === previewItem);

  return (
    <div className="animate-fade-up space-y-8">
      {/* Header */}
      <SectionHeader
        title="Biblioteca Jurídica"
        description="Acesse modelos, manuais, jurisprudência e materiais de apoio."
      />

      {/* Search + Filters */}
      <div className="flex flex-col gap-4 lg:flex-row">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Buscar na biblioteca..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface-2 py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-emerald focus:ring-1 focus:ring-emerald/30"
          />
        </div>
        {/* File type filter */}
        <div className="flex items-center gap-2">
          {fileTypes.map((ft) => (
            <button
              key={ft}
              onClick={() => setFileType(ft)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                fileType === ft
                  ? "border-emerald bg-emerald/10 text-emerald-600"
                  : "border-border text-muted hover:border-emerald/40"
              }`}
            >
              {ft}
            </button>
          ))}
          <button
            onClick={() => setShowFavOnly(!showFavOnly)}
            className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
              showFavOnly
                ? "border-gold bg-gold/10 text-gold-600"
                : "border-border text-muted hover:border-gold/40"
            }`}
          >
            ⭐ Favoritos
          </button>
        </div>
      </div>

      {/* Category chips */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium transition-all ${
              category === cat
                ? "border-emerald bg-emerald/10 text-emerald-600"
                : "border-border bg-surface-2 text-muted hover:border-emerald/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Favorites section */}
      {!search && !showFavOnly && category === "Todos" && fileType === "Todos" && favorites.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-serif text-base font-semibold flex items-center gap-2">
            <Star className="h-4 w-4 fill-gold text-gold" /> Favoritos
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((item) => {
              const { Icon, cls } = fileIcons[item.fileType] ?? fileIcons.PDF;
              return (
                <Card
                  key={item.id}
                  className="group transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Icon className={`h-8 w-8 shrink-0 ${cls}`} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium leading-tight line-clamp-2">
                          {item.title}
                        </p>
                        <div className="mt-1 flex items-center gap-2">
                          <Badge tone="neutral">{item.category}</Badge>
                        </div>
                        <p className="mt-1 text-xs text-muted">
                          {item.fileType} · {item.size} · {item.downloads} downloads
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* Main grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <BookOpen className="h-12 w-12 text-muted/40" />
          <p className="mt-3 font-serif text-lg font-medium">
            Nenhum material encontrado
          </p>
          <p className="mt-1 text-sm text-muted">
            Tente ajustar os filtros ou buscar por outro termo.
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setSearch("");
              setCategory("Todos");
              setFileType("Todos");
              setShowFavOnly(false);
            }}
          >
            Limpar filtros
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const { Icon, cls } = fileIcons[item.fileType] ?? fileIcons.PDF;
            return (
              <Card
                key={item.id}
                className="group transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <Icon className={`h-10 w-10 shrink-0 ${cls}`} />
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className="transition-colors"
                    >
                      <Star
                        className={`h-5 w-5 transition-all ${
                          item.favorite
                            ? "fill-gold text-gold scale-110"
                            : "text-muted hover:text-gold"
                        }`}
                      />
                    </button>
                  </div>
                  <h3 className="mt-3 text-sm font-medium leading-tight line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-2">
                    <Badge tone="neutral">{item.category}</Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted">
                    {item.fileType} · {item.size} · {item.downloads.toLocaleString("pt-BR")} downloads
                  </p>
                  <p className="text-xs text-muted">{item.date}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setPreviewItem(item.id)}
                    >
                      <Eye className="h-3.5 w-3.5" /> Visualizar
                    </Button>
                    <Button
                      size="sm"
                      className={`flex-1 ${isLocked ? 'opacity-70' : ''}`}
                      disabled={isLocked}
                      onClick={() => {
                        if (isLocked) {
                          toast.error(`Downloads bloqueados! Aguarde ${display} para baixar.`);
                          return;
                        }
                        toast.success("Download registrado e marcado com watermark forense.");
                      }}
                    >
                      {isLocked ? (
                        <><Lock className="h-3.5 w-3.5" /> {display}</>
                      ) : (
                        <><Download className="h-3.5 w-3.5" /> Baixar</>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* ── Preview Modal ───────────────────────────────────────── */}
      {previewItem && previewData && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            onClick={() => setPreviewItem(null)}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg max-h-[80vh] flex flex-col">
              <CardHeader className="flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-danger" />
                  {previewData.title}
                </CardTitle>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setPreviewItem(null)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto">
                {/* Simulated preview — protected from screen capture */}
                <ScreenCaptureShield className="rounded-xl overflow-hidden">
                  <div className="space-y-4 rounded-xl border border-border bg-white p-6 text-gray-800">
                    <div className="text-center">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">
                        LEXTERRA — Biblioteca Jurídica
                      </p>
                      <h3 className="mt-1 text-sm font-bold">{previewData.title}</h3>
                    </div>
                    <div className="space-y-2 text-xs leading-relaxed text-gray-600">
                      <div className="h-2 w-full rounded bg-gray-100" />
                      <div className="h-2 w-5/6 rounded bg-gray-100" />
                      <div className="h-2 w-full rounded bg-gray-100" />
                      <div className="h-2 w-3/4 rounded bg-gray-100" />
                      <div className="mt-3 h-2.5 w-1/3 rounded bg-gray-200" />
                      <div className="h-2 w-full rounded bg-gray-100" />
                      <div className="h-2 w-full rounded bg-gray-100" />
                      <div className="h-2 w-2/3 rounded bg-gray-100" />
                    </div>
                    <div className="pointer-events-none text-center text-[9px] text-gray-300">
                      Preview simulado — documento completo disponível no download
                    </div>
                  </div>
                </ScreenCaptureShield>
                <div className="mt-4 flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewItem(null)}
                  >
                    Fechar
                  </Button>
                  <Button
                    size="sm"
                    disabled={isLocked}
                    className={isLocked ? 'opacity-70' : ''}
                    onClick={() => {
                      if (isLocked) {
                        toast.error(`Downloads bloqueados! Aguarde ${display} para baixar.`);
                        return;
                      }
                      toast.success("Download registrado e marcado com watermark forense.");
                      setPreviewItem(null);
                    }}
                  >
                    {isLocked ? (
                      <><Lock className="h-4 w-4" /> {display}</>
                    ) : (
                      <><Download className="h-4 w-4" /> Baixar</>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
