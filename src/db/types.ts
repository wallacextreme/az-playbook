export type CallCategory = 'ROTINA_10_10' | 'RAC_COMP_NEGATIVO' | 'PROSPECCAO' | 'POS_VENDA';

export interface CallScriptStep {
  phase: string;
  durationSec: number;
  text: string;
}

export interface CallScript {
  id: string;
  category: CallCategory;
  title: string;
  steps: CallScriptStep[];
  tips: string[];
  isFavorite: boolean;
}

export type WhatsappCategory =
  | 'SLA_3MIN'
  | 'CONFIRMACAO_TECNICA'
  | 'ORCAMENTO'
  | 'FOLLOWUP_20MIN'
  | 'ATRASO_ENTREGA'
  | 'TROCA_CRISE'
  | 'CAMPANHA';

export interface WhatsappTemplate {
  id: string;
  category: WhatsappCategory;
  title: string;
  body: string;
  usageCount: number;
}

export type CrossSellCategory =
  | 'FREIO'
  | 'MOTOR'
  | 'SUSPENSAO'
  | 'ELETRICA'
  | 'REVISAO'
  | 'ARREFECIMENTO'
  | 'EMBREAGEM';

export interface CrossSellItem {
  id: string;
  mainPart: string;
  keywords: string[];
  category: CrossSellCategory;
  relatedItems: string[];
  technicalReason: string;
  pitchPhrase: string;
}

export type ObjectionCategory =
  | 'PRECO'
  | 'TEMPO'
  | 'CONCORRENTE'
  | 'DESCONTO'
  | 'PECA_ERRADA'
  | 'ATRASO'
  | 'COMP_NEGATIVO';

export interface ObjectionItem {
  id: string;
  category: ObjectionCategory;
  triggerPhrase: string;
  rootCause: string;
  responseScript: string;
  counterOffer: string;
  keywords: string[];
}

export type AlignmentShift = 'MEIO_DIA' | 'FIM_DIA';

export interface AlignmentMetrics {
  metaDia: number;
  realizado: number;
  callsDone: number;
  quotesOpen: number;
  quotesClosed: number;
  crossSellPct: number;
  deliverySlaPct: number;
  errorsCount: number;
  cashChecked: boolean;
  nextDayPriorities: string[];
}

export interface AlignmentSession {
  id: string;
  date: string;
  shift: AlignmentShift;
  checklistState: Record<string, boolean>;
  metricsSnapshot: AlignmentMetrics;
  generatedReport: string;
  durationSeconds: number;
}

export type LogisticsType =
  | 'ROTEIRIZACAO'
  | 'SLA_URGENCIA'
  | 'CRISE_PECA_ERRADA'
  | 'ATRASO_MOTOBOY'
  | 'LOGISTICA_REVERSA';

export interface LogisticsProtocol {
  id: string;
  type: LogisticsType;
  title: string;
  checklistSteps: string[];
  customerMessageTemplate: string;
}

export type FollowUpType = 'SLA_WHATSAPP_3MIN' | 'FOLLOWUP_ORCAMENTO_20MIN' | 'ENTREGA_EM_ROTA';
export type FollowUpStatus = 'PENDENTE' | 'CONCLUIDO' | 'ATRASADO';

export interface ActiveFollowUp {
  id: string;
  clientName: string;
  phone: string;
  partSummary: string;
  type: FollowUpType;
  createdAt: number;
  deadlineAt: number;
  status: FollowUpStatus;
}

export type PriorityClientStatus = 'EM_QUEDA' | 'RAC_INATIVO' | 'ATIVO' | 'PROSPECT';

export interface PriorityClient {
  id: string;
  name: string;
  contactName: string;
  phone: string;
  status: PriorityClientStatus;
  region?: string;
  tier?: 'A' | 'B' | 'C';
  monthlyGoal?: number;
  lastMonthRevenue?: number;
  currentMonthRevenue?: number;
  compDeltaPct?: number;
  lastPurchaseDate?: string;
  monthlyAvg?: number;
  notes?: string;
}

export interface TodayTargetsSnapshot {
  dailyRevenueGoal: number;
  dailyRevenueSoFar: number;
  callsDoneToday: number;
  syncedDate?: string;
}

export interface ComboSyncConfig {
  id: 'default';
  azCommandUrl: string;
  defaultCoordinatorName: string;
  defaultStoreName: string;
  importedPriorityClients: PriorityClient[];
  todayTargets?: TodayTargetsSnapshot;
  lastImportedAt?: number;
}

export type CallOutcome =
  | 'ORCAMENTO_ABERTO'
  | 'PEDIDO_FECHADO'
  | 'SEM_DEMANDA_HOJE'
  | 'RETORNAR'
  | 'NAO_ATENDEU'
  | 'RECUPERADO_RAC';

export interface CallLog {
  id: string;
  clientId?: string;
  clientName: string;
  contactName: string;
  phone: string;
  category: CallCategory;
  outcome: CallOutcome;
  notes: string;
  durationSeconds: number;
  createdAt: string;
  date: string;
}

export type AppRoute =
  | 'home'
  | 'calls'
  | 'whatsapp'
  | 'cross-sell'
  | 'objections'
  | 'routine'
  | 'combo';
