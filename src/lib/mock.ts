// ─────────────────────────────────────────────────────────────────────────────
// LEXTERRA — Dados fictícios (mock). Contexto: regularização fundiária /
// direito imobiliário. NENHUM dado é real. Usado por todas as telas da demo.
// ─────────────────────────────────────────────────────────────────────────────

import type {
  ActivityEvent,
  AiRecommendation,
  AiSeed,
  Contract,
  Course,
  LibraryItem,
  SecurityUser,
  User,
} from "./types";

export const user: User = {
  name: "Camila Andrade",
  firstName: "Camila",
  role: "Advogada",
  oab: "OAB/SP 214.873",
  office: "Andrade Advocacia Fundiária",
  plan: "Pro",
  initials: "CA",
  email: "camila@andrade.adv.br",
  memberSince: "02/2024",
};

export const stats = {
  overallProgress: 47,
  overallProgressDelta: 6,
  coursesStarted: 5,
  coursesTotal: 6,
  coursesDelta: 1,
  materialsAccessed: 128,
  materialsDelta: 8,
  contractsGenerated: 34,
  contractsDelta: 12,
};

// Série de atividade dos últimos 14 dias (aulas assistidas + materiais abertos)
export const activitySeries: { label: string; aulas: number; materiais: number }[] = [
  { label: "09/06", aulas: 2, materiais: 3 },
  { label: "10/06", aulas: 1, materiais: 5 },
  { label: "11/06", aulas: 3, materiais: 4 },
  { label: "12/06", aulas: 4, materiais: 6 },
  { label: "13/06", aulas: 2, materiais: 2 },
  { label: "14/06", aulas: 0, materiais: 1 },
  { label: "15/06", aulas: 3, materiais: 7 },
  { label: "16/06", aulas: 5, materiais: 8 },
  { label: "17/06", aulas: 4, materiais: 5 },
  { label: "18/06", aulas: 6, materiais: 9 },
  { label: "19/06", aulas: 3, materiais: 4 },
  { label: "20/06", aulas: 5, materiais: 6 },
  { label: "21/06", aulas: 7, materiais: 8 },
  { label: "22/06", aulas: 6, materiais: 11 },
];

export const kpiSparks = {
  progress: [30, 33, 35, 38, 40, 41, 44, 45, 47],
  courses: [2, 2, 3, 3, 4, 4, 5, 5, 5],
  materials: [70, 78, 86, 95, 101, 110, 118, 124, 128],
  contracts: [18, 21, 23, 25, 27, 29, 31, 33, 34],
};

