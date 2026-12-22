import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { PERMISSIONS } from '../server/core/permissions';
import { dataLang, dataText, localizeData, type DataDict } from '../server/i18n/data';
import * as LISTS from '../server/i18n/data/fixed-lists';
import { REFERRAL_CATEGORIES } from '../server/modules/referrals';
import { ROLE_PRESETS } from '../server/modules/role-templates';
import { CHANNEL_LABEL, PURPOSE_LABEL } from '../server/services/consent-model';
import { MCP_PRESETS } from '../server/services/mcp-presets';
import { PLAN_INFO } from '../server/services/mk-warmup';
import { DEP_LABELS } from '../server/services/pm-schedule';
import { startTestApp } from './helpers';

const DICT: DataDict = {
  en: { 'Kein Stripe-Schlüssel': 'No Stripe key', 'Fehlt: {v0}': 'Missing: {v0}', 'Auth Token': 'Auth token', Zahlungen: 'Payments' },
  es: { 'Kein Stripe-Schlüssel': 'Sin clave de Stripe', 'Fehlt: {v0}': 'Falta: {v0}', 'Auth Token': 'Token de autenticación', Zahlungen: 'Pagos' },
  fr: { 'Kein Stripe-Schlüssel': 'Aucune clé Stripe', 'Fehlt: {v0}': 'Il manque : {v0}', 'Auth Token': "Jeton d'authentification", Zahlungen: 'Paiements' },
};

describe('server texts in the web app language', () => {
  it('reads the language from the x-pghl-lang header only for en, es and fr', () => {
    expect(dataLang({ headers: { 'x-pghl-lang': 'es' } } as never)).toBe('es');
    expect(dataLang({ headers: { 'x-pghl-lang': 'en' } } as never)).toBe('en');
    expect(dataLang({ headers: { 'x-pghl-lang': 'fr' } } as never)).toBe('fr');
    expect(dataLang({ headers: { 'x-pghl-lang': 'de' } } as never)).toBeNull();
    expect(dataLang({ headers: {} } as never)).toBeNull();
    expect(dataLang(undefined)).toBeNull();
  });

  it('translates only the named fields and leaves ids, values and unknown texts alone', () => {
    const body = {
      items: [
        { key: 'Zahlungen', category: 'Zahlungen', status: { detail: 'Kein Stripe-Schlüssel' } },
        { key: 'x', category: 'Eigene Kategorie', status: { detail: 'Fehlt: Auth Token' } },
      ],
      missing: ['Auth Token'],
    };
    const es = localizeData(body, 'es', DICT, ['category', 'detail', 'missing']);
    expect(es.items[0]).toEqual({ key: 'Zahlungen', category: 'Pagos', status: { detail: 'Sin clave de Stripe' } });
    expect(es.items[1]).toEqual({ key: 'x', category: 'Eigene Kategorie', status: { detail: 'Falta: Token de autenticación' } });
    expect(es.missing).toEqual(['Token de autenticación']);
    expect(body.items[0].category).toBe('Zahlungen');
    expect(localizeData(body, null, DICT, ['category'])).toBe(body);
    expect(dataText('Zahlungen', 'en', DICT)).toBe('Payments');
    expect(dataText('Fehlt: Auth Token', 'fr', DICT)).toBe("Il manque : Jeton d'authentification");
    expect(dataText('Fehlt: Liste des clients', 'fr', DICT)).toBe('Il manque : Liste des clients');
    expect(dataText('Fehlt: der Name', 'fr', DICT)).toBe('Fehlt: der Name');
    expect(dataText('Zahlungen', null, DICT)).toBe('Zahlungen');
  });
});

describe('every area dictionary under server/i18n/data', () => {
  const dir = join(__dirname, '../server/i18n/data');
  const files = readdirSync(dir).filter((f) => f.endsWith('.ts'));

  it.each(files)('%s has the same German keys in English, Spanish and French, with the same placeholders', async (file) => {
    const mod = (await import(pathToFileURL(join(dir, file)).href)) as Record<string, unknown>;
    const dicts = Object.values(mod).filter((v): v is DataDict => !!v && typeof v === 'object' && 'en' in v && 'es' in v && 'fr' in v);
    expect(dicts.length).toBeGreaterThan(0);
    for (const d of dicts) {
      expect(Object.keys(d.es)).toEqual(Object.keys(d.en));
      expect(Object.keys(d.fr)).toEqual(Object.keys(d.en));
      for (const [de, en] of Object.entries(d.en)) {
        const es = d.es[de];
        const fr = d.fr[de];
        expect(en.trim(), de).not.toBe('');
        expect(es.trim(), de).not.toBe('');
        expect(fr.trim(), de).not.toBe('');
        const marks = (s: string) => (s.match(/\{v\d\}/g) ?? []).sort().join();
        expect(marks(en), `${de} (en)`).toBe(marks(de));
        expect(marks(es), `${de} (es)`).toBe(marks(de));
        expect(marks(fr), `${de} (fr)`).toBe(marks(de));
      }
    }
  });
});

