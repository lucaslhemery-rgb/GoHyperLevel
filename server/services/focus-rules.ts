/**
 * Fokus-Modus without a language model: German, English, Spanish and French keywords → the Living Boards widgets that answer the question
 * best. Pure (no app, no database). The module validates the plan against the widget catalogue and reads every number through the
 * viewer's own rights – the rules only pick widgets and their settings, exactly like the model would.
 */

export type Lang = 'de' | 'en' | 'es' | 'fr';
export type Intent = 'deals' | 'revenue' | 'overdue' | 'tasks' | 'appointments' | 'contacts' | 'inbox' | 'tickets' | 'overview';
export interface PlannedTile {
  type: string;
  title: string;
  config: Record<string, unknown>;
  /** Part of the general overview: left out when the viewer may not see it (instead of a locked card). */
  optional?: boolean;
}
export interface RulePlan {
  intents: Intent[];
  /** The question matched no intent of its own (and no earlier question it follows up on): the overview. */
  fallback: boolean;
  say: string;
  tiles: PlannedTile[];
  /** The person asked for something to be done (send, create, change …): Fokus only shows – the HyperLevel Agent can take over. */
  action: string | null;
}

/** Lower case, umlauts and accents folded (ü → u, ß → ss), single spaces. */
export const fold = (s: string) =>
  s
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// Spanish and French keywords are folded too ("reunión" → "reunion", "año" → "ano", "tâche" → "tache").
const INTENTS: [Intent, RegExp][] = [
  ['overdue', /(uberfallig|ueberfaellig|overdue|verspatet|in verzug|ruckstand|liegen ?geblieben|\blate\b|vencid|atrasad|retrasad|\ben retard\b|impaye)/],
  ['deals', /(\bdeals?\b|opportunit|pipeline|verkaufschance|\bchancen?\b|abschluss|abschlusse|\bsales\b|forecast|prognose|oportunidad|\bventas?\b|pronostico|\bventes?\b|prevision)/],
  ['revenue', /(umsatz|umsatze|einnahme|erlos|revenue|rechnung|invoice|bezahlt|\bpaid\b|\bmrr\b|income|\bcash\b|verdient|earned|ingreso|factura|\bpagad|ganancia|chiffre d.affaires|factur|encaisse|recettes?\b)/],
  ['tasks', /(aufgabe|\btasks?\b|to-?dos?\b|to do\b|erledigen|\bfallig|\bdue\b|tarea|por hacer|\bpendientes\b|\btaches?\b|a faire\b)/],
  ['appointments', /(termin|kalender|meeting|appointment|calendar|besprechung|agenda|\bcitas?\b|calendario|reunion|rendez.vous|\brdv\b|calendrier)/],
  ['contacts', /(kontakt|\bleads?\b|contact|neukunde|neue kunden|new customers|anmeldung|sign ?ups?\b|clientes nuevos|nuevos clientes|\bregistros?\b|nouveaux clients|\binscriptions?\b)/],
  ['inbox', /(nachricht|ungelesen|unread|\bmessages?\b|posteingang|inbox|\be-?mails?\b|\bmails?\b|konversation|conversation|\bchats?\b|whatsapp|\bsms\b|mensaje|sin leer|no leid|bandeja de entrada|conversacion|\bcorreos?\b|non lue?s?\b|boite de reception|courriel)/],
  ['tickets', /(ticket|\bsupport\b|helpdesk|kundenanfrage|soporte|mesa de ayuda|\bassistance\b)/],
];
const OVERVIEW = /(uberblick|ueberblick|ubersicht|overview|dashboard|zusammenfassung|summary|briefing|was steht an|tagesplan|my day|mein tag|wie lauft|how am i doing|resumen|vista general|mi dia|como voy|como va|vue d.ensemble|\bapercu\b|tableau de bord|ma journee|resume du jour|ou j.en suis)/;