export const courses: Course[] = [
  {
    id: "reurb-pratica",
    title: "REURB na Prática: do Requerimento ao Registro",
    instructor: "Dr. Rafael Menezes",
    instructorInitials: "RM",
    category: "Regularização Fundiária",
    level: "Intermediário",
    modulesCount: 8,
    lessonsCount: 42,
    duration: "6h20",
    rating: 4.9,
    students: 1842,
    progress: 64,
    status: "em-andamento",
    gradient: ["#0B1B33", "#0E8C6A"],
    lastLesson: "Registro da REURB no Cartório de Imóveis",
    modules: [
      {
        id: "m1",
        title: "Fundamentos da REURB",
        lessons: [
          { id: "l1", title: "O que é regularização fundiária", duration: "08:42", status: "concluida", hasPdf: true },
          { id: "l2", title: "Lei 13.465/2017 — visão geral", duration: "12:10", status: "concluida", hasPdf: true },
          { id: "l3", title: "REURB-S x REURB-E", duration: "10:05", status: "concluida", hasPdf: false },
        ],
      },
      {
        id: "m2",
        title: "Procedimento Administrativo",
        lessons: [
          { id: "l4", title: "Requerimento e instauração", duration: "14:30", status: "concluida", hasPdf: true },
          { id: "l5", title: "Notificação dos confrontantes", duration: "11:18", status: "atual", hasPdf: true },
          { id: "l6", title: "Impugnações e prazos", duration: "09:55", status: "bloqueada", hasPdf: false },
        ],
      },
      {
        id: "m3",
        title: "Registro e Titulação",
        lessons: [
          { id: "l7", title: "Legitimação fundiária", duration: "13:02", status: "bloqueada", hasPdf: true },
          { id: "l8", title: "Registro da REURB no Cartório de Imóveis", duration: "15:47", status: "bloqueada", hasPdf: true },
        ],
      },
    ],
  },
  {
    id: "usucapiao-extrajudicial",
    title: "Usucapião Extrajudicial Descomplicada",
    instructor: "Dra. Letícia Prado",
    instructorInitials: "LP",
    category: "Direito Imobiliário",
    level: "Intermediário",
    modulesCount: 5,
    lessonsCount: 28,
    duration: "4h10",
    rating: 4.8,
    students: 1320,
    progress: 100,
    status: "concluido",
    gradient: ["#14294A", "#C8A24B"],
    lastLesson: "Ata notarial e registro",
    modules: [
      {
        id: "m1",
        title: "Fundamentos da Usucapião",
        lessons: [
          { id: "l1", title: "Conceito e modalidades de usucapião", duration: "09:15", status: "concluida", hasPdf: true },
          { id: "l2", title: "Requisitos legais e prazos", duration: "11:30", status: "concluida", hasPdf: true },
          { id: "l3", title: "Usucapião ordinária x extraordinária", duration: "08:45", status: "concluida", hasPdf: false },
        ],
      },
      {
        id: "m2",
        title: "Procedimento Extrajudicial",
        lessons: [
          { id: "l4", title: "Art. 216-A da LRP — visão geral", duration: "14:00", status: "concluida", hasPdf: true },
          { id: "l5", title: "Ata notarial e registro", duration: "12:20", status: "concluida", hasPdf: true },
        ],
      },
    ],
  },
  {
    id: "reurb-s-interesse-social",
    title: "REURB-S e Interesse Social: Núcleos Informais",
    instructor: "Dr. Rafael Menezes",
    instructorInitials: "RM",
    category: "Interesse Social",
    level: "Avançado",
    modulesCount: 6,
    lessonsCount: 31,
    duration: "5h00",
    rating: 4.9,
    students: 980,
    progress: 18,
    status: "em-andamento",
    gradient: ["#0B1B33", "#22436F"],
    lastLesson: "Identificação dos ocupantes",
    modules: [
      {
        id: "m1",
        title: "Conceitos Básicos da REURB-S",
        lessons: [
          { id: "l1", title: "O que é REURB-S", duration: "10:00", status: "concluida", hasPdf: true },
          { id: "l2", title: "Identificação dos ocupantes", duration: "12:30", status: "atual", hasPdf: true },
          { id: "l3", title: "Critérios de baixa renda", duration: "09:15", status: "bloqueada", hasPdf: false },
        ],
      },
      {
        id: "m2",
        title: "Instrumentos de Regularização",
        lessons: [
          { id: "l4", title: "Legitimação fundiária na REURB-S", duration: "14:10", status: "bloqueada", hasPdf: true },
          { id: "l5", title: "Demarcação urbanística", duration: "11:45", status: "bloqueada", hasPdf: true },
        ],
      },
    ],
  },
  {
    id: "direito-imobiliario-due-diligence",
    title: "Direito Imobiliário: Compra, Venda e Due Diligence",
    instructor: "Dra. Mariana Costa",
    instructorInitials: "MC",
    category: "Direito Imobiliário",
    level: "Intermediário",
    modulesCount: 7,
    lessonsCount: 39,
    duration: "5h45",
    rating: 4.7,
    students: 2110,
    progress: 0,
    status: "novo",
    gradient: ["#0E8C6A", "#0B1B33"],
    modules: [
      {
        id: "m1",
        title: "Introdução ao Direito Imobiliário",
        lessons: [
          { id: "l1", title: "Propriedade e posse no direito brasileiro", duration: "11:00", status: "bloqueada", hasPdf: true },
          { id: "l2", title: "Registro de imóveis — princípios", duration: "13:20", status: "bloqueada", hasPdf: true },
          { id: "l3", title: "Matrícula imobiliária", duration: "09:50", status: "bloqueada", hasPdf: false },
        ],
      },
      {
        id: "m2",
        title: "Due Diligence Imobiliária",
        lessons: [
          { id: "l4", title: "Checklist de due diligence", duration: "15:00", status: "bloqueada", hasPdf: true },
          { id: "l5", title: "Certidões e documentação", duration: "12:40", status: "bloqueada", hasPdf: true },
        ],
      },
    ],
  },
  {
    id: "loteamentos-parcelamento",
    title: "Loteamentos e Parcelamento do Solo Urbano",
    instructor: "Dr. André Vasconcelos",
    instructorInitials: "AV",
    category: "Urbanização",
    level: "Avançado",
    modulesCount: 6,
    lessonsCount: 33,
    duration: "5h15",
    rating: 4.8,
    students: 760,
    progress: 40,
    status: "em-andamento",
    gradient: ["#22436F", "#0E8C6A"],
    lastLesson: "Aprovação municipal do loteamento",
    modules: [
      {
        id: "m1",
        title: "Parcelamento do Solo",
        lessons: [
          { id: "l1", title: "Lei 6.766/79 — visão geral", duration: "12:00", status: "concluida", hasPdf: true },
          { id: "l2", title: "Loteamento x desmembramento", duration: "10:30", status: "concluida", hasPdf: true },
          { id: "l3", title: "Aprovação municipal do loteamento", duration: "14:15", status: "atual", hasPdf: true },
        ],
      },
      {
        id: "m2",
        title: "Registro e Fiscalização",
        lessons: [
          { id: "l4", title: "Registro do loteamento", duration: "11:20", status: "bloqueada", hasPdf: true },
          { id: "l5", title: "Fiscalização e infrações", duration: "09:45", status: "bloqueada", hasPdf: false },
        ],
      },
    ],
  },
  {
    id: "contratos-imobiliarios",
    title: "Contratos Imobiliários: Cláusulas que Protegem",
    instructor: "Dra. Letícia Prado",
    instructorInitials: "LP",
    category: "Contratos",
    level: "Introdutório",
    modulesCount: 4,
    lessonsCount: 22,
    duration: "3h30",
    rating: 4.9,
    students: 1540,
    progress: 7,
    status: "em-andamento",
    gradient: ["#C8A24B", "#14294A"],
    lastLesson: "Arras e cláusula penal",
    modules: [
      {
        id: "m1",
        title: "Noções de Contratos Imobiliários",
        lessons: [
          { id: "l1", title: "Tipos de contratos imobiliários", duration: "10:15", status: "concluida", hasPdf: true },
          { id: "l2", title: "Arras e cláusula penal", duration: "12:00", status: "atual", hasPdf: true },
          { id: "l3", title: "Cláusulas essenciais", duration: "08:30", status: "bloqueada", hasPdf: false },
        ],
      },
      {
        id: "m2",
        title: "Proteção Contratual",
        lessons: [
          { id: "l4", title: "Rescisão e distrato", duration: "13:00", status: "bloqueada", hasPdf: true },
          { id: "l5", title: "Vícios e anulação", duration: "11:10", status: "bloqueada", hasPdf: true },
        ],
      },
    ],
  },
];

