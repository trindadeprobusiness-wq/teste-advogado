# LEXTERRA — Handoff para o Antigravity (telas B1–B6)

Este projeto **já tem uma fundação pronta e funcionando** (Next.js 16 + Tailwind v4).
Abra a pasta `lexterra/` no Antigravity e construa as telas abaixo **reaproveitando**
o que já existe. NÃO recrie design system, componentes-base nem dados — eles já estão prontos.

═══════════════════════════════════════════════════════════════════════
## CONTEXTO FIXO (cole no topo de QUALQUER tarefa abaixo)
═══════════════════════════════════════════════════════════════════════

Você está estendendo a plataforma jurídica premium **LEXTERRA** (demo comercial, regularização
fundiária). Stack: **Next.js 16 (App Router) + TypeScript + Tailwind v4 + framer-motion + recharts
+ lucide-react + next-themes**. Sem backend — tudo mock. Idioma pt-BR, R$, datas DD/MM/AAAA.

REGRAS OBRIGATÓRIAS:
1. **Reuse o design system** em `src/app/globals.css` — use as classes utilitárias de tema:
   `bg-background bg-surface bg-surface-2 border-border text-foreground text-muted`,
   marcas `bg-navy text-emerald bg-emerald-soft text-gold bg-gold-soft`, semânticos
   `text-success text-warning text-danger text-info`, fontes `font-serif` (títulos) e `font-sans`.
   Cards = `rounded-2xl border border-border bg-surface shadow-sm`. Dark mode já funciona.
2. **Reuse os componentes-base** (NÃO recrie):
   - `@/components/ui/button` → `<Button variant="primary|secondary|ghost|gold|outline|danger" size="sm|md|lg|icon">`
   - `@/components/ui/card` → `Card, CardHeader, CardTitle, CardContent, CardFooter`
   - `@/components/ui/badge` → `<Badge tone="neutral|emerald|gold|success|warning|danger|info" dot>`
   - `@/components/ui/avatar` → `<Avatar initials seed size="sm|md|lg" />`
   - `@/components/ui/progress` → `<ProgressBar value /> <ProgressRing value label sublabel />`
   - `@/components/ui/stat-card` → `<StatCard label value suffix delta spark icon accent />`
   - `@/components/ui/section-header` → `<SectionHeader title description action />`
   - `@/components/ui/skeleton` → `<Skeleton className />`
   - `@/components/ui/count-up` → `<CountUp value suffix prefix />`
   - utils: `@/lib/utils` → `cn()`, `formatNumber()`, `formatBRL()`
3. **Use os dados mock** em `@/lib/mock` e tipos em `@/lib/types` (já populados e realistas):
   `user, stats, courses, currentCourse, recentContracts, aiRecommendations, activityFeed,
   libraryItems, securityUsers, securityStats, aiSeeds, aiPromptSuggestions`.
   Se faltar algum campo para a tela, **acrescente ao `mock.ts`** seguindo os tipos existentes.
4. **Layout/navegação já existem**: cada tela nova vai como rota dentro do route group
   `src/app/(app)/<rota>/page.tsx` — ela recebe AUTOMATICAMENTE a sidebar + topbar.
   Os itens de menu já apontam para `/cursos /contratos /assistente /biblioteca /seguranca /expansao /conta`.
5. **Convenções Next 16** (importante):
   - Componentes interativos (estado, onClick, hooks) precisam de `"use client"` no topo.
   - Em rotas dinâmicas, `params` é uma **Promise**: `export default async function Page({ params }: { params: Promise<{ id: string }> }) { const { id } = await params }`.
   - Use `<Link href>` do `next/link`; `useRouter`/`usePathname` de `next/navigation`.
6. **Padrão visual**: minimalista, premium, jurídico. Microinterações (hover eleva cards
   `hover:-translate-y-0.5 hover:shadow-md`), skeletons no carregamento, `animate-fade-up` na entrada,
   empty states elegantes. Nada de lorem ipsum. Responsivo (mobile: empilhar).
7. Para **toasts**, instale `sonner` (`npm i sonner`) e monte `<Toaster richColors position="top-right" />`
   no `src/app/(app)/layout.tsx`. Use `toast.success(...)` nas ações.

═══════════════════════════════════════════════════════════════════════
## B1 — ÁREA DE MEMBROS  (rotas: /cursos, /cursos/[id], /cursos/[id]/aula/[aulaId])
═══════════════════════════════════════════════════════════════════════

[Cole o CONTEXTO FIXO acima, depois:]

Construa a Área de Membros (estilo Netflix/Hotmart Club) em 3 rotas dentro de `src/app/(app)/`.
Dados: array `courses` em `@/lib/mock` (cada curso tem `gradient`, `progress`, `status`,
`modulesCount`, `lessonsCount`, `rating`, `instructor`, `instructorInitials`; o curso
`reurb-pratica` já tem `modules[]` com `lessons[]` — para os demais, gere módulos/aulas
análogos e adicione ao mock seguindo o tipo `CourseModule/Lesson`).

