import type { DataLang } from './data.js';
import { ACTIVITY_TEXTS } from './data/activities.js';
import { SEPA_TEXTS } from './data/status-sepa.js';
import { makeTranslator, type Translator } from './translate.js';

const translators = new Map<DataLang, Translator>();

/** One stored line of the history in the app's language; names and typed text inside it stay as they are. */
export function activityText(summary: string, lang: DataLang | null): string {
  if (!lang || !summary) return summary;
  let t = translators.get(lang);
  if (!t) translators.set(lang, (t = makeTranslator({ ...SEPA_TEXTS[lang], ...ACTIVITY_TEXTS[lang] }, { keepValues: true })));
  return t(summary);
}

/** Rows of the table `activities` with their summary in the app's language (unchanged for German and other clients). */
export function localizeActivities<T extends { summary?: any }>(rows: T[], lang: DataLang | null): T[] {
  return lang ? rows.map((r) => ({ ...r, summary: activityText(String(r.summary ?? ''), lang) })) : rows;
}
