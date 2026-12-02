import rawEsfmReadingsSql from './esfmReadingsOfficial.sql?raw';

export interface OfficialReadingPassage {
  readonly id?: string;
  readonly title: string;
  readonly pageReference?: string;
  readonly contentMarkdown: string;
}

const PLACEHOLDER_PREFIX =
  'Fragmento y texto de lectura oficial para el análisis de las preguntas asociadas';

const normalizeTitleKey = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const unescapeSqlString = (raw: string): string => raw.replace(/''/g, "'").trim();

/**
 * Parsea los 10 artículos completos desde esfmReadingsOfficial.sql (fuente única de verdad).
 */
function parseOfficialReadingsFromSql(sqlText: string): Map<string, OfficialReadingPassage> {
  const map = new Map<string, OfficialReadingPassage>();

  // 1) Bloques UPDATE public.lecturas_base SET contenido_markdown = '...', pagina_referencia = '...' WHERE id = '...' OR titulo = '...';
  const updateRegex =
    /UPDATE\s+public\.lecturas_base\s+SET\s+contenido_markdown\s*=\s*'((?:''|[^'])*)',\s*pagina_referencia\s*=\s*'([^']*)'\s+WHERE\s+id\s*=\s*'([^']*)'\s+OR\s+titulo\s*=\s*'((?:''|[^'])*)';/g;

  let match: RegExpExecArray | null;
  while ((match = updateRegex.exec(sqlText)) !== null) {
    const contentMarkdown = unescapeSqlString(match[1]);
    const pageReference = match[2].trim();
    const id = match[3].trim();
    const title = unescapeSqlString(match[4]);
    map.set(normalizeTitleKey(title), { id, title, pageReference, contentMarkdown });
  }

  // 2) Bloques INSERT INTO public.lecturas_base (...) VALUES ('id', 'mat', 'inst', 'libro', 'titulo', 'contenido', 'autor', 'pag', 180)
  const insertRegex =
    /INSERT\s+INTO\s+public\.lecturas_base\s*\([^)]+\)\s*VALUES\s*\(\s*'([^']*)',\s*'[^']*',\s*'[^']*',\s*'[^']*',\s*'((?:''|[^'])*)',\s*'((?:''|[^'])*)',\s*'[^']*',\s*'([^']*)',\s*\d+\s*\)/g;

  while ((match = insertRegex.exec(sqlText)) !== null) {
    const id = match[1].trim();
    const title = unescapeSqlString(match[2]);
    const contentMarkdown = unescapeSqlString(match[3]);
    const pageReference = match[4].trim();
    map.set(normalizeTitleKey(title), { id, title, pageReference, contentMarkdown });
  }

  return map;
}

const PASSAGES_BY_TITLE = parseOfficialReadingsFromSql(rawEsfmReadingsSql);

export function findOfficialReadingPassage(title?: string | null): OfficialReadingPassage | undefined {
  if (!title) return undefined;
  return PASSAGES_BY_TITLE.get(normalizeTitleKey(title));
}

export function resolveRealReadingContent(
  title: string,
  currentContent?: string | null,
  fallbackText?: string
): string {
  const trimmed = (currentContent || '').trim();
  const isGeneric =
    !trimmed ||
    trimmed.startsWith(PLACEHOLDER_PREFIX) ||
    trimmed.startsWith('Fragmento y texto de lectura oficial.');
  if (!isGeneric) return trimmed;

  const official = findOfficialReadingPassage(title);
  if (official) return official.contentMarkdown;

  return trimmed || fallbackText || '';
}
