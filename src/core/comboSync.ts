import { db } from '../db/schema';
import {
  createId,
  getAllAlignmentSessions,
  getAllCallScripts,
  getAllCrossSell,
  getAllFollowUps,
  getAllLogisticsProtocols,
  getAllObjections,
  getAllWhatsappTemplates,
  getCallLogsByDate,
  getOrCreateComboConfig,
} from '../db/repository';
import type {
  ActiveFollowUp,
  AlignmentSession,
  CallCategory,
  CallLog,
  CallOutcome,
  CallScript,
  ComboSyncConfig,
  CrossSellItem,
  LogisticsProtocol,
  ObjectionItem,
  PriorityClient,
  PriorityClientStatus,
  TodayTargetsSnapshot,
  WhatsappTemplate,
} from '../db/types';
import { invalidateSearchIndex } from './search';

export const ECOSYSTEM_SCHEMA_VERSION = 'az-ecosystem-v1' as const;
export const PLAYBOOK_BACKUP_SCHEMA = 'az-playbook-backup-v1' as const;

export type CommandCallType = 'ROTINA_10_10' | 'RAC_RECUPERACAO' | 'POS_VENDA' | 'PROSPECCAO';
export type CommandCallOutcome =
  | 'ORCAMENTO_GERADO'
  | 'VENDA_FECHADA'
  | 'SEM_DEMANDA_HOJE'
  | 'NAO_ATENDEU'
  | 'REAGENDADO';

export interface CommandOutgoingCall {
  clientId?: string | number;
  clientName: string;
  date: string;
  type: CommandCallType;
  outcome: CommandCallOutcome;
  nextActionDate?: string;
  notes: string;
}

export interface CommandOutgoingHuddle {
  date: string;
  shift: 'MEIO_DIA' | 'FIM_DIA';
  revenueSoFar: number;
  gapToGoal: number;
  priorityClients: string[];
  blockers: string;
  actionPlan: string;
}

export interface PlaybookToCommandEnvelope {
  schema: typeof ECOSYSTEM_SCHEMA_VERSION;
  source: 'AZ-PLAYBOOK';
  exportedAt: string;
  payload: {
    calls: CommandOutgoingCall[];
    quotes: Array<Record<string, unknown>>;
    sales: Array<Record<string, unknown>>;
    racPlans: Array<Record<string, unknown>>;
    huddles: CommandOutgoingHuddle[];
  };
}

export interface ParsedCommandImport {
  clients: PriorityClient[];
  todayTargets?: TodayTargetsSnapshot;
  emQuedaCount: number;
  racInativoCount: number;
  sourceSchema: string;
}

export interface PlaybookBackupPackage {
  schema: typeof PLAYBOOK_BACKUP_SCHEMA;
  exportedAt: string;
  data: {
    callScripts: CallScript[];
    whatsappTemplates: WhatsappTemplate[];
    crossSellMatrix: CrossSellItem[];
    objections: ObjectionItem[];
    alignmentSessions: AlignmentSession[];
    logisticsProtocols: LogisticsProtocol[];
    activeFollowUps: ActiveFollowUp[];
    comboSyncConfig: ComboSyncConfig;
    callLogs: CallLog[];
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function getStringField(obj: Record<string, unknown>, keys: string[], fallback = ''): string {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === 'string' && val.trim()) return val.trim();
    if (typeof val === 'number' && Number.isFinite(val)) return String(val);
  }
  return fallback;
}

