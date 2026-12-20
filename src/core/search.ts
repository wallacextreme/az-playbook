import {
  getAllCallScripts,
  getAllCrossSell,
  getAllLogisticsProtocols,
  getAllObjections,
  getAllWhatsappTemplates,
} from '../db/repository';
import type {
  CallScript,
  CrossSellItem,
  LogisticsProtocol,
  ObjectionItem,
  WhatsappTemplate,
} from '../db/types';
import { normalizeText } from './formatters';

export type SearchResultType = 'objection' | 'cross-sell' | 'whatsapp' | 'call' | 'logistics';

export interface SearchResultItem {
  id: string;
  type: SearchResultType;
  badge: string;
  title: string;
  subtitle: string;
  copyText: string;
  score: number;
}

interface SearchIndexEntry {
  item: Omit<SearchResultItem, 'score'>;
  titleNorm: string;
  keywordsNorm: string[];
  bodyNorm: string;
  tokens: string[];
}

let cachedIndex: SearchIndexEntry[] | null = null;
let loadingPromise: Promise<SearchIndexEntry[]> | null = null;

export function invalidateSearchIndex(): void {
  cachedIndex = null;
}

function tokenize(text: string): string[] {
  return normalizeText(text)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
}

function boundedLevenshtein(a: string, b: string, maxDist: number): number {
  if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    let rowMin = curr[0];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const val = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

function buildEntry(
  item: Omit<SearchResultItem, 'score'>,
  keywords: string[],
  extraText: string,
): SearchIndexEntry {
  const titleNorm = normalizeText(item.title);
  const keywordsNorm = keywords.map(normalizeText);
  const bodyNorm = normalizeText(`${item.title} ${item.subtitle} ${extraText} ${keywords.join(' ')}`);
  const tokens = Array.from(new Set(tokenize(bodyNorm)));
  return { item, titleNorm, keywordsNorm, bodyNorm, tokens };
}

export async function ensureSearchIndex(): Promise<SearchIndexEntry[]> {
  if (cachedIndex) return cachedIndex;
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    const [scripts, templates, crossSell, objections, logistics] = await Promise.all([
      getAllCallScripts(),
      getAllWhatsappTemplates(),
      getAllCrossSell(),
      getAllObjections(),
      getAllLogisticsProtocols(),
    ]);

    const entries: SearchIndexEntry[] = [];

    objections.forEach((obj: ObjectionItem) => {
      entries.push(
        buildEntry(
          {
            id: obj.id,
            type: 'objection',
            badge: `Objeção • ${obj.category}`,
            title: obj.triggerPhrase,
            subtitle: obj.responseScript,
            copyText: obj.responseScript,
          },
          [...obj.keywords, obj.category],
          `${obj.rootCause} ${obj.counterOffer}`,
        ),
      );
    });

    crossSell.forEach((cs: CrossSellItem) => {
      entries.push(
        buildEntry(
          {
            id: cs.id,
            type: 'cross-sell',
            badge: `Agregada • ${cs.category}`,
            title: `${cs.mainPart} → ${cs.relatedItems.slice(0, 3).join(', ')}`,
            subtitle: cs.pitchPhrase,
            copyText: cs.pitchPhrase,
          },
          [...cs.keywords, cs.category, ...cs.relatedItems],
          cs.technicalReason,
        ),
      );
    });

    templates.forEach((tpl: WhatsappTemplate) => {
      entries.push(
        buildEntry(
          {
            id: tpl.id,
            type: 'whatsapp',
            badge: `WhatsApp • ${tpl.category}`,
            title: tpl.title,
            subtitle: tpl.body.replace(/\n/g, ' '),
            copyText: tpl.body,
          },
          [tpl.category, 'whatsapp', 'zap'],
          tpl.body,
        ),
      );
    });

    scripts.forEach((sc: CallScript) => {
      const fullText = sc.steps.map((s) => `${s.phase}: ${s.text}`).join('\n');
      entries.push(
        buildEntry(
          {
            id: sc.id,
            type: 'call',
            badge: `Ligação • ${sc.category}`,
            title: sc.title,
            subtitle: sc.steps[0]?.text ?? '',
            copyText: fullText,
          },
          [sc.category, 'ligacao', '10/10', '1010', 'roteiro', 'script'],
          `${fullText} ${sc.tips.join(' ')}`,
        ),
      );
    });

    logistics.forEach((lg: LogisticsProtocol) => {
      entries.push(
        buildEntry(
          {
            id: lg.id,
            type: 'logistics',
            badge: `Logística • ${lg.type}`,
            title: lg.title,
            subtitle: lg.customerMessageTemplate.replace(/\n/g, ' '),
            copyText: lg.customerMessageTemplate,
          },
          [lg.type, 'logistica', 'motoboy', 'entrega', 'troca', 'atraso'],
          lg.checklistSteps.join(' '),
        ),
      );
    });

    cachedIndex = entries;
    loadingPromise = null;
    return entries;
  })();

  return loadingPromise;
}

export async function searchAll(rawQuery: string, limit = 24): Promise<SearchResultItem[]> {
  const queryNorm = normalizeText(rawQuery);
  if (!queryNorm) return [];

  const entries = await ensureSearchIndex();
  const qTokens = tokenize(queryNorm);
  const results: SearchResultItem[] = [];

  for (const entry of entries) {
    let score = 0;

    if (entry.titleNorm.includes(queryNorm)) score += 100;
    if (entry.bodyNorm.includes(queryNorm)) score += 45;
    if (entry.keywordsNorm.some((kw) => kw.includes(queryNorm) || queryNorm.includes(kw))) {
      score += 70;
    }

    // Typo-tolerant token scoring
    if (qTokens.length > 0) {
      let matchedTokens = 0;
      for (const qt of qTokens) {
        if (entry.titleNorm.includes(qt)) {
          score += 30;
          matchedTokens += 1;
          continue;
        }
        if (entry.keywordsNorm.some((kw) => kw.startsWith(qt) || kw.includes(qt))) {
          score += 24;
          matchedTokens += 1;
          continue;
        }
        if (entry.bodyNorm.includes(qt)) {
          score += 14;
          matchedTokens += 1;
          continue;
        }
        const maxDist = qt.length >= 7 ? 2 : qt.length >= 4 ? 1 : 0;
        if (maxDist > 0) {
          const hasFuzzy = entry.tokens.some((tok) => boundedLevenshtein(qt, tok, maxDist) <= maxDist);
          if (hasFuzzy) {
            score += 10;
            matchedTokens += 1;
          }
        }
      }
      if (matchedTokens === qTokens.length && qTokens.length > 1) {
        score += 25;
      }
    }

    if (score > 0) {
      results.push({ ...entry.item, score });
    }
  }

  results.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'pt-BR'));
  return results.slice(0, limit);
}
