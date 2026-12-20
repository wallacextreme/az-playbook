import { formatCurrencyBRL, sanitizePhoneBR } from './formatters';

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const sanitized = sanitizePhoneBR(phone);
  const encoded = encodeURIComponent(text);
  if (sanitized) {
    return `https://wa.me/${sanitized}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export interface QuoteDraftInput {
  storeName: string;
  clientName: string;
  contactName: string;
  partName: string;
  brand: string;
  applicationConfirmed: string;
  priceValue: number;
  deliveryEta: string;
  crossSellNotes: string[];
}

export function composeStructuredQuote(input: QuoteDraftInput): string {
  const lines: string[] = [];
  const headerStore = input.storeName.trim() || 'AZ Autopeças B2B';
  lines.push(`*ORÇAMENTO — ${headerStore}*`);

  if (input.clientName.trim() || input.contactName.trim()) {
    const who = [input.clientName.trim(), input.contactName.trim() ? `(${input.contactName.trim()})` : '']
      .filter(Boolean)
      .join(' ');
    lines.push(`Cliente: ${who}`);
  }

  lines.push('');
  lines.push(`• *Peça:* ${input.partName.trim() || '[definir peça]'}`);
  if (input.brand.trim()) lines.push(`• *Marca:* ${input.brand.trim()}`);
  if (input.applicationConfirmed.trim()) {
    lines.push(`• *Aplicação confirmada:* ${input.applicationConfirmed.trim()}`);
  }
  lines.push(`• *Valor:* ${input.priceValue > 0 ? formatCurrencyBRL(input.priceValue) : '[informar valor]'}`);
  lines.push(`• *Prazo motoboy:* ${input.deliveryEta.trim() || '[ex: 40 min na próxima rota]'}`);

  if (input.crossSellNotes.length > 0) {
    lines.push('');
    lines.push('*Recomendação técnica (protege garantia):*');
    input.crossSellNotes.forEach((item) => {
      lines.push(`+ ${item}`);
    });
  }

  lines.push('');
  lines.push('Confirmando agora, já separo no balcão e libero na próxima saída! 🚀');
  return lines.join('\n');
}