export const currentCourse = {
  ...courses[0],
  timeRemaining: "2h17 restantes",
  lessonsLeft: 3,
};

export const recentContracts: Contract[] = [
  { id: "c1", name: "Cessão de Direitos — Núcleo Jd. das Acácias", type: "Cessão de Direitos Possessórios", date: "21/06/2026", status: "assinado", version: 3 },
  { id: "c2", name: "Compra e Venda — Lote 14, Quadra C", type: "Compra e Venda de Imóvel Urbano", date: "20/06/2026", status: "em-revisao", version: 2 },
  { id: "c3", name: "Procuração — Sr. Joaquim Pereira", type: "Procuração Ad Judicia et Extra", date: "18/06/2026", status: "assinado", version: 1 },
  { id: "c4", name: "Requerimento de REURB — Vila Esperança", type: "Requerimento de REURB", date: "16/06/2026", status: "gerado", version: 1 },
  { id: "c5", name: "Honorários — Reurb Coletiva", type: "Contrato de Honorários", date: "14/06/2026", status: "rascunho", version: 1 },
];

export const aiRecommendations: AiRecommendation[] = [
  { id: "r1", kind: "aula", title: "Registro da REURB no Cartório de Imóveis", reason: "Conclua antes de gerar o contrato de cessão." },
  { id: "r2", kind: "modelo", title: "Modelo: Requerimento de REURB", reason: "Pronto para o caso Vila Esperança." },
  { id: "r3", kind: "ebook", title: "Manual da Lei 13.465/2017", reason: "Aprofunde a legitimação fundiária." },
];

