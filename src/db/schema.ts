import Dexie, { type Table } from 'dexie';
import type {
  ActiveFollowUp,
  AlignmentSession,
  CallLog,
  CallScript,
  ComboSyncConfig,
  CrossSellItem,
  LogisticsProtocol,
  ObjectionItem,
  WhatsappTemplate,
} from './types';

export class AZPlaybookDB extends Dexie {
  callScripts!: Table<CallScript, string>;
  whatsappTemplates!: Table<WhatsappTemplate, string>;
  crossSellMatrix!: Table<CrossSellItem, string>;
  objections!: Table<ObjectionItem, string>;
  alignmentSessions!: Table<AlignmentSession, string>;
  logisticsProtocols!: Table<LogisticsProtocol, string>;
  activeFollowUps!: Table<ActiveFollowUp, string>;
  comboSyncConfig!: Table<ComboSyncConfig, string>;
  callLogs!: Table<CallLog, string>;

  constructor() {
    super('az-playbook-db');
    this.version(1).stores({
      callScripts: 'id, category, isFavorite',
      whatsappTemplates: 'id, category, usageCount',
      crossSellMatrix: 'id, category, *keywords',
      objections: 'id, category, *keywords',
      alignmentSessions: 'id, date, shift',
      logisticsProtocols: 'id, type',
      activeFollowUps: 'id, type, status, deadlineAt',
      comboSyncConfig: 'id',
      callLogs: 'id, date, category, outcome',
    });
  }
}

export const db = new AZPlaybookDB();
