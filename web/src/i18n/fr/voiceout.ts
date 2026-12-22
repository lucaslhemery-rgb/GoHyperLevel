import type { Catalog } from '../registry';

/** French – outbound AI calls under the AI phone agent (pages/VoiceOutbound.tsx). */
export default {
  Absendernummer: 'Numéro affiché',
  'Anruf läuft – das Telefon des Kontakts klingelt.': 'Appel en cours : le téléphone du contact sonne.',
  'Ausgehende KI-Anrufe': 'Appels IA sortants',
  'Der KI-Telefonagent ruft Kontakte an – zum Qualifizieren, für einen Termin oder als Erinnerung. Im großen Stil über die Workflow-Aktion „KI-Anruf starten“; die Ergebnisse (angenommen, Termin gebucht, nicht erreicht, Mailbox) starten eigene Auslöser.':
    "L'agent téléphonique IA appelle vos contacts pour les qualifier, fixer un rendez-vous ou faire un rappel. À grande échelle, passez par l'action de workflow « Lancer un appel IA » ; les résultats (décroché, rendez-vous pris, sans réponse, messagerie) ont leurs propres déclencheurs.",
  Ergebnis: 'Résultat',
  Gespeichert: 'Enregistré',
  'Heute: {n} von {max}': "Aujourd'hui : {n} sur {max}",
  'Höchstens Anrufe pro Tag': 'Appels maximum par jour',
  'Jetzt anrufen': 'Appeler maintenant',
  'KI-Anruf starten': 'Lancer un appel IA',
  Kontakt: 'Contact',
  'Leitfaden / Prompt': 'Script / prompt',
  'Mailbox-Nachricht (Standard)': 'Message sur la messagerie vocale (par défaut)',
  'Name, E-Mail oder Telefon…': 'Nom, e-mail ou téléphone…',
  'Nicht angerufen: {reason}': 'Appel non passé : {reason}',
  'Noch keine ausgehenden KI-Anrufe.': "Aucun appel IA sortant pour l'instant.",
  Speichern: 'Enregistrer',
  Standard: 'Par défaut',
  'Twilio-Nummer oder eine bestätigte eigene Nummer (Einstellungen → Telefonie).': 'Numéro Twilio ou numéro personnel vérifié (Paramètres → Téléphonie).',
  'Vorher prüft der Server Nicht stören, Einwilligung (§ 7 UWG – für Werbeanrufe eine bestätigte), Anrufzeiten, Feiertage und das Tageslimit.':
    "Avant l'appel, le serveur vérifie « Ne pas déranger », le consentement (§ 7 UWG : confirmé pour les appels publicitaires), les horaires d'appel, les jours fériés et la limite par jour.",
  'Was der Agent fragen, anbieten oder vermeiden soll. Platzhalter wie {{contact.first_name}} gehen.': "Ce que l'agent doit demander, proposer ou éviter. Les variables comme {{contact.first_name}} sont acceptées.",
  'Wird gesprochen, wenn ein Anrufbeantworter abnimmt. Leer = auflegen.': 'Prononcé quand un répondeur décroche. Vide = raccrocher.',
  Zeit: 'Heure',
  Ziel: 'Objectif',
  Zusammenfassung: 'Résumé',
  'keine Nummer': 'pas de numéro',
  läuft: 'en cours',
  'nicht angerufen': 'appel non passé',
  ändern: 'modifier',
  // sent by the server: goals and results
  Qualifizieren: 'Qualifier',
  'Termin vereinbaren': 'Fixer un rendez-vous',
  'Termin-Erinnerung': 'Rappel de rendez-vous',
  Angenommen: 'Décroché',
  'Termin gebucht': 'Rendez-vous pris',
  'Nicht erreicht': 'Sans réponse',
  Mailbox: 'Messagerie vocale',
} satisfies Catalog;