export const activityFeed: ActivityEvent[] = [
  { id: "a1", icon: "check", text: "Você concluiu a aula \"Notificação dos confrontantes\"", time: "há 2 horas" },
  { id: "a2", icon: "file", text: "Contrato \"Cessão de Direitos — Jd. das Acácias\" exportado (v3)", time: "há 5 horas" },
  { id: "a3", icon: "robot", text: "A IA Jurídica respondeu sobre prazos de impugnação na REURB", time: "ontem" },
  { id: "a4", icon: "book", text: "Novo material na Biblioteca: \"Cartilha REURB-S 2026\"", time: "ontem" },
  { id: "a5", icon: "shield", text: "Download protegido liberado automaticamente após período de reembolso", time: "há 2 dias" },
  { id: "a6", icon: "play", text: "Você iniciou o curso \"Loteamentos e Parcelamento do Solo\"", time: "há 3 dias" },
];

// ── Dados auxiliares para as telas que o Antigravity vai construir (B1–B6) ──

export const libraryItems: LibraryItem[] = [
  { id: "lib1", title: "Manual da Lei 13.465/2017", category: "Regularização Fundiária", fileType: "PDF", size: "4.2 MB", downloads: 1284, favorite: true, date: "12/05/2026" },
  { id: "lib2", title: "Cartilha REURB-S 2026", category: "Interesse Social", fileType: "PDF", size: "2.1 MB", downloads: 932, favorite: false, date: "22/06/2026" },
  { id: "lib3", title: "Modelo: Petição de Usucapião Extrajudicial", category: "Modelos & Petições", fileType: "DOCX", size: "180 KB", downloads: 2310, favorite: true, date: "30/04/2026" },
  { id: "lib4", title: "Jurisprudência STJ — Posse e Propriedade", category: "Jurisprudência", fileType: "PDF", size: "3.0 MB", downloads: 640, favorite: false, date: "02/06/2026" },
  { id: "lib5", title: "Checklist de Due Diligence Imobiliária", category: "Direito Imobiliário", fileType: "PDF", size: "320 KB", downloads: 1875, favorite: true, date: "18/05/2026" },
  { id: "lib6", title: "Planilha de Cálculo de Áreas e Frações", category: "Cálculos", fileType: "XLSX", size: "96 KB", downloads: 410, favorite: false, date: "10/06/2026" },
  { id: "lib7", title: "Modelo: Contrato de Cessão de Direitos Possessórios", category: "Modelos & Petições", fileType: "DOCX", size: "210 KB", downloads: 1502, favorite: false, date: "27/05/2026" },
  { id: "lib8", title: "Parecer: Legitimação Fundiária na Prática", category: "Regularização Fundiária", fileType: "PDF", size: "1.4 MB", downloads: 388, favorite: false, date: "08/06/2026" },
];

export const securityUsers: SecurityUser[] = [
  { id: "u1", name: "João Rocha", initials: "JR", plan: "Essencial", risk: "alto", download: "hold", holdDays: 4, city: "Guarulhos/SP", device: "Windows · Chrome", lastSeen: "há 12 min" },
  { id: "u2", name: "Patrícia Lima", initials: "PL", plan: "Pro", risk: "baixo", download: "liberado", city: "Campinas/SP", device: "macOS · Safari", lastSeen: "há 1 hora" },
  { id: "u3", name: "Eduardo Santos", initials: "ES", plan: "Essencial", risk: "medio", download: "hold", holdDays: 2, city: "Belo Horizonte/MG", device: "Android · Chrome", lastSeen: "há 3 horas" },
  { id: "u4", name: "Conta jrocha_2", initials: "J2", plan: "Essencial", risk: "alto", download: "bloqueado", city: "Guarulhos/SP", device: "Windows · Chrome", lastSeen: "há 20 min" },
  { id: "u5", name: "Renata Alves", initials: "RA", plan: "Pro", risk: "baixo", download: "liberado", city: "Curitiba/PR", device: "iOS · Safari", lastSeen: "há 30 min" },
];