describe('fixed lists (server/i18n/data/fixed-lists.ts)', () => {
  it('knows every German text of the lists', () => {
    const missing = (texts: readonly string[], dict: DataDict) => texts.filter((x) => !(x in dict.fr));
    expect(missing(Object.values(PERMISSIONS), LISTS.PERMISSION_TEXTS)).toEqual([]);
    expect(missing(ROLE_PRESETS.flatMap((p) => [p.name, p.description]), LISTS.ROLE_PRESET_TEXTS)).toEqual([]);
    expect(missing(Object.values(DEP_LABELS), LISTS.DEPENDENCY_TEXTS)).toEqual([]);
    expect(missing(Object.values(PLAN_INFO).flatMap((p) => [p.label, p.text]), LISTS.WARMUP_PLAN_TEXTS)).toEqual([]);
    expect(missing([...Object.values(CHANNEL_LABEL), ...Object.values(PURPOSE_LABEL)], LISTS.CONSENT_LABEL_TEXTS)).toEqual([]);
    expect(missing(REFERRAL_CATEGORIES, LISTS.REFERRAL_CATEGORY_TEXTS)).toEqual([]);
    expect(missing(MCP_PRESETS.flatMap((p) => [p.note, ...(p.token_hint ? [p.token_hint] : [])]), LISTS.MCP_PRESET_TEXTS)).toEqual([]);
  });

  it('answers in French with the header and in German without it', async () => {
    const t = await startTestApp();
    try {
      await t.setup();
      const FR = { 'x-pghl-lang': 'fr' };
      const both = async (path: string) => [(await t.api.get(path, FR)).data, (await t.api.get(path)).data];

      const [permFr, permDe] = await both('/api/permissions');
      expect(permFr.dashboard).toBe('Tableau de bord');
      expect(permDe).toEqual(PERMISSIONS);
      const [rolesFr, rolesDe] = await both('/api/role-templates');
      expect(rolesFr.presets[0]).toMatchObject({ key: 'sales', name: 'Ventes', permissions: ROLE_PRESETS[0].permissions });
      expect(rolesFr.permissions).toEqual(permFr);
      expect(rolesDe).toMatchObject({ presets: ROLE_PRESETS, permissions: PERMISSIONS });
      const [pmFr, pmDe] = await both('/api/pm/meta');
      expect(pmFr.dependency_types[0]).toEqual({ type: 'FS', label: 'Fin → début' });
      expect(pmDe.dependency_types[0]).toEqual({ type: 'FS', label: 'Ende → Start' });
      const [warmFr, warmDe] = await both('/api/deliverability/warmup');
      expect(warmFr.plans[0]).toMatchObject({ key: 'conservative', label: 'Prudent (environ 6 semaines)' });
      expect(warmDe.plans[0].label).toBe(PLAN_INFO.conservative.label);
      const [consentFr, consentDe] = await both('/api/consent/settings');
      expect(consentFr.channels[0].purposes[1]).toEqual({ key: 'marketing', label: 'Publicité et offres' });
      expect(consentDe.channels[0].purposes[1].label).toBe('Werbung & Angebote');
      expect(consentFr.settings).toEqual(consentDe.settings);
      const [mcpFr, mcpDe] = await both('/api/mcp-presets');
      expect(mcpFr.presets[0]).toMatchObject({ name: 'AnythingMCP (auto-hébergé)', url: MCP_PRESETS[0].url });
      expect(mcpDe.presets).toEqual(MCP_PRESETS);

      // The page filters rows by the category's text – also with the answer of a write, which it takes over.
      const [refFr, refDe] = await both('/api/agency/referrals');
      const saved = await (await t.api.raw('/api/agency/referrals', { method: 'PUT', headers: { ...FR, 'content-type': 'application/json', 'x-pghl': '1', cookie: t.api.cookie }, body: '{"enabled":true}' })).json();
      for (const r of [refFr, saved]) {
        expect(r.categories[0]).toBe("Modèles d'IA");
        expect(r.providers.filter((p: any) => !r.categories.includes(p.category))).toEqual([]);
      }
      expect(refDe.categories).toEqual([...REFERRAL_CATEGORIES]);
    } finally {
      await t.close();
    }
  });
});