1) `/cursos` (lista): hero do curso em andamento (capa em gradiente `course.gradient`, %
   e botão "Continuar"); abas Todos / Em andamento / Concluídos / Novos + busca que filtra;
   grid de cards (thumb gradiente + `lx-grid-pattern` overlay, título `font-serif`, instrutor
   com `<Avatar>`, nº de aulas, duração, nota ★, `<ProgressBar>`, `<Badge>` de status, botão "Acessar" no hover).
2) `/cursos/[id]` (detalhe): cabeçalho com capa/título/instrutor/nota/alunos/"Continuar";
   sidebar de currículo em accordion (Módulos → Aulas com ícone de status ✓/▶/🔒, duração, ícone PDF)
   + `<ProgressRing>` do curso; abas Visão geral / Materiais (lista com download) / Comunidade.
3) `/cursos/[id]/aula/[aulaId]` (player): player de vídeo (use um `<iframe>` 16:9 com capa, ou
   mock-player estilizado com barra de progresso); abas **Aula**, **PDF relacionado**,
   **Materiais complementares**, **Minhas observações** (textarea salvando em `localStorage`
   com "Salvo ✓"), **Comunidade** (comentários simulados com avatares/curtidas/respostas +
   campo que adiciona comentário no estado). Sidebar direita com lista de aulas do módulo +
   "Anterior/Próxima". **Download controlado**: botão com cadeado + tooltip "Liberado em Xd
   (proteção antifraude)" quando em hold; senão "Baixar PDF" → `toast.success("Download registrado e marcado com sua watermark.")`.

Aceite: 3 rotas navegáveis; progresso e observações persistem; nada quebrado; visual coeso com o Dashboard.

═══════════════════════════════════════════════════════════════════════
## B2 — GERADOR DE CONTRATOS  (rota: /contratos)
═══════════════════════════════════════════════════════════════════════

[Cole o CONTEXTO FIXO, depois:]

Construa o Gerador de Contratos Inteligente em `/contratos`, layout 2 colunas. Crie em
`@/lib/mock` um array `contractTemplates` (Cessão de Direitos Possessórios, Compra e Venda de
Imóvel Urbano, Procuração Ad Judicia, Requerimento de REURB) — reaproveite os `type` que já
aparecem em `recentContracts`.

Esquerda — seletor de modelo (cards) + **formulário em stepper de 4 passos**:
(1) Partes: Nome, CPF, RG, Nacionalidade, Estado civil, Endereço (com máscaras);
(2) Objeto: descrição do imóvel/posse, matrícula, área, CEP, cidade;
(3) Condições: valor (R$ via `formatBRL`), forma de pagamento, prazo, foro;
(4) Cláusulas: chips selecionáveis (Confidencialidade, Multa rescisória, Arras, Tolerância) + campo livre.
Botões "Preencher com dados de exemplo" (auto-preenche tudo, ex.: Joaquim Pereira, Rua das
Acácias 245 – Campinas/SP) e "Gerar contrato".

Direita — **preview do documento ao vivo em folha A4** (papel branco, sombra), com logo LEXTERRA
no cabeçalho, título "INSTRUMENTO PARTICULAR DE…", qualificação das partes, cláusulas numeradas,
foro, local/data, linhas de assinatura. **Watermark diagonal** "LEXTERRA • CONFIDENCIAL" atrás do
texto (CSS rotate + opacity). Tudo reflete **em tempo real** conforme o formulário muda (estado controlado).

Ações: **Exportar PDF** (`npm i jspdf html2canvas` e gerar o PDF do preview, ou usar `window.print()`
com `@media print`); **Assinatura digital** (modal: lista de signatários "Aguardando" → clique
"Assinar" anima para "Assinado ✓" com carimbo de data/hora); **Histórico de versões** (drawer com
v1/v2/v3, autor, data, botão "restaurar"). Toast ao gerar: "Contrato gerado e versionado (v3).
Marca d'água e log de auditoria aplicados."

Aceite: preview atualiza em tempo real; export gera arquivo; modais/drawer funcionam.

═══════════════════════════════════════════════════════════════════════
## B3 — IA JURÍDICA  (rota: /assistente)
═══════════════════════════════════════════════════════════════════════

[Cole o CONTEXTO FIXO, depois:]

Construa o assistente "LEXTERRA IA" em `/assistente`, layout de chat premium (sidebar de conversas
anteriores + área central de mensagens). Os pares pergunta→resposta já existem em `aiSeeds`
(`@/lib/mock`) e as sugestões em `aiPromptSuggestions`.

Estado inicial: saudação calorosa + 4 cards de sugestão (de `aiPromptSuggestions`) clicáveis.
Ao enviar (ou clicar sugestão): se a pergunta casar com um `aiSeed`, responda com o `answer` dele
em **animação de digitação (typewriter)**; senão, resposta jurídica genérica bem escrita + aviso
"esta é uma demonstração da IA LEXTERRA". Toda resposta termina com **cards de recomendação**
(`seed.recommendations`: kind aula/modelo/ebook) com botão "Abrir".
Detalhes humanos: avatar da IA, indicador "LEXTERRA IA está digitando…", botões 👍/👎/copiar/regenerar
por mensagem, scroll automático para o fim.

