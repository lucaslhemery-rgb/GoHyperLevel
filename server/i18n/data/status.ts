import type { DataDict } from '../data.js';

/**
 * Status lines and labels the server sends to several screens: the missing telephony setup (calls, academy,
 * settings/telephony; server/modules/telephony.ts, browser-phone.ts), the phone agent's voices
 * (server/services/voice-ai.ts), payment methods (settings/stripe; server/services/pay-*.ts), invoice number ranges and
 * tax treatments (settings/billing; server/services/invoice-model.ts), record types of associations (properties;
 * server/modules/associations.ts, companies.ts) and lead-scoring events (server/services/lead-scoring.ts).
 * Keys: the German texts in those files; see server/i18n/data.ts.
 */
export const STATUS_TEXTS: DataDict = {
  en: {
    // telephony: what is still missing (Account SID, Auth Token, API Key SID … stay as Twilio names them)
    'Twilio-Nummer': 'Twilio number',
    'Weiterleitungsnummer (dein Handy)': 'Forwarding number (your mobile)',
    // AI phone agent: Twilio's German voices
    'Vicki – weiblich (Amazon Polly, neural)': 'Vicki – female (Amazon Polly, neural)',
    'Daniel – männlich (Amazon Polly, neural)': 'Daniel – male (Amazon Polly, neural)',
    'Google Neural2 F – weiblich': 'Google Neural2 F – female',
    'Google Neural2 C – weiblich': 'Google Neural2 C – female',
    'Google Neural2 B – männlich': 'Google Neural2 B – male',
    'Google Neural2 D – männlich': 'Google Neural2 D – male',
    'Google WaveNet F – weiblich': 'Google WaveNet F – female',
    'Google WaveNet B – männlich': 'Google WaveNet B – male',
    // payment methods (Stripe, PayPal, Mollie)
    Karte: 'Card',
    'SEPA-Lastschrift': 'SEPA direct debit',
    'Später bezahlen': 'Pay Later',
    Kreditkarte: 'Credit card',
    'SEPA-Überweisung': 'SEPA bank transfer',
    'PayPal (über Mollie)': 'PayPal (via Mollie)',
    // invoices: number ranges and tax treatments
    Rechnungen: 'Invoices',
    'Gutschriften / Rechnungskorrekturen': 'Credit notes / invoice corrections',
    Stornorechnungen: 'Cancellation invoices',
    Angebote: 'Quotes',
    'Regelbesteuerung (19 % / 7 %)': 'Standard taxation (19 % / 7 %)',
    'Kleinunternehmer (§ 19 UStG)': 'Small business (§ 19 UStG)',
    'Reverse Charge (Steuerschuldner ist der Empfänger)': 'Reverse charge (the recipient owes the VAT)',
    'Innergemeinschaftliche Lieferung (steuerfrei)': 'Intra-EU supply (tax-exempt)',
    'Ausfuhrlieferung in ein Drittland (steuerfrei)': 'Export to a non-EU country (tax-exempt)',
    'Sonstige Steuerbefreiung (§ 4 UStG)': 'Other tax exemption (§ 4 UStG)',
    // record types that can be linked (associations)
    Kontakt: 'Contact',
    Kontakte: 'Contacts',
    Deal: 'Deal',
    Deals: 'Deals',
    Aufgabe: 'Task',
    Aufgaben: 'Tasks',
    Firma: 'Company',
    Firmen: 'Companies',
    // lead scoring: events that give points
    'E-Mail geöffnet': 'Email opened',
    'Link in E-Mail geklickt': 'Email link clicked',
    'Formular ausgefüllt': 'Form submitted',
    'Seitenbesuch (Attribution)': 'Page visit (attribution)',
    'Termin gebucht': 'Appointment booked',
    'Nachricht erhalten (jeder Kanal)': 'Message received (any channel)',
    'Live-Chat-Nachricht': 'Live chat message',
    'WhatsApp-Nachricht': 'WhatsApp message',
    'SMS erhalten': 'SMS received',
    'E-Mail-Antwort erhalten': 'Email reply received',
    'Telefonat geführt': 'Phone call completed',
    'Deal angelegt': 'Deal created',
  },
  es: {
    // telephony: what is still missing (Account SID, Auth Token, API Key SID … stay as Twilio names them)
    'Twilio-Nummer': 'Número de Twilio',
    'Weiterleitungsnummer (dein Handy)': 'Número de desvío (tu móvil)',
    // AI phone agent: Twilio's German voices
    'Vicki – weiblich (Amazon Polly, neural)': 'Vicki – voz femenina (Amazon Polly, neural)',
    'Daniel – männlich (Amazon Polly, neural)': 'Daniel – voz masculina (Amazon Polly, neural)',
    'Google Neural2 F – weiblich': 'Google Neural2 F – voz femenina',
    'Google Neural2 C – weiblich': 'Google Neural2 C – voz femenina',
    'Google Neural2 B – männlich': 'Google Neural2 B – voz masculina',
    'Google Neural2 D – männlich': 'Google Neural2 D – voz masculina',
    'Google WaveNet F – weiblich': 'Google WaveNet F – voz femenina',
    'Google WaveNet B – männlich': 'Google WaveNet B – voz masculina',
    // payment methods (Stripe, PayPal, Mollie)
    Karte: 'Tarjeta',
    'SEPA-Lastschrift': 'Adeudo directo SEPA',
    'Später bezahlen': 'Pagar más tarde',
    Kreditkarte: 'Tarjeta de crédito',
    'SEPA-Überweisung': 'Transferencia SEPA',
    'PayPal (über Mollie)': 'PayPal (a través de Mollie)',
    // invoices: number ranges and tax treatments
    Rechnungen: 'Facturas',
    'Gutschriften / Rechnungskorrekturen': 'Notas de crédito / facturas rectificativas',
    Stornorechnungen: 'Facturas de anulación',
    Angebote: 'Presupuestos',
    'Regelbesteuerung (19 % / 7 %)': 'Régimen general (19 % / 7 %)',
    'Kleinunternehmer (§ 19 UStG)': 'Pequeña empresa (§ 19 UStG)',
    'Reverse Charge (Steuerschuldner ist der Empfänger)': 'Inversión del sujeto pasivo (el destinatario debe el IVA)',
    'Innergemeinschaftliche Lieferung (steuerfrei)': 'Entrega intracomunitaria (exenta)',
    'Ausfuhrlieferung in ein Drittland (steuerfrei)': 'Exportación a un tercer país (exenta)',
    'Sonstige Steuerbefreiung (§ 4 UStG)': 'Otra exención fiscal (§ 4 UStG)',
    // record types that can be linked (associations)
    Kontakt: 'Contacto',
    Kontakte: 'Contactos',
    Deal: 'Oportunidad',
    Deals: 'Oportunidades',
    Aufgabe: 'Tarea',
    Aufgaben: 'Tareas',
    Firma: 'Empresa',
    Firmen: 'Empresas',
    // lead scoring: events that give points
    'E-Mail geöffnet': 'Correo abierto',
    'Link in E-Mail geklickt': 'Clic en un enlace del correo',
    'Formular ausgefüllt': 'Formulario enviado',
    'Seitenbesuch (Attribution)': 'Visita a la página (atribución)',
    'Termin gebucht': 'Cita reservada',
    'Nachricht erhalten (jeder Kanal)': 'Mensaje recibido (cualquier canal)',
    'Live-Chat-Nachricht': 'Mensaje del chat en vivo',
    'WhatsApp-Nachricht': 'Mensaje de WhatsApp',
    'SMS erhalten': 'SMS recibido',
    'E-Mail-Antwort erhalten': 'Respuesta por correo recibida',
    'Telefonat geführt': 'Llamada completada',
    'Deal angelegt': 'Oportunidad creada',
  },
  fr: {
    // telephony: what is still missing (Account SID, Auth Token, API Key SID … stay as Twilio names them)
    'Twilio-Nummer': 'Numéro Twilio',
    'Weiterleitungsnummer (dein Handy)': 'Numéro de renvoi (votre téléphone)',
    // AI phone agent: Twilio's German voices
    'Vicki – weiblich (Amazon Polly, neural)': 'Vicki, voix féminine (Amazon Polly, neuronale)',
    'Daniel – männlich (Amazon Polly, neural)': 'Daniel, voix masculine (Amazon Polly, neuronale)',
    'Google Neural2 F – weiblich': 'Google Neural2 F, voix féminine',
    'Google Neural2 C – weiblich': 'Google Neural2 C, voix féminine',
    'Google Neural2 B – männlich': 'Google Neural2 B, voix masculine',
    'Google Neural2 D – männlich': 'Google Neural2 D, voix masculine',
    'Google WaveNet F – weiblich': 'Google WaveNet F, voix féminine',
    'Google WaveNet B – männlich': 'Google WaveNet B, voix masculine',
    // payment methods (Stripe, PayPal, Mollie)
    Karte: 'Carte',
    'SEPA-Lastschrift': 'Prélèvement SEPA',
    'Später bezahlen': 'Payer plus tard',
    Kreditkarte: 'Carte de crédit',
    'SEPA-Überweisung': 'Virement SEPA',
    'PayPal (über Mollie)': 'PayPal (via Mollie)',
    // invoices: number ranges and tax treatments
    Rechnungen: 'Factures',
    'Gutschriften / Rechnungskorrekturen': 'Avoirs / corrections de factures',
    Stornorechnungen: "Factures d'annulation",
    Angebote: 'Devis',
    'Regelbesteuerung (19 % / 7 %)': 'Régime normal (19 % / 7 %)',
    'Kleinunternehmer (§ 19 UStG)': 'Franchise en base de TVA (§ 19 UStG)',
    'Reverse Charge (Steuerschuldner ist der Empfänger)': 'Autoliquidation (TVA due par le destinataire)',
    'Innergemeinschaftliche Lieferung (steuerfrei)': 'Livraison intracommunautaire (exonérée)',
    'Ausfuhrlieferung in ein Drittland (steuerfrei)': 'Exportation vers un pays tiers (exonérée)',
    'Sonstige Steuerbefreiung (§ 4 UStG)': 'Autre exonération de TVA (§ 4 UStG)',
    // record types that can be linked (associations)
    Kontakt: 'Contact',
    Kontakte: 'Contacts',
    Deal: 'Opportunité',
    Deals: 'Opportunités',
    Aufgabe: 'Tâche',
    Aufgaben: 'Tâches',
    Firma: 'Entreprise',
    Firmen: 'Entreprises',
    // lead scoring: events that give points
    'E-Mail geöffnet': 'E-mail ouvert',
    'Link in E-Mail geklickt': 'Lien cliqué dans un e-mail',
    'Formular ausgefüllt': 'Formulaire rempli',
    'Seitenbesuch (Attribution)': 'Visite de page (attribution)',
    'Termin gebucht': 'Rendez-vous réservé',
    'Nachricht erhalten (jeder Kanal)': 'Message reçu (tous canaux)',
    'Live-Chat-Nachricht': 'Message du chat en direct',
    'WhatsApp-Nachricht': 'Message WhatsApp',
    'SMS erhalten': 'SMS reçu',
    'E-Mail-Antwort erhalten': 'Réponse par e-mail reçue',
    'Telefonat geführt': 'Appel téléphonique effectué',
    'Deal angelegt': 'Opportunité créée',
  },
};

