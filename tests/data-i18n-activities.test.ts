import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { activityText } from '../server/i18n/activities';
import { ACTIVITY_TEXTS } from '../server/i18n/data/activities';
import { PURPOSE_LABEL, SOURCE_LABEL } from '../server/services/consent-model';
import { GOALS, RESULTS } from '../server/modules/voice-outbound';
import { OUTCOMES } from '../server/services/voice-ai';
import { startTestApp } from './helpers';

/** A value nobody translates: a name, an amount, a date. */
const VALUE = 'Xy7';
/** Functions that hand their sentence on to logActivity(), and which argument it is. */
const HELPERS: Record<string, Record<string, number>> = {
  'modules/dunning-billing.ts': { note: 2 },
  'modules/stripe.ts': { flag: 0 },
  'services/pay-registry.ts': { flag: 0 },
  'services/community-tiers.ts': { log: 4 },
  'services/webinar-track.ts': { note: 4 },
};

/** Every text an expression can become: both sides of `a ? b : c`, template literals filled with VALUE. */
function texts(node: ts.Expression): string[] {
  if (ts.isParenthesizedExpression(node)) return texts(node.expression);
  if (ts.isStringLiteralLike(node)) return [node.text];
  if (ts.isConditionalExpression(node)) return [...texts(node.whenTrue), ...texts(node.whenFalse)];
  if (ts.isBinaryExpression(node) && ['??', '||'].includes(node.operatorToken.getText())) return [...texts(node.left), ...texts(node.right)];
  if (ts.isCallExpression(node) && ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 'slice') return texts(node.expression.expression);
  if (ts.isTemplateExpression(node)) {
    let out = [node.head.text];
    for (const span of node.templateSpans) out = out.flatMap((a) => texts(span.expression).map((b) => a + b + span.literal.text));
    return out;
  }
  return [VALUE];
}

function sentences(): { at: string; text: string }[] {
  const root = join(__dirname, '../server');
  const out: { at: string; text: string }[] = [];
  const files = (dir: string): string[] => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? files(join(dir, f)) : f.endsWith('.ts') ? [join(dir, f)] : []));
  for (const file of files(root)) {
    const src = readFileSync(file, 'utf8');
    if (!src.includes('logActivity(')) continue;
    const rel = file.slice(root.length + 1).replaceAll('\\', '/');
    const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true);
    const visit = (n: ts.Node) => {
      if (ts.isCallExpression(n)) {
        const name = ts.isPropertyAccessExpression(n.expression) ? n.expression.name.text : n.expression.getText(sf);
        const arg = n.arguments[name === 'logActivity' ? 4 : (HELPERS[rel]?.[name] ?? -1)];
        if (arg) for (const text of texts(arg)) out.push({ at: `${rel}:${sf.getLineAndCharacterOfPosition(n.pos).line + 1}`, text });
      }
      n.forEachChild(visit);
    };
    visit(sf);
  }
  return out;
}

/** Values that change the sentence around them: these lines are known with their real values, not with any value. */
const FIXED: Record<string, string[]> = {
  'Termin: Xy7': ['confirmed', 'cancelled', 'showed', 'noshow', 'blocked'].map((x) => `Termin: ${x}`),
  'Als Xy7 markiert und blockiert': ['Spam', 'Belästigung', 'Sonstiges'].map((x) => `Als ${x} markiert und blockiert`),
  'Xy7 nicht zugestellt': ['E-Mail nicht zugestellt', 'SMS nicht zugestellt'],
  'Xy7 nicht zugestellt: Xy7': ['E-Mail nicht zugestellt: Xy7', 'SMS nicht zugestellt: Xy7'],
  'Willkommen in „Xy7“ (Xy7)': ['Nachricht', 'Beitrag', 'Nachricht und Beitrag'].map((x) => `Willkommen in „Xy7“ (${x})`),
  'Abweichende Xy7 aus „Xy7“ nicht übernommen (unbestätigt): Xy7': ['E-Mail-Adresse', 'Telefonnummer'].map((x) => `Abweichende ${x} aus „Xy7“ nicht übernommen (unbestätigt): Xy7`),
  '„Nicht stören“: Xy7': ['„Nicht stören“: 5 Zustellversuche in Folge fehlgeschlagen (Soft Bounce)'],
  '„Xy7“ ist jetzt Xy7': ['open', 'won', 'lost', 'abandoned'].map((x) => `„Xy7“ ist jetzt ${x}`),
  '„Xy7“ ist jetzt Xy7 (Grund: Xy7)': ['„Xy7“ ist jetzt lost (Grund: Xy7)'],
  'SEPA-Mandat Xy7 erfasst (Xy7, Xy7)': ['wiederkehrend', 'einmalig'].map((x) => `SEPA-Mandat Xy7 erfasst (Xy7, ${x})`),
  'Xy7 – Rechnung Xy7 ist wieder offen': ['Rücklastschrift AC04: Xy7 – Rechnung Xy7 ist wieder offen'],
};