function getNumberField(obj: Record<string, unknown>, keys: string[]): number | undefined {
  for (const key of keys) {
    const val = obj[key];
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    if (typeof val === 'string') {
      const parsed = Number(val.replace(',', '.'));
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return undefined;
}

function mapClientStatus(rawStatus: string): PriorityClientStatus {
  const upper = rawStatus.toUpperCase().replace(/[\s-]+/g, '_');
  if (upper.includes('RAC') || upper.includes('INATIV') || upper.includes('SUMIU') || upper.includes('NEGATIV')) {
    return 'RAC_INATIVO';
  }
  if (upper.includes('QUEDA') || upper.includes('RISCO') || upper.includes('ALERTA')) {
    return 'EM_QUEDA';
  }
  if (upper.includes('PROSP') || upper.includes('LEAD')) {
    return 'PROSPECT';
  }
  return 'ATIVO';
}

function mapClientTier(rawTier: string): 'A' | 'B' | 'C' | undefined {
  const upper = rawTier.toUpperCase().trim();
  if (upper === 'A' || upper === 'B' || upper === 'C') return upper;
  return undefined;
}

function extractClientsArray(root: Record<string, unknown>): unknown[] | null {
  if (isRecord(root.payload) && Array.isArray(root.payload.clients)) return root.payload.clients;
  if (isRecord(root.data) && Array.isArray(root.data.clients)) return root.data.clients;
  if (isRecord(root.tables) && Array.isArray(root.tables.clients)) return root.tables.clients;
  if (Array.isArray(root.clients)) return root.clients;
  return null;
}

function extractTodayTargets(root: Record<string, unknown>): TodayTargetsSnapshot | undefined {
  const container = isRecord(root.payload) ? root.payload : root;
  const rawTargets = container.todayTargets;
  if (!isRecord(rawTargets)) return undefined;

  const dailyRevenueGoal = getNumberField(rawTargets, ['dailyRevenueGoal']);
  const dailyRevenueSoFar = getNumberField(rawTargets, ['dailyRevenueSoFar']);
  const callsDoneToday = getNumberField(rawTargets, ['callsDoneToday']);

  if (dailyRevenueGoal === undefined && dailyRevenueSoFar === undefined && callsDoneToday === undefined) {
    return undefined;
  }

  const exportedAt = typeof root.exportedAt === 'string' && root.exportedAt.length >= 10
    ? root.exportedAt.slice(0, 10)
    : undefined;

  return {
    dailyRevenueGoal: dailyRevenueGoal ?? 0,
    dailyRevenueSoFar: dailyRevenueSoFar ?? 0,
    callsDoneToday: callsDoneToday ?? 0,
    syncedDate: exportedAt,
  };
}

const STATUS_PRIORITY_ORDER: Record<PriorityClientStatus, number> = {
  RAC_INATIVO: 0,
  EM_QUEDA: 1,
  PROSPECT: 2,
  ATIVO: 3,
};

export function parseAzCommandBackup(rawJson: string): ParsedCommandImport {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('JSON inválido. Verifique se o arquivo exportado do AZ-COMMAND está íntegro.');
  }

  if (!isRecord(parsed)) {
    throw new Error('Formato não reconhecido: esperado um objeto JSON.');
  }

  const rawClients = extractClientsArray(parsed);
  if (!rawClients) {
    throw new Error(
      'Lista "clients" não encontrada no arquivo (esperado em payload.clients, data.clients, tables.clients ou clients).',
    );
  }

  const clients: PriorityClient[] = [];
  rawClients.forEach((entry, index) => {
    if (!isRecord(entry)) return;
    const name = getStringField(entry, ['name', 'oficina', 'razaoSocial', 'fantasyName', 'nomeFantasia', 'nome']);
    if (!name) return;
    const contactName = getStringField(entry, ['contactName', 'contato', 'buyerName', 'responsavel'], 'Responsável');
    const phone = getStringField(entry, ['phoneWhatsApp', 'phone', 'telefone', 'whatsapp', 'celular']);
    const rawStatus = getStringField(entry, ['status', 'classification', 'situacao', 'racStatus'], 'ATIVO');
    const status = mapClientStatus(rawStatus);
    const id = getStringField(entry, ['id', 'code', 'codigo'], `cmd-${index + 1}`);
    const region = getStringField(entry, ['region', 'regiao', 'bairro']) || undefined;
    const tier = mapClientTier(getStringField(entry, ['tier', 'curva']));
    const monthlyGoal = getNumberField(entry, ['monthlyGoal', 'metaMensal']);
    const lastMonthRevenue = getNumberField(entry, ['lastMonthRevenue']);
    const currentMonthRevenue = getNumberField(entry, ['currentMonthRevenue']);
    const compDeltaPct = getNumberField(entry, ['compDeltaPct']);
    const lastPurchaseDate = getStringField(entry, ['lastPurchaseDate', 'ultimaCompra', 'lastOrderDate']) || undefined;
    const monthlyAvg = getNumberField(entry, ['monthlyAvg', 'mediaMensal', 'avgMonthly', 'ticketMedio']) ?? lastMonthRevenue;
    const notes = getStringField(entry, ['notes', 'observacoes', 'obs']) || undefined;

    clients.push({
      id,
      name,
      contactName,
      phone,
      status,
      region,
      tier,
      monthlyGoal,
      lastMonthRevenue,
      currentMonthRevenue,
      compDeltaPct,
      lastPurchaseDate,
      monthlyAvg,
      notes,
    });
  });

  if (clients.length === 0) {
    throw new Error('Nenhuma oficina válida encontrada dentro da lista "clients".');
  }

  clients.sort(
    (a, b) => STATUS_PRIORITY_ORDER[a.status] - STATUS_PRIORITY_ORDER[b.status] || a.name.localeCompare(b.name, 'pt-BR'),
  );

  const sourceSchema = typeof parsed.schema === 'string' ? parsed.schema : ECOSYSTEM_SCHEMA_VERSION;
  const todayTargets = extractTodayTargets(parsed);

  return {
    clients,
    todayTargets,
    emQuedaCount: clients.filter((c) => c.status === 'EM_QUEDA').length,
    racInativoCount: clients.filter((c) => c.status === 'RAC_INATIVO').length,
    sourceSchema,
  };
}

const CALL_TYPE_MAP: Record<CallCategory, CommandCallType> = {
  ROTINA_10_10: 'ROTINA_10_10',
  RAC_COMP_NEGATIVO: 'RAC_RECUPERACAO',
  PROSPECCAO: 'PROSPECCAO',
  POS_VENDA: 'POS_VENDA',
};

const CALL_OUTCOME_MAP: Record<CallOutcome, CommandCallOutcome> = {
  ORCAMENTO_ABERTO: 'ORCAMENTO_GERADO',
  PEDIDO_FECHADO: 'VENDA_FECHADA',
  RECUPERADO_RAC: 'ORCAMENTO_GERADO',
  SEM_DEMANDA_HOJE: 'SEM_DEMANDA_HOJE',
  RETORNAR: 'REAGENDADO',
  NAO_ATENDEU: 'NAO_ATENDEU',
};

export function mapCallToCommand(log: CallLog): CommandOutgoingCall {
  return {
    ...(log.clientId && log.clientId.trim() ? { clientId: log.clientId } : {}),
    clientName: log.clientName,
    date: log.createdAt || log.date,
    type: CALL_TYPE_MAP[log.category],
    outcome: CALL_OUTCOME_MAP[log.outcome],
    notes: log.notes,
  };
}

export function mapHuddleToCommand(session: AlignmentSession): CommandOutgoingHuddle {
  const m = session.metricsSnapshot;
  const gapToGoal = Math.max(0, Math.round((m.metaDia - m.realizado) * 100) / 100);
  const priorityClients = m.nextDayPriorities.map((p) => p.trim()).filter(Boolean);
  const blockerParts: string[] = [];
  if (m.errorsCount > 0) blockerParts.push(`${m.errorsCount} erro(s)/troca(s)`);
  if (!m.cashChecked) blockerParts.push('caixa pendente de conferência');
  if (m.quotesOpen > 0) blockerParts.push(`${m.quotesOpen} orçamento(s) em aberto`);

  const actionPlan = [
    `Ligações 10/10: ${m.callsDone}/10`,
    `Orçamentos fechados: ${m.quotesClosed}`,
    `Venda agregada: ${m.crossSellPct}%`,
    `SLA entrega: ${m.deliverySlaPct}%`,
  ].join(' • ');

  return {
    date: session.date,
    shift: session.shift,
    revenueSoFar: Math.round(m.realizado * 100) / 100,
    gapToGoal,
    priorityClients,
    blockers: blockerParts.join(' • '),
    actionPlan,
  };
}

export async function buildDailyActivityExport(dateISO: string): Promise<PlaybookToCommandEnvelope> {
  const [calls, sessions] = await Promise.all([
    getCallLogsByDate(dateISO),
    getAllAlignmentSessions(),
  ]);

  const dailyHuddles = sessions.filter((s) => s.date === dateISO);

  return {
    schema: ECOSYSTEM_SCHEMA_VERSION,
    source: 'AZ-PLAYBOOK',
    exportedAt: new Date().toISOString(),
    payload: {
      calls: calls.map(mapCallToCommand),
      quotes: [],
      sales: [],
      racPlans: [],
      huddles: dailyHuddles.map(mapHuddleToCommand),
    },
  };
}

export function createQuickCallExport(log: CallLog): PlaybookToCommandEnvelope {
  const normalizedLog: CallLog = {
    ...log,
    id: log.id || createId('call'),
  };
  return {
    schema: ECOSYSTEM_SCHEMA_VERSION,
    source: 'AZ-PLAYBOOK',
    exportedAt: new Date().toISOString(),
    payload: {
      calls: [mapCallToCommand(normalizedLog)],
      quotes: [],
      sales: [],
      racPlans: [],
      huddles: [],
    },
  };
}

export function createSingleHuddleExport(session: AlignmentSession): PlaybookToCommandEnvelope {
  return {
    schema: ECOSYSTEM_SCHEMA_VERSION,
    source: 'AZ-PLAYBOOK',
    exportedAt: new Date().toISOString(),
    payload: {
      calls: [],
      quotes: [],
      sales: [],
      racPlans: [],
      huddles: [mapHuddleToCommand(session)],
    },
  };
}

export async function buildFullPlaybookBackup(): Promise<PlaybookBackupPackage> {
  const [
    callScripts,
    whatsappTemplates,
    crossSellMatrix,
    objections,
    alignmentSessions,
    logisticsProtocols,
    activeFollowUps,
    comboSyncConfig,
    callLogs,
  ] = await Promise.all([
    getAllCallScripts(),
    getAllWhatsappTemplates(),
    getAllCrossSell(),
    getAllObjections(),
    getAllAlignmentSessions(),
    getAllLogisticsProtocols(),
    getAllFollowUps(),
    getOrCreateComboConfig(),
    db.callLogs.toArray(),
  ]);

  return {
    schema: PLAYBOOK_BACKUP_SCHEMA,
    exportedAt: new Date().toISOString(),
    data: {
      callScripts,
      whatsappTemplates,
      crossSellMatrix,
      objections,
      alignmentSessions,
      logisticsProtocols,
      activeFollowUps,
      comboSyncConfig,
      callLogs,
    },
  };
}

export async function restoreFullPlaybookBackup(rawJson: string): Promise<{ totalRecords: number }> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('JSON de backup inválido.');
  }

  if (!isRecord(parsed) || !isRecord(parsed.data)) {
    throw new Error('Arquivo não corresponde a um backup válido do AZ-PLAYBOOK.');
  }

  const data = parsed.data;
  const callScripts = Array.isArray(data.callScripts) ? (data.callScripts as CallScript[]) : null;
  const whatsappTemplates = Array.isArray(data.whatsappTemplates)
    ? (data.whatsappTemplates as WhatsappTemplate[])
    : null;
  const crossSellMatrix = Array.isArray(data.crossSellMatrix) ? (data.crossSellMatrix as CrossSellItem[]) : null;
  const objections = Array.isArray(data.objections) ? (data.objections as ObjectionItem[]) : null;
  const alignmentSessions = Array.isArray(data.alignmentSessions)
    ? (data.alignmentSessions as AlignmentSession[])
    : null;
  const logisticsProtocols = Array.isArray(data.logisticsProtocols)
    ? (data.logisticsProtocols as LogisticsProtocol[])
    : null;
  const activeFollowUps = Array.isArray(data.activeFollowUps) ? (data.activeFollowUps as ActiveFollowUp[]) : null;
  const callLogs = Array.isArray(data.callLogs) ? (data.callLogs as CallLog[]) : null;
  const comboSyncConfig = isRecord(data.comboSyncConfig)
    ? (data.comboSyncConfig as unknown as ComboSyncConfig)
    : null;

  let totalRecords = 0;

  await db.transaction(
    'rw',
    [
      db.callScripts,
      db.whatsappTemplates,
      db.crossSellMatrix,
      db.objections,
      db.alignmentSessions,
      db.logisticsProtocols,
      db.activeFollowUps,
      db.comboSyncConfig,
      db.callLogs,
    ],
    async () => {
      if (callScripts) {
        await db.callScripts.clear();
        await db.callScripts.bulkPut(callScripts);
        totalRecords += callScripts.length;
      }
      if (whatsappTemplates) {
        await db.whatsappTemplates.clear();
        await db.whatsappTemplates.bulkPut(whatsappTemplates);
        totalRecords += whatsappTemplates.length;
      }
      if (crossSellMatrix) {
        await db.crossSellMatrix.clear();
        await db.crossSellMatrix.bulkPut(crossSellMatrix);
        totalRecords += crossSellMatrix.length;
      }
      if (objections) {
        await db.objections.clear();
        await db.objections.bulkPut(objections);
        totalRecords += objections.length;
      }
      if (alignmentSessions) {
        await db.alignmentSessions.clear();
        await db.alignmentSessions.bulkPut(alignmentSessions);
        totalRecords += alignmentSessions.length;
      }
      if (logisticsProtocols) {
        await db.logisticsProtocols.clear();
        await db.logisticsProtocols.bulkPut(logisticsProtocols);
        totalRecords += logisticsProtocols.length;
      }
      if (activeFollowUps) {
        await db.activeFollowUps.clear();
        await db.activeFollowUps.bulkPut(activeFollowUps);
        totalRecords += activeFollowUps.length;
      }
      if (callLogs) {
        await db.callLogs.clear();
        await db.callLogs.bulkPut(callLogs);
        totalRecords += callLogs.length;
      }
      if (comboSyncConfig) {
        await db.comboSyncConfig.put({ ...comboSyncConfig, id: 'default' });
        totalRecords += 1;
      }
    },
  );

  invalidateSearchIndex();
  return { totalRecords };
}

export function triggerJsonDownload(filename: string, payload: unknown): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