/** Verbs that ask for something to be done – unless the sentence asks to see something ("Zeig mir …", "Was …"). */
const ACTION =
  /\b(schick|schicke|schicken|sende|senden|verschicke|send|schreib|schreibe|write|erstelle|erstellen|create|anlegen|lege|losche|loschen|delete|entferne|remove|verschiebe|verschieben|move|buche|buchen|book|rufe|anrufen|antworte|antworten|reply|markiere|markieren|zuweisen|assign|aktualisiere|aktualisieren|update|einplanen|schedule|erinnere|remind|storniere|stornieren|archiviere|archive|envia|enviale|enviar|manda|mandale|mandar|escribe|escribele|escribir|crea|crear|borra|borrar|elimina|eliminar|mueve|mover|reserva|reservar|llama|llamar|responde|responder|marca|marcar|asigna|asignar|actualiza|actualizar|programa|programar|recuerda|recuerdale|recordar|cancela|cancelar|archiva|archivar|envoie|envoyer|envoyez|ecris|ecrire|ecrivez|cree|creer|creez|supprime|supprimer|supprimez|efface|effacer|effacez|deplace|deplacer|deplacez|reserver|reservez|appelle|appeler|appelez|reponds|repondre|repondez|marquer|marquez|attribue|attribuer|attribuez|programmer|programmez|rappelle|rappeler|rappelez|annule|annuler|annulez|archiver|archivez|relancer|relancez)\b/;
const VIEW = /\b(zeig|zeige|zeigen|show|liste|list|ubersicht|overview|wie ?viele?|how many|how much|was|what|welche|which|gibt es|anzeigen|sehen|see|muestra|muestrame|ensename|lista|cuantos?|cuantas?|cuales?|hay|ver|mostrar|montre|montrer|montrez|affiche|afficher|affichez|combien|quels?|quelles?|voir)\b/;

const MINE = /\b(meine?|meinen|meinem|meiner|mir zugewiesen|my|mine|mis|mios|mias)\b/;
// "mes" is a month in Spanish and "hier" means here in German: these two count in French only
const MINE_FR = /\b(mes|mon|ma|miens?|miennes?|a moi)\b/;
const YESTERDAY_FR = /\bhier\b/;
const ALL = /\b(alle|alles|team|gesamt|everyone|everybody|all|todas|todos los|todo el|equipo|tous|toutes|equipe|tout le monde)\b/;

const RANGES: [string, RegExp][] = [
  ['today', /\b(heute|today|heutigen?|hoy|aujourd.hui|du jour)\b/],
  ['yesterday', /\b(gestern|yesterday|ayer)\b/],
  ['last_12_months', /(letzten? 12 monate|last 12 months|ultimos 12 meses|12 derniers mois)/],
  ['last_month', /(letzten monat|letzter monat|vormonat|vorigen monat|last month|previous month|mes pasado|ultimo mes|mes anterior|mois dernier|mois passe|mois precedent)/],
  ['last_7_days', /(letzten? 7 tage|last 7 days|letzte woche|last week|ultimos 7 dias|semana pasada|ultima semana|7 derniers jours|semaine derniere|semaine passee)/],
  ['this_week', /(diese woche|dieser woche|this week|\bwoche\b|\bweek\b|esta semana|\bsemana\b|\bsemaine\b)/],
  ['this_month', /(diesen monat|dieser monat|diesem monat|this month|\bmonat\b|\bmonth\b|este mes|\bmes\b|\bmois\b)/],
  ['this_quarter', /(quartal|quarter|trimestre)/],
  ['this_year', /(dieses jahr|diesem jahr|this year|\bjahr\b|\byear\b|este ano|\bano\b|\bannee\b)/],
];
const RANGE_LABEL: Record<string, [de: string, en: string, es: string, fr: string]> = {
  today: ['heute', 'today', 'hoy', "aujourd'hui"],
  yesterday: ['gestern', 'yesterday', 'ayer', 'hier'],
  this_week: ['diese Woche', 'this week', 'esta semana', 'cette semaine'],
  last_7_days: ['in den letzten 7 Tagen', 'in the last 7 days', 'en los últimos 7 días', 'sur les 7 derniers jours'],
  last_30_days: ['in den letzten 30 Tagen', 'in the last 30 days', 'en los últimos 30 días', 'sur les 30 derniers jours'],
  last_90_days: ['in den letzten 90 Tagen', 'in the last 90 days', 'en los últimos 90 días', 'sur les 90 derniers jours'],
  this_month: ['diesen Monat', 'this month', 'este mes', 'ce mois-ci'],
  last_month: ['im letzten Monat', 'last month', 'el mes pasado', 'le mois dernier'],
  this_quarter: ['in diesem Quartal', 'this quarter', 'este trimestre', 'ce trimestre'],
  last_12_months: ['in den letzten 12 Monaten', 'in the last 12 months', 'en los últimos 12 meses', 'sur les 12 derniers mois'],
  this_year: ['dieses Jahr', 'this year', 'este año', 'cette année'],
};
export const rangeWords = (range: string, lang: Lang) => RANGE_LABEL[range]?.[lang === 'en' ? 1 : lang === 'es' ? 2 : lang === 'fr' ? 3 : 0] ?? '';