/**
 * Why the AI cannot work right now (app.services.aiReady in server/modules/ai-assistant.ts and the fallbacks of its
 * callers), sent as `ai_problem` to calls, reviews, werkstatt and settings/telephony. Translated once for every answer
 * in server/core/app.ts (send). Keys: the German texts of aiReady, budgetProblem (server/services/ai-context.ts) and
 * the callers' fallbacks.
 */
export const AI_PROBLEM_TEXTS: DataDict = {
  en: {
    'Der KI-Assistent ist aus.': 'The AI assistant is off.',
    'Kein {v0}-API-Schlüssel hinterlegt.': 'No {v0} API key added.',
    'Monatslimit des KI-Assistenten erreicht ({v0} von {v1} US-Dollar). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      'The AI assistant’s monthly limit has been reached ({v0} of {v1} US dollars). You can raise the limit under Settings → AI assistant.',
    'Token-Limit des KI-Assistenten erreicht ({v0} von {v1}). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      'The AI assistant’s token limit has been reached ({v0} of {v1}). You can raise the limit under Settings → AI assistant.',
    'Das Modul KI-Assistent fehlt.': 'The AI assistant module is missing.',
    'Der KI-Assistent ist nicht verfügbar.': 'The AI assistant is not available.',
    'Die KI ist nicht eingerichtet.': 'AI is not set up.',
    'Du hast in der letzten Stunde schon {v0} Fragen an die KI gestellt – bis dahin antworten feste Regeln.':
      'You have already asked the AI {v0} questions in the last hour – until then, fixed rules answer.',
  },
  es: {
    'Der KI-Assistent ist aus.': 'El asistente de IA está desactivado.',
    'Kein {v0}-API-Schlüssel hinterlegt.': 'No hay ninguna clave de API de {v0} registrada.',
    'Monatslimit des KI-Assistenten erreicht ({v0} von {v1} US-Dollar). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      'Se alcanzó el límite mensual del asistente de IA ({v0} de {v1} dólares estadounidenses). Puedes aumentarlo en Configuración → Asistente de IA.',
    'Token-Limit des KI-Assistenten erreicht ({v0} von {v1}). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      'Se alcanzó el límite de tokens del asistente de IA ({v0} de {v1}). Puedes aumentarlo en Configuración → Asistente de IA.',
    'Das Modul KI-Assistent fehlt.': 'Falta el módulo del asistente de IA.',
    'Der KI-Assistent ist nicht verfügbar.': 'El asistente de IA no está disponible.',
    'Die KI ist nicht eingerichtet.': 'La IA no está configurada.',
    'Du hast in der letzten Stunde schon {v0} Fragen an die KI gestellt – bis dahin antworten feste Regeln.':
      'Ya hiciste {v0} preguntas a la IA en la última hora; mientras tanto responden reglas fijas.',
  },
  fr: {
    'Der KI-Assistent ist aus.': "L'assistant IA est désactivé.",
    'Kein {v0}-API-Schlüssel hinterlegt.': "Aucune clé d'API {v0} enregistrée.",
    'Monatslimit des KI-Assistenten erreicht ({v0} von {v1} US-Dollar). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      "Limite mensuelle de l'assistant IA atteinte ({v0} sur {v1} dollars US). Vous pouvez l'augmenter dans Paramètres → Assistant IA.",
    'Token-Limit des KI-Assistenten erreicht ({v0} von {v1}). Das Limit lässt sich unter Einstellungen → KI-Assistent erhöhen.':
      "Limite de jetons de l'assistant IA atteinte ({v0} sur {v1}). Vous pouvez l'augmenter dans Paramètres → Assistant IA.",
    'Das Modul KI-Assistent fehlt.': 'Le module Assistant IA est absent.',
    'Der KI-Assistent ist nicht verfügbar.': "L'assistant IA n'est pas disponible.",
    'Die KI ist nicht eingerichtet.': "L'IA n'est pas configurée.",
    'Du hast in der letzten Stunde schon {v0} Fragen an die KI gestellt – bis dahin antworten feste Regeln.':
      "Vous avez déjà posé {v0} questions à l'IA au cours de la dernière heure : d'ici là, des règles fixes répondent.",
  },
};
