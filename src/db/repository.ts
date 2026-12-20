import { db } from './schema';
import { DEFAULT_COMBO_CONFIG } from './seeds';
import type {
  ActiveFollowUp,
  AlignmentSession,
  CallLog,
  CallScript,
  ComboSyncConfig,
  CrossSellItem,
  FollowUpStatus,
  FollowUpType,
  LogisticsProtocol,
  ObjectionItem,
  WhatsappTemplate,
} from './types';

export function createId(prefix: string): string {
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${random}`;
}

export async function getAllCallScripts(): Promise<CallScript[]> {
  const items = await db.callScripts.toArray();
  return items.sort((a, b) => Number(b.isFavorite) - Number(a.isFavorite) || a.title.localeCompare(b.title, 'pt-BR'));
}

export async function saveCallScript(script: CallScript): Promise<void> {
  await db.callScripts.put(script);
}

export async function deleteCallScript(id: string): Promise<void> {
  await db.callScripts.delete(id);
}

export async function getAllWhatsappTemplates(): Promise<WhatsappTemplate[]> {
  return db.whatsappTemplates.toArray();
}

export async function saveWhatsappTemplate(tpl: WhatsappTemplate): Promise<void> {
  await db.whatsappTemplates.put(tpl);
}

export async function deleteWhatsappTemplate(id: string): Promise<void> {
  await db.whatsappTemplates.delete(id);
}

export async function incrementTemplateUsage(id: string): Promise<void> {
  const current = await db.whatsappTemplates.get(id);
  if (current) {
    await db.whatsappTemplates.update(id, { usageCount: current.usageCount + 1 });
  }
}

export async function getAllCrossSell(): Promise<CrossSellItem[]> {
  const items = await db.crossSellMatrix.toArray();
  return items.sort((a, b) => a.mainPart.localeCompare(b.mainPart, 'pt-BR'));
}

export async function saveCrossSell(item: CrossSellItem): Promise<void> {
  await db.crossSellMatrix.put(item);
}

export async function deleteCrossSell(id: string): Promise<void> {
  await db.crossSellMatrix.delete(id);
}

export async function getAllObjections(): Promise<ObjectionItem[]> {
  return db.objections.toArray();
}

export async function saveObjection(item: ObjectionItem): Promise<void> {
  await db.objections.put(item);
}

export async function deleteObjection(id: string): Promise<void> {
  await db.objections.delete(id);
}

export async function getAllLogisticsProtocols(): Promise<LogisticsProtocol[]> {
  return db.logisticsProtocols.toArray();
}

export async function saveLogisticsProtocol(item: LogisticsProtocol): Promise<void> {
  await db.logisticsProtocols.put(item);
}

export async function getAllAlignmentSessions(): Promise<AlignmentSession[]> {
  const items = await db.alignmentSessions.toArray();
  return items.sort((a, b) => b.date.localeCompare(a.date) || b.shift.localeCompare(a.shift));
}

export async function upsertAlignmentSession(session: AlignmentSession): Promise<void> {
  await db.alignmentSessions.put(session);
}

export async function deleteAlignmentSession(id: string): Promise<void> {
  await db.alignmentSessions.delete(id);
}

export async function getCallLogsByDate(dateISO: string): Promise<CallLog[]> {
  const items = await db.callLogs.where('date').equals(dateISO).toArray();
  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveCallLog(log: CallLog): Promise<void> {
  await db.callLogs.put(log);
}

export async function deleteCallLog(id: string): Promise<void> {
  await db.callLogs.delete(id);
}

export async function getActiveFollowUps(): Promise<ActiveFollowUp[]> {
  const items = await db.activeFollowUps.toArray();
  return items
    .filter((item) => item.status !== 'CONCLUIDO')
    .sort((a, b) => a.deadlineAt - b.deadlineAt);
}

export async function getAllFollowUps(): Promise<ActiveFollowUp[]> {
  const items = await db.activeFollowUps.toArray();
  return items.sort((a, b) => b.createdAt - a.createdAt);
}

export async function createFollowUp(params: {
  clientName: string;
  phone: string;
  partSummary: string;
  type: FollowUpType;
  durationMinutes?: number;
}): Promise<ActiveFollowUp> {
  const now = Date.now();
  const defaultMinutes: Record<FollowUpType, number> = {
    SLA_WHATSAPP_3MIN: 3,
    FOLLOWUP_ORCAMENTO_20MIN: 20,
    ENTREGA_EM_ROTA: 45,
  };
  const mins = params.durationMinutes ?? defaultMinutes[params.type];
  const item: ActiveFollowUp = {
    id: createId('sla'),
    clientName: params.clientName.trim() || 'Cliente Balcão',
    phone: params.phone.trim(),
    partSummary: params.partSummary.trim() || 'Cotação em andamento',
    type: params.type,
    createdAt: now,
    deadlineAt: now + mins * 60_000,
    status: 'PENDENTE',
  };
  await db.activeFollowUps.put(item);
  return item;
}

export async function updateFollowUpStatus(id: string, status: FollowUpStatus): Promise<void> {
  await db.activeFollowUps.update(id, { status });
}

export async function deleteFollowUp(id: string): Promise<void> {
  await db.activeFollowUps.delete(id);
}

export async function getOrCreateComboConfig(): Promise<ComboSyncConfig> {
  const existing = await db.comboSyncConfig.get('default');
  if (existing) return existing;
  await db.comboSyncConfig.put(DEFAULT_COMBO_CONFIG);
  return DEFAULT_COMBO_CONFIG;
}

export async function saveComboConfig(config: ComboSyncConfig): Promise<void> {
  await db.comboSyncConfig.put({ ...config, id: 'default' });
}