interface Mods {
  /** true = only mine, false = everybody's, null = the widget's default */
  mine: boolean | null;
  range: string | null;
  tomorrow: boolean;
}

const intentsOf = (t: string): Intent[] => INTENTS.filter(([, r]) => r.test(t)).map(([i]) => i);
function modsOf(t: string, lang: Lang): Mods {
  return {
    mine: MINE.test(t) || (lang === 'fr' && MINE_FR.test(t)) ? true : ALL.test(t) ? false : null,
    range: lang === 'fr' && YESTERDAY_FR.test(t) ? 'yesterday' : (RANGES.find(([, r]) => r.test(t))?.[0] ?? null),
    tomorrow: /\b(morgen|tomorrow|manana|demain)\b/.test(t) && !/guten morgen|good morning|esta manana|por la manana/.test(t),
  };
}

const tile = (type: string, title: string, config: Record<string, unknown> = {}, optional = false): PlannedTile => ({ type, title, config, ...(optional ? { optional } : {}) });

/** The widgets for one intent, in the order they are shown (the key figures first). */
type Words = (de: string, en: string, es: string, fr: string) => string;

function tilesFor(intent: Intent, m: Mods, L: Words): PlannedTile[] {
  const mine = m.mine === true;
  switch (intent) {
    case 'deals':
      return [
        tile('kpi', L('Offener Pipeline-Wert', 'Open pipeline value', 'Valor del pipeline abierto', 'Valeur du pipeline ouvert'), { preset: 'open_pipeline_value' }),
        tile('kpi', L('Offene Deals', 'Open deals', 'Oportunidades abiertas', 'Opportunités ouvertes'), { preset: 'open_deals' }),
        tile('list', mine ? L('Meine offenen Deals nach Wert', 'My open deals by value', 'Mis oportunidades abiertas por valor', 'Mes opportunités ouvertes par valeur') : L('Offene Deals nach Wert', 'Open deals by value', 'Oportunidades abiertas por valor', 'Opportunités ouvertes par valeur'), { entity: 'deals', status: 'open', sort: 'value', limit: 8, mine }),
        tile('pipeline', L('Pipeline', 'Pipeline', 'Pipeline', 'Pipeline'), { status: 'open' }),
      ];
    case 'revenue': {
      const range = m.range ?? 'this_month';
      return [
        tile('kpi', L('Bezahlter Umsatz', 'Paid revenue', 'Ingresos cobrados', 'Chiffre d\'affaires encaissé'), { preset: 'paid_revenue', range }),
        tile('kpi', L('Gewonnener Umsatz', 'Won revenue', 'Ingresos ganados', 'Chiffre d\'affaires signé'), { preset: 'won_revenue', range }),
        tile('kpi', L('Offene Rechnungen', 'Open invoices', 'Facturas pendientes', 'Factures à encaisser'), { preset: 'open_invoices' }),
        tile('chart', L('Umsatz je Monat', 'Revenue by month', 'Ingresos por mes', 'Chiffre d\'affaires par mois'), { preset: 'revenue_by_month' }),
      ];
    }
    case 'overdue':
      return [
        tile('kpi', L('Überfällige Aufgaben', 'Overdue tasks', 'Tareas vencidas', 'Tâches en retard'), { preset: 'overdue_tasks' }),
        tile('kpi', L('Überfällige Rechnungen', 'Overdue invoices', 'Facturas vencidas', 'Factures en retard'), { preset: 'overdue_invoices' }),
        tile('tasks', mine ? L('Meine überfälligen Aufgaben', 'My overdue tasks', 'Mis tareas vencidas', 'Mes tâches en retard') : L('Überfällige Aufgaben', 'Overdue tasks', 'Tareas vencidas', 'Tâches en retard'), { due: 'overdue', mine, limit: 10 }),
        tile('list', L('Deals seit 14 Tagen unberührt', 'Deals untouched for 14 days', 'Oportunidades sin tocar desde hace 14 días', 'Opportunités sans activité depuis 14 jours'), { entity: 'deals', status: 'open', stale_days: 14, sort: 'oldest', limit: 8, mine }),
      ];
    case 'tasks': {
      const due = m.range === 'today' ? 'today' : m.range === 'this_week' || m.range === 'last_7_days' ? 'week' : 'today_overdue';
      const own = m.mine !== false;
      return [
        tile('kpi', L('Offene Aufgaben', 'Open tasks', 'Tareas abiertas', 'Tâches ouvertes'), { preset: 'open_tasks' }),
        tile('kpi', L('Überfällige Aufgaben', 'Overdue tasks', 'Tareas vencidas', 'Tâches en retard'), { preset: 'overdue_tasks' }),
        tile('tasks', own ? (due === 'week' ? L('Meine Aufgaben dieser Woche', 'My tasks this week', 'Mis tareas de esta semana', 'Mes tâches de la semaine') : L('Meine Aufgaben für heute', 'My tasks for today', 'Mis tareas de hoy', 'Mes tâches du jour')) : L('Aufgaben des Teams', "The team's tasks", 'Tareas del equipo', 'Tâches de l\'équipe'), { due, mine: own, limit: 10 }),
      ];
    }
    case 'appointments': {
      const days = m.tomorrow ? 2 : m.range === 'today' ? 1 : 7;
      return [
        tile('kpi', m.range === 'today' ? L('Termine heute', 'Appointments today', 'Citas de hoy', 'Rendez-vous du jour') : L('Termine diese Woche', 'Appointments this week', 'Citas de esta semana', 'Rendez-vous de la semaine'), { preset: 'appointments', range: m.range === 'today' ? 'today' : 'this_week' }),
        tile('agenda', days === 1 ? L('Heute', 'Today', 'Hoy', 'Aujourd\'hui') : days === 2 ? L('Heute und morgen', 'Today and tomorrow', 'Hoy y mañana', 'Aujourd\'hui et demain') : L('Die nächsten 7 Tage', 'The next 7 days', 'Los próximos 7 días', 'Les 7 prochains jours'), { days }),
      ];
    }
    case 'contacts': {
      const range = m.range ?? 'last_7_days';
      return [
        tile('kpi', L('Neue Kontakte', 'New contacts', 'Contactos nuevos', 'Nouveaux contacts'), { preset: 'new_contacts', range }),
        tile('list', L('Neueste Kontakte', 'Newest contacts', 'Contactos más recientes', 'Contacts les plus récents'), { entity: 'contacts', limit: 8 }),
        tile('chart', L('Kontakte je Quelle', 'Contacts by source', 'Contactos por origen', 'Contacts par source'), { preset: 'leads_by_source', range }),
      ];
    }
    case 'inbox':
      return [tile('kpi', L('Ungelesene Gespräche', 'Unread conversations', 'Conversaciones sin leer', 'Conversations non lues'), { preset: 'unread_conversations' }), tile('inbox', L('Ungelesene Nachrichten', 'Unread messages', 'Mensajes sin leer', 'Messages non lus'), { only_unread: true, limit: 8 })];
    case 'tickets':
      return [tile('kpi', L('Offene Tickets', 'Open tickets', 'Tickets abiertos', 'Tickets ouverts'), { preset: 'tickets_open' }), tile('list', mine ? L('Meine offenen Tickets', 'My open tickets', 'Mis tickets abiertos', 'Mes tickets ouverts') : L('Offene Tickets nach Priorität', 'Open tickets by priority', 'Tickets abiertos por prioridad', 'Tickets ouverts par priorité'), { entity: 'tickets', ticket_state: 'open', sort: 'priority', limit: 8, mine })];
    case 'overview':
      return [
        tile('kpi', L('Offener Pipeline-Wert', 'Open pipeline value', 'Valor del pipeline abierto', 'Valeur du pipeline ouvert'), { preset: 'open_pipeline_value' }, true),
        tile('kpi', L('Bezahlter Umsatz diesen Monat', 'Paid revenue this month', 'Ingresos cobrados este mes', 'Chiffre d\'affaires encaissé ce mois-ci'), { preset: 'paid_revenue', range: 'this_month' }, true),
        tile('kpi', L('Neue Kontakte (7 Tage)', 'New contacts (7 days)', 'Contactos nuevos (7 días)', 'Nouveaux contacts (7 jours)'), { preset: 'new_contacts', range: 'last_7_days' }, true),
        tile('kpi', L('Ungelesene Gespräche', 'Unread conversations', 'Conversaciones sin leer', 'Conversations non lues'), { preset: 'unread_conversations' }, true),
        tile('tasks', L('Meine Aufgaben für heute', 'My tasks for today', 'Mis tareas de hoy', 'Mes tâches du jour'), { due: 'today_overdue', mine: true, limit: 8 }, true),
        tile('agenda', L('Heute und morgen', 'Today and tomorrow', 'Hoy y mañana', 'Aujourd\'hui et demain'), { days: 2 }, true),
        tile('inbox', L('Ungelesene Nachrichten', 'Unread messages', 'Mensajes sin leer', 'Messages non lus'), { only_unread: true, limit: 6 }, true),
      ];
  }
}

