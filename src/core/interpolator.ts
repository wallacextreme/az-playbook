import { escapeHtml } from './formatters';

export interface TemplateVariables {
  oficina?: string;
  contato?: string;
  nome?: string;
  peca?: string;
  marca?: string;
  valor?: string;
  prazo?: string;
  aplicacao?: string;
  coordenador?: string;
  loja?: string;
  horario?: string;
}

const TOKEN_REGEX = /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g;

function resolveValue(key: string, vars: TemplateVariables): string | undefined {
  const normalized = key.toLowerCase();
  if (normalized === 'nome') {
    const val = vars.nome || vars.contato;
    return val && val.trim() ? val.trim() : undefined;
  }
  if (normalized === 'contato') {
    const val = vars.contato || vars.nome;
    return val && val.trim() ? val.trim() : undefined;
  }
  const map: Record<string, string | undefined> = {
    oficina: vars.oficina,
    peca: vars.peca,
    marca: vars.marca,
    valor: vars.valor,
    prazo: vars.prazo,
    aplicacao: vars.aplicacao,
    coordenador: vars.coordenador,
    loja: vars.loja,
    horario: vars.horario,
  };
  const found = map[normalized];
  return found && found.trim() ? found.trim() : undefined;
}

export function interpolateText(template: string, vars: TemplateVariables): string {
  return template.replace(TOKEN_REGEX, (match, rawKey: string) => {
    const resolved = resolveValue(rawKey, vars);
    return resolved ?? match;
  });
}

export function interpolatePreviewHtml(template: string, vars: TemplateVariables): string {
  let result = '';
  let lastIndex = 0;
  const regex = new RegExp(TOKEN_REGEX.source, 'g');
  let match: RegExpExecArray | null = regex.exec(template);

  while (match !== null) {
    result += escapeHtml(template.slice(lastIndex, match.index));
    const key = match[1];
    const resolved = resolveValue(key, vars);
    if (resolved) {
      result += `<span class="font-semibold text-emerald-700 dark:text-emerald-300">${escapeHtml(resolved)}</span>`;
    } else {
      result += `<span class="inline-flex items-center rounded-md bg-orange-500/20 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-orange-700 dark:text-orange-300">{{${escapeHtml(key)}}}</span>`;
    }
    lastIndex = regex.lastIndex;
    match = regex.exec(template);
  }

  result += escapeHtml(template.slice(lastIndex));
  return result.replace(/\n/g, '<br />');
}