Aceite: typewriter funciona; recomendações aparecem; tom humano e estruturado (respeitar quebras `\n`).

═══════════════════════════════════════════════════════════════════════
## B4 — BIBLIOTECA JURÍDICA  (rota: /biblioteca)
═══════════════════════════════════════════════════════════════════════

[Cole o CONTEXTO FIXO, depois:]

Construa a Biblioteca em `/biblioteca` (estilo Notion + loja de e-books). Dados: `libraryItems`
(`@/lib/mock`) com `category, fileType, size, downloads, favorite, date`.

Topo: busca inteligente que filtra ao digitar. Lateral: filtros por Categoria, Tipo de arquivo,
Favoritos. Chips de categoria (Regularização Fundiária, Interesse Social, Direito Imobiliário,
Modelos & Petições, Jurisprudência, Cálculos). Grid de cards: ícone por `fileType` (PDF/DOCX/XLSX),
título, categoria (`<Badge>`), tipo+tamanho, nº downloads, ⭐ favoritar (toggle no estado), botão
"Visualizar" (modal com preview simulado) e "Baixar" (`toast.success("Download registrado…")`).
Seções "Favoritos" e "Adicionados recentemente". `EmptyState` elegante quando o filtro não retorna nada.

Aceite: busca + filtros + favoritar + preview funcionam; responsivo.

═══════════════════════════════════════════════════════════════════════
## B5 — SEGURANÇA & ANTI-FRAUDE  (rota: /seguranca)   ★ tela mais importante p/ venda
═══════════════════════════════════════════════════════════════════════

[Cole o CONTEXTO FIXO, depois:]

Construa o painel de Segurança & Anti-Fraude em `/seguranca` com estética **forense** (séria, cores
frias, ícones de escudo/cadeado). Dados: `securityUsers` (com `risk` baixo/medio/alto, `download`
liberado/hold/bloqueado, `holdDays`, `city`, `device`) e `securityStats`.

1) Linha de `<StatCard>`: Fraudes bloqueadas (`securityStats.fraudBlocked`, delta), Reembolsos
   evitados (`formatBRL(securityStats.refundsAvoided)`), Downloads monitorados, Score médio de confiança (%).
2) Painel "Controle de Reembolso & Hold de Download": lista de `securityUsers` com `<Avatar>`, plano,
   **score de risco** (`<Badge>` colorido), status do download ("🔒 Em hold — libera em Xd" / "✅ Liberado" /
   "⛔ Bloqueado") e ações "Liberar"/"Estender hold". Microcopy: "Downloads ficam em hold durante a
   janela de reembolso (7 dias) e são liberados automaticamente após o período."
3) **Timeline forense** (drawer ao clicar um usuário): histórico — login (IP, cidade, dispositivo,
   device fingerprint hash), aula assistida, PDF visualizado, download (com hash + watermark),
   e uma tentativa de download em massa **destacada em vermelho**.
4) Lista de **acessos por cidade** (barras) e **Alertas de comportamento suspeito**
   (ex.: "⚠️ 14 downloads em 3 min — conta jrocha_2 — ação automática: hold aplicado").
5) Card **Watermark forense**: explica que todo PDF baixado leva marca d'água com nome + OAB +
   timestamp + hash, com uma prévia visual de um PDF marcado.

Aceite: KPIs animados; lista com risco/hold; drawer de timeline; alertas; visual de dashboard de segurança.

═══════════════════════════════════════════════════════════════════════
## B6 — EXPANSÃO SaaS + CONTA  (rotas: /expansao, /conta)
═══════════════════════════════════════════════════════════════════════

[Cole o CONTEXTO FIXO, depois:]

`/expansao` — página tipo "pitch" do potencial SaaS. Hero "LEXTERRA além do seu escritório".
Grid de 6 cards de capacidade futura (ícone + título + descrição + `<Badge tone="gold">Roadmap</Badge>`):
White Label, Multiusuários, Multiempresas, Assinaturas (MRR), Licenciamento, Marketplace Jurídico.
Mini-preview de **White Label**: o mesmo layout com OUTRA logo/cor (prova de conceito).
Bloco de métricas projetadas (MRR, nº de tenants, receita de licenciamento) com gráfico Recharts
(reuse o padrão de `@/components/dashboard/activity-chart`). CTA final dourado "Quero levar a
LEXTERRA ao próximo nível" → modal de contato decorativo.

`/conta` — dados do escritório (de `user`), card do plano "Pro" (selo ouro + benefícios +
"Gerenciar assinatura"), preferências (tema via `ThemeToggle`, notificações), resumo de uso.

Aceite: 2 rotas; expansão com 6 capacidades + preview white-label + gráfico; conta completa.

═══════════════════════════════════════════════════════════════════════
## ORDEM SUGERIDA NO ANTIGRAVITY
B5 (Anti-Fraude) → B2 (Contratos) → B1 (Membros) → B3 (IA) → B4 (Biblioteca) → B6 (Expansão+Conta).
Faça uma tela por vez, rode `npm run build` ao final de cada uma e ajuste antes de seguir.