function sayFor(intent: Intent, m: Mods, L: Words, lang: Lang): string {
  switch (intent) {
    case 'deals':
      return m.mine ? L('Hier sind deine offenen Deals und der Wert deiner Pipeline.', 'Here are your open deals and the value of your pipeline.', 'Aquí tienes tus oportunidades abiertas y el valor de tu pipeline.', 'Voici vos opportunités ouvertes et la valeur de votre pipeline.') : L('Hier sind die offenen Deals und der Wert der Pipeline.', 'Here are the open deals and the value of the pipeline.', 'Aquí tienes las oportunidades abiertas y el valor del pipeline.', 'Voici les opportunités ouvertes et la valeur du pipeline.');
    case 'revenue': {
      const r = rangeWords(m.range ?? 'this_month', lang);
      return L(`So steht dein Umsatz ${r}.`, `This is your revenue ${r}.`, `Así van tus ingresos ${r}.`, `Voici votre chiffre d'affaires ${r}.`);
    }
    case 'overdue':
      return L('Das ist überfällig: Aufgaben, Rechnungen und Deals, die liegen geblieben sind.', 'This is overdue: tasks, invoices and deals that have been left lying.', 'Esto está vencido: tareas, facturas y oportunidades que se han quedado sin atender.', 'Voici ce qui est en retard : les tâches, les factures et les opportunités restées sans suite.');
    case 'tasks':
      return L('Deine Aufgaben – was heute ansteht und was überfällig ist.', 'Your tasks – what is due today and what is overdue.', 'Tus tareas – lo que vence hoy y lo que ya está vencido.', 'Vos tâches : ce qui est à faire aujourd\'hui et ce qui est déjà en retard.');
    case 'appointments':
      return m.range === 'today' ? L('Das sind deine Termine für heute.', 'These are your appointments for today.', 'Estas son tus citas de hoy.', 'Voici vos rendez-vous du jour.') : m.tomorrow ? L('Das sind deine Termine für heute und morgen.', 'These are your appointments for today and tomorrow.', 'Estas son tus citas de hoy y mañana.', 'Voici vos rendez-vous d\'aujourd\'hui et de demain.') : L('Das sind deine nächsten Termine.', 'These are your next appointments.', 'Estas son tus próximas citas.', 'Voici vos prochains rendez-vous.');
    case 'contacts':
      return L(`Das sind die neuen Kontakte ${rangeWords(m.range ?? 'last_7_days', lang)}.`, `These are the new contacts ${rangeWords(m.range ?? 'last_7_days', 'en')}.`, `Estos son los contactos nuevos ${rangeWords(m.range ?? 'last_7_days', 'es')}.`, `Voici les nouveaux contacts ${rangeWords(m.range ?? 'last_7_days', 'fr')}.`);
    case 'inbox':
      return L('Das sind deine ungelesenen Nachrichten.', 'These are your unread messages.', 'Estos son tus mensajes sin leer.', 'Voici vos messages non lus.');
    case 'tickets':
      return L('Das sind die offenen Tickets, die dringendsten zuerst.', 'These are the open tickets, the most urgent first.', 'Estos son los tickets abiertos, los más urgentes primero.', 'Voici les tickets ouverts, les plus urgents d\'abord.');
    case 'overview':
      return L('Hier ist deine Übersicht für heute.', 'Here is your overview for today.', 'Aquí tienes tu resumen de hoy.', 'Voici votre aperçu du jour.');
  }
}