export const securityStats = {
  fraudBlocked: 27,
  fraudBlockedDelta: 18,
  refundsAvoided: 14200,
  downloadsMonitored: 3982,
  avgTrustScore: 86,
};

export const aiSeeds: AiSeed[] = [
  {
    id: "s1",
    question: "Quais documentos preciso para abrir uma REURB-S?",
    answer:
      "Ótima pergunta, Dra. Camila. A REURB-S é a modalidade voltada a núcleos urbanos informais ocupados predominantemente por população de baixa renda — e quem conduz o procedimento é o município. Em linhas gerais, você costuma reunir:\n\n• Requerimento de instauração da REURB;\n• Identificação dos ocupantes (dados pessoais e comprovação de posse);\n• Comprovantes de tempo de ocupação (contas de consumo, declarações);\n• Planta e memorial descritivo do núcleo;\n• Certidões da matrícula e dos confrontantes.\n\nComo cada município pode ter exigências próprias, vale confirmar o rol no decreto local antes de protocolar.",
    recommendations: [
      { id: "r1", kind: "aula", title: "REURB na Prática — Módulo 2: Procedimento Administrativo", reason: "Cobre o requerimento passo a passo." },
      { id: "r2", kind: "modelo", title: "Modelo: Requerimento de REURB", reason: "Editável, pronto para protocolo." },
    ],
  },
  {
    id: "s2",
    question: "Explique a diferença entre REURB-S e REURB-E.",
    answer:
      "Com prazer. A diferença central está em quem é o público e quem custeia:\n\n• REURB-S (Interesse Social): núcleos ocupados por população de baixa renda. Em regra, os atos de registro são gratuitos e o ônus recai sobre o poder público.\n• REURB-E (Interesse Específico): demais hipóteses, em que os custos correm por conta dos beneficiários.\n\nA classificação impacta gratuidade, instrumentos aplicáveis (como a legitimação fundiária) e a forma de custeio do registro.",
    recommendations: [
      { id: "r3", kind: "aula", title: "REURB-S e Interesse Social: Núcleos Informais", reason: "Curso dedicado ao tema." },
    ],
  },
  {
    id: "s3",
    question: "Gere um resumo da Lei 13.465/2017.",
    answer:
      "Claro. A Lei 13.465/2017 reorganizou a regularização fundiária urbana (Reurb) no Brasil. Pontos-chave:\n\n• Cria a Reurb em duas modalidades: Interesse Social (S) e Específico (E);\n• Institui instrumentos como a legitimação fundiária e a legitimação de posse;\n• Define o procedimento administrativo conduzido pelo município;\n• Culmina na titulação e no registro junto ao Cartório de Imóveis, conferindo segurança jurídica à posse.\n\nÉ a base normativa que estrutura praticamente todo o trabalho de regularização hoje.",
    recommendations: [
      { id: "r4", kind: "ebook", title: "Manual da Lei 13.465/2017", reason: "Material completo da Biblioteca." },
    ],
  },
  {
    id: "s4",
    question: "Recomende aulas sobre usucapião extrajudicial.",
    answer:
      "Recomendo começar pelo procedimento do art. 216-A da Lei de Registros Públicos, que permite o reconhecimento da usucapião diretamente no cartório, mediante ata notarial e anuência dos titulares. É mais rápido que a via judicial quando não há litígio.",
    recommendations: [
      { id: "r5", kind: "aula", title: "Usucapião Extrajudicial Descomplicada", reason: "Curso completo, do início ao registro." },
      { id: "r6", kind: "modelo", title: "Modelo: Petição de Usucapião Extrajudicial", reason: "Inclui requisitos da ata notarial." },
    ],
  },
];

export const aiPromptSuggestions = aiSeeds.map((s) => s.question);
