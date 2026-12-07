import type { ComponentType } from "react";

export type StudyCategory =
  | "State & Performance"
  | "Visual & Debugging"
  | "Motion & Physics"
  | "Design Psychology"
  | "AI Craft & Audit";

export interface StudyModule {
  id: string;
  order: string;
  title: string;
  category: StudyCategory;
  summary: string;
  keyTakeaways: string[];
  status: "ready" | "draft";
  DemoComponent?: ComponentType;
}

export const studyModules: StudyModule[] = [
  {
    id: "state-and-renders",
    order: "01",
    title: "Derived State & Render Budget",
    category: "State & Performance",
    summary:
      "Por que sincronizar dados com useEffect duplica renderizações e causa flashes visuais, e como calcular valores diretamente no render.",
    keyTakeaways: [
      "Se um valor pode ser calculado a partir de props ou state existentes, não crie um novo useState.",
      "Evite useEffect para transformar dados de exibição — ele dispara um segundo ciclo de render após a pintura.",
      "Meça re-renderizações reais antes de otimizar prematuramente.",
    ],
    status: "ready",
  },
  {
    id: "list-identity",
    order: "02",
    title: "Stable Keys & Reconciliation",
    category: "State & Performance",
    summary:
      "Como o uso de index do array como key quebra estado interno, inserções no topo e animações de remoção em listas dinâmicas.",
    keyTakeaways: [
      "O índice representa a posição no array, não a identidade do dado.",
      "Use IDs estáveis (ex.: crypto.randomUUID() ou ID do banco) para preservar estado e foco.",
    ],
    status: "ready",
  },
  {
    id: "visual-debugging",
    order: "03",
    title: "Solving Visual Problems",
    category: "Visual & Debugging",
    summary:
      "Diagnóstico direto no DevTools (object-fit, layout shifts, box model) antes de depender de prompts genéricos.",
    keyTakeaways: [
      "Inspecione propriedades CSS computadas antes de pedir refatorações inteiras.",
      "Previna Cumulative Layout Shift (CLS) reservando dimensões de mídia e estados assíncronos.",
    ],
    status: "draft",
  },
  {
    id: "motion-and-physics",
    order: "04",
    title: "Motion, Timing & Spatial Continuity",
    category: "Motion & Physics",
    summary:
      "Física de molas vs. curvas cubic-bezier, transições que explicam inserção/descarte e respeito a prefers-reduced-motion.",
    keyTakeaways: [
      "Animações devem comunicar direção e causalidade, não apenas decorar.",
      "Nem toda interface precisa de spring bounce; feedback de leitura exige curvas secas e rápidas.",
      "Sempre degrade suavemente quando prefers-reduced-motion estiver ativo.",
    ],
    status: "draft",
  },
  {
    id: "design-psychology",
    order: "05",
    title: "Visual Hierarchy, Color & Typography",
    category: "Design Psychology",
    summary:
      "Carga cognitiva, contraste acessível, semântica de cores e escala tipográfica aplicada à engenharia de interfaces.",
    keyTakeaways: [
      "Use tabular-nums em contadores e métricas para evitar trepidação horizontal.",
      "Nunca comunique erro ou status apenas pela cor; combine ícone, texto e contraste.",
      "Limite a largura de leitura (60–75 caracteres) para conforto visual.",
    ],
    status: "draft",
  },
  {
    id: "ai-craft-audit",
    order: "06",
    title: "Engineering Over AI Drafts",
    category: "AI Craft & Audit",
    summary:
      "Fluxo de auditoria técnica sobre código gerado por IA: remoção de efeitos redundantes, acessibilidade e segurança.",
    keyTakeaways: [
      "Use IA para acelerar o rascunho inicial, mas audite estado, teclado e ARIA manualmente.",
    ],
    status: "draft",
  },
];