/** The plan for a question. `history` = the person's previous questions (newest last) for follow-ups like "und nur meine?". */
export function planRules(text: string, lang: Lang = 'de', history: string[] = []): RulePlan {
  const L: Words = (de, en, es, fr) => (lang === 'en' ? en : lang === 'es' ? es : lang === 'fr' ? fr : de);
  const t = fold(text);
  const wantsAction = ACTION.test(t) && !VIEW.test(t);
  let intents = intentsOf(t);
  let mods = modsOf(t, lang);
  // A follow-up without a subject of its own ("und nur meine?", "und letzten Monat?") continues the last question that had one.
  if (!intents.length && !wantsAction && !OVERVIEW.test(t)) {
    for (const h of [...history].reverse().slice(0, 4)) {
      const before = fold(h);
      const found = intentsOf(before);
      if (!found.length) continue;
      const prev = modsOf(before, lang);
      intents = found;
      mods = { mine: mods.mine ?? prev.mine, range: mods.range ?? prev.range, tomorrow: mods.tomorrow || prev.tomorrow };
      break;
    }
  }
  const fallback = !intents.length && !OVERVIEW.test(t) && !wantsAction;
  // An action without a subject shows nothing; everything else without one gets the overview.
  if (!intents.length && !wantsAction) intents = ['overview'];
  // overdue already shows the overdue tasks: tasks next to it would only repeat them
  if (intents.includes('overdue')) intents = intents.filter((i) => i !== 'tasks');
  // in "schick eine Mail an …" the mail is the way, not the subject: no inbox next to the offer to continue in the agent
  if (wantsAction) intents = intents.filter((i) => i !== 'inbox');
  const seen = new Set<string>();
  const tiles: PlannedTile[] = [];
  for (const i of intents)
    for (const x of tilesFor(i, mods, L)) {
      const key = `${x.type}:${JSON.stringify(x.config)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      tiles.push(x);
    }
  // key figures first, then the lists – at most 8 tiles
  const ordered = [...tiles.filter((x) => x.type === 'kpi').slice(0, 4), ...tiles.filter((x) => x.type !== 'kpi')].slice(0, 8);
  let say: string;
  if (wantsAction) say = L('Fokus zeigt nur an und ändert nichts. Das kann der HyperLevel Agent für dich erledigen – mit „Im Agent fortsetzen“.', 'Focus only shows things and never changes anything. The HyperLevel Agent can do this for you – use “Continue in Agent”.', 'El modo enfoque solo muestra y no cambia nada. El HyperLevel Agent puede hacerlo por ti – con “Continuar en el Agent”.', 'Le mode Focus montre seulement, il ne change rien. L\'Agent HyperLevel peut s\'en charger : cliquez sur « Continuer dans l\'agent ».');
  else if (fallback) say = L('Dazu habe ich keine passende Ansicht gefunden – hier ist deine Übersicht für heute.', 'I could not find a matching view for that – here is your overview for today.', 'No he encontrado una vista adecuada para eso – aquí tienes tu resumen de hoy.', 'Je n\'ai pas trouvé de vue adaptée. Voici votre aperçu du jour.');
  else say = intents.slice(0, 2).map((i) => sayFor(i, mods, L, lang)).join(' ');
  return { intents, fallback, say, tiles: ordered, action: wantsAction ? text.trim().slice(0, 300) : null };
}