describe("the contact's history in the app's language", () => {
  it('knows every sentence logActivity() can store', () => {
    const all = sentences();
    expect(all.length).toBeGreaterThan(300);
    // what is left without the values has words: a sentence, not just "title: text"
    const worded = all.filter((s) => /\p{L}{2}/u.test(s.text.replaceAll(VALUE, ''))).flatMap((s) => (FIXED[s.text] ?? [s.text]).map((text) => ({ ...s, text })));
    expect(worded.filter((s) => activityText(s.text, 'fr') === s.text).map((s) => `${s.at} ${s.text}`)).toEqual([]);
  });

  it('knows the fixed values inside the sentences', () => {
    const values = [...Object.values(PURPOSE_LABEL), ...Object.values(SOURCE_LABEL), ...Object.values(OUTCOMES), ...Object.values(RESULTS), ...Object.values(GOALS).map((g) => g.label)];
    expect(values.filter((v) => !(v in ACTIVITY_TEXTS.fr) && !['API', 'Community', 'Funnel', 'Webinar'].includes(v))).toEqual([]);
  });

  it('translates the sentence and keeps what people typed', () => {
    const fr = (s: string) => activityText(s, 'fr').replace(/\u00a0/g, ' ');
    expect(fr('Tag „kunde“ hinzugefügt')).toBe('Tag « kunde » ajouté');
    expect(fr('Vertrag „Wartung für die Anlage“ geöffnet von Max')).toBe('Contrat « Wartung für die Anlage » ouvert par Max');
    expect(fr('Ort: Köln → Bonn · Workflow „Umzug“')).toBe('Ville : Köln → Bonn · Workflow « Umzug »');
    expect(fr('Einwilligung erteilt: E-Mail · Newsletter, Werbung & Angebote – Formular „Kontakt“')).toBe('Consentement donné : E-mail · Newsletter, Publicité et offres (Formulaire « Kontakt »)');
    expect(activityText('SMS gesendet', 'en')).toBe('SMS sent');
    expect(activityText('SMS gesendet', 'es')).toBe('SMS enviado');
    // not one of ours (imported from another CRM): left alone as a whole
    expect(fr('Telefonat mit Frau Muster · Notiz hinzugefügt')).toBe('Telefonat mit Frau Muster · Notiz hinzugefügt');
    expect(activityText('Notiz hinzugefügt', null)).toBe('Notiz hinzugefügt');
  });

  it('answers in the language of the web app; the API and the database keep German', async () => {
    const t = await startTestApp();
    try {
      await t.setup();
      const FR = { 'x-pghl-lang': 'fr' };
      const c = (await t.api.post('/api/contacts', { first_name: 'Ada', email: 'ada@example.com', tags: ['vip'] })).data;
      await t.api.post(`/api/contacts/${c.id}/notes`, { body: 'Notiz hinzugefügt' });
      const lines = async (path: string, h?: Record<string, string>) => {
        const d = (await t.api.get(path, h)).data;
        return (d.activities ?? d).map((a: { summary: string }) => a.summary) as string[];
      };
      expect(await lines(`/api/contacts/${c.id}`, FR)).toContain('Note ajoutée');
      expect(await lines(`/api/contacts/${c.id}`)).toContain('Notiz hinzugefügt');
      expect(await lines('/api/activities', FR)).toContain('Note ajoutée');
      const recipes = async (h?: Record<string, string>) => (await t.api.get('/api/workflows/meta', h)).data.recipes as { key: string; name: string }[];
      const [de, fr] = [await recipes(), await recipes(FR)];
      expect(de.length).toBeGreaterThanOrEqual(10);
      expect(fr.filter((r, i) => r.name === de[i].name)).toEqual([]);
      expect((await t.api.get(`/api/contacts/${c.id}`, FR)).data.notes[0].body).toBe('Notiz hinzugefügt');
    } finally {
      await t.close();
    }
  });
});
