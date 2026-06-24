"use client";

import * as React from "react";
import {
  Send,
  Sparkles,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RefreshCw,
  MessageSquare,
  Plus,
  GraduationCap,
  FileText,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { aiSeeds, aiPromptSuggestions } from "@/lib/mock";
import { toast } from "sonner";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  recommendations?: typeof aiSeeds[0]["recommendations"];
  typing?: boolean;
};

const recKindMeta: Record<string, { label: string; Icon: React.ElementType }> = {
  aula: { label: "Aula", Icon: GraduationCap },
  modelo: { label: "Modelo", Icon: FileText },
  ebook: { label: "E-book", Icon: BookOpen },
};

const genericResponse = `Excelente pergunta, Dra. Camila. Embora eu não tenha uma resposta específica para essa consulta no meu banco de dados atual, posso oferecer algumas orientações gerais:

• Consulte a legislação aplicável ao caso concreto;
• Verifique a jurisprudência recente dos tribunais superiores;
• Considere as particularidades do seu caso antes de tomar qualquer decisão processual.

Para uma análise mais aprofundada, recomendo consultar os materiais disponíveis na Biblioteca LEXTERRA.

⚠️ *Esta é uma demonstração da IA LEXTERRA. Em produção, as respostas são baseadas em legislação atualizada e jurisprudência dos tribunais brasileiros.*`;

export default function AssistentePage() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState("");
  const [isTyping, setIsTyping] = React.useState(false);
  const [conversations] = React.useState([
    { id: "1", title: "Documentos para REURB-S", date: "Hoje" },
    { id: "2", title: "Diferença REURB-S e REURB-E", date: "Ontem" },
    { id: "3", title: "Resumo Lei 13.465", date: "20/06" },
  ]);
  const [activeConv, setActiveConv] = React.useState("new");
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Find matching seed
    const seed = aiSeeds.find(
      (s) => s.question.toLowerCase() === text.trim().toLowerCase()
    );

    // Simulate typing delay
    const responseText = seed?.answer ?? genericResponse;
    const recommendations = seed?.recommendations;

    // Typewriter effect
    setTimeout(() => {
      const assistantId = `a-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        { id: assistantId, role: "assistant", content: "", recommendations, typing: true },
      ]);

      let charIdx = 0;
      const interval = setInterval(() => {
        charIdx += 3; // Speed up
        if (charIdx >= responseText.length) {
          charIdx = responseText.length;
          clearInterval(interval);
          setIsTyping(false);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: responseText, typing: false }
                : m
            )
          );
        } else {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, content: responseText.slice(0, charIdx) }
                : m
            )
          );
        }
      }, 20);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const copyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Resposta copiada para a área de transferência.");
  };

  const showSuggestions = messages.length === 0;

  return (
    <div className="animate-fade-up flex h-[calc(100vh-8rem)] gap-6">
      {/* Sidebar — Conversations */}
      <div className="hidden w-64 shrink-0 flex-col lg:flex">
        <Card className="flex flex-1 flex-col overflow-hidden">
          <div className="border-b border-border p-3">
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => {
                setMessages([]);
                setActiveConv("new");
              }}
            >
              <Plus className="h-4 w-4" /> Nova conversa
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveConv(c.id)}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  activeConv === c.id
                    ? "bg-emerald/10 text-emerald-600 font-medium"
                    : "text-muted hover:bg-surface-2 hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{c.title}</span>
                </div>
                <span className="ml-5.5 text-[10px] text-muted">{c.date}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Main chat area */}
      <div className="flex flex-1 flex-col">
        <Card className="flex flex-1 flex-col overflow-hidden">
          {/* Chat messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {showSuggestions ? (
              /* Welcome state */
              <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald/10 text-emerald">
                  <Sparkles className="h-8 w-8" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold">
                    Olá, Dra. Camila! 👋
                  </h2>
                  <p className="mt-1 text-sm text-muted max-w-md">
                    Sou a IA Jurídica da LEXTERRA. Posso ajudá-la com dúvidas sobre
                    regularização fundiária, contratos imobiliários e direito de propriedade.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-lg w-full">
                  {aiPromptSuggestions.map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => sendMessage(suggestion)}
                      className="rounded-xl border border-border p-3 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-emerald/40 hover:shadow-sm"
                    >
                      <span className="text-muted">{suggestion}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Messages */
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${
                    msg.role === "user" ? "justify-end" : ""
                  }`}
                >
                  {msg.role === "assistant" && (
                    <div className="shrink-0">
                      <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald/10 text-emerald">
                        <Sparkles className="h-4 w-4" />
                      </div>
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] space-y-3 ${
                      msg.role === "user"
                        ? "rounded-2xl rounded-br-md bg-emerald px-4 py-3 text-white"
                        : ""
                    }`}
                  >
                    {msg.role === "assistant" && (
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                        LEXTERRA IA
                      </p>
                    )}
                    <div className="text-sm leading-relaxed whitespace-pre-line">
                      {msg.content}
                      {msg.typing && (
                        <span className="inline-block h-4 w-0.5 animate-pulse bg-foreground ml-0.5" />
                      )}
                    </div>

                    {/* Action buttons */}
                    {msg.role === "assistant" && !msg.typing && msg.content && (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => copyMessage(msg.content)}
                          className="rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                          title="Copiar"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button className="rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-emerald-600" title="Útil">
                          <ThumbsUp className="h-3.5 w-3.5" />
                        </button>
                        <button className="rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-danger" title="Não útil">
                          <ThumbsDown className="h-3.5 w-3.5" />
                        </button>
                        <button className="rounded-lg p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-foreground" title="Regenerar">
                          <RefreshCw className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}

                    {/* Recommendations */}
                    {msg.role === "assistant" && !msg.typing && msg.recommendations && msg.recommendations.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <p className="text-xs font-semibold text-muted">
                          Recursos recomendados:
                        </p>
                        {msg.recommendations.map((r) => {
                          const meta = recKindMeta[r.kind] ?? recKindMeta.aula;
                          return (
                            <div
                              key={r.id}
                              className="flex items-center gap-3 rounded-xl border border-border p-3 transition-colors hover:bg-surface-2"
                            >
                              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-muted">
                                <meta.Icon className="h-4 w-4" />
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
                                  {meta.label}
                                </p>
                                <p className="text-sm font-medium truncate">
                                  {r.title}
                                </p>
                                <p className="text-xs text-muted">{r.reason}</p>
                              </div>
                              <Button variant="ghost" size="sm">
                                Abrir <ArrowRight className="h-3 w-3" />
                              </Button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {msg.role === "user" && (
                    <div className="shrink-0">
                      <Avatar initials="CA" seed="Camila Andrade" size="sm" />
                    </div>
                  )}
                </div>
              ))
            )}

            {/* Typing indicator */}
            {isTyping && messages[messages.length - 1]?.role === "user" && (
              <div className="flex items-center gap-3">
                <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald/10 text-emerald">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-1.5 text-sm text-muted">
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-bounce [animation-delay:0ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-bounce [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald animate-bounce [animation-delay:300ms]" />
                  </span>
                  LEXTERRA IA está digitando…
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-border p-4">
            <div className="flex items-end gap-3">
              <textarea
                className="flex-1 resize-none rounded-xl border border-border bg-surface-2 px-4 py-3 text-sm outline-none transition-colors focus:border-emerald focus:ring-1 focus:ring-emerald/30"
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Pergunte sobre regularização fundiária, contratos..."
                disabled={isTyping}
              />
              <Button
                size="icon"
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2 text-center text-[10px] text-muted">
              IA LEXTERRA — Demonstração. Respostas simuladas para fins de apresentação.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
