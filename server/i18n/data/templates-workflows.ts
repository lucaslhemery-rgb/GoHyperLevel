import type { DataDict } from '../data.js';

/**
 * The names of the workflow templates in "Neuer Workflow" (RECIPES in server/modules/workflows.ts and the ones other modules
 * add through app.services.workflowRecipes); see server/i18n/data.ts. The workflow a template creates (its name, texts and
 * tags) stays German – it becomes the business's own.
 */
export const WORKFLOW_RECIPE_TEXTS: DataDict = {
  en: {
    'Neuer Lead: Willkommen + Follow-up': 'New lead: welcome + follow-up',
    'Termin gebucht: Tag + Aufgabe': 'Appointment booked: tag + task',
    'No-Show: neu buchen lassen': 'No-show: offer a new appointment',
    'Nach dem Termin: Bewertung anfragen': 'After the appointment: ask for a review',
    'Deal gewonnen: Kunde taggen': 'Deal won: tag the customer',
    'Warenkorbabbruch-Serie': 'Abandoned cart series',
    'Verpasster Anruf: SMS zurück + Rückruf-Aufgabe': 'Missed call: text back + callback task',
    'SLA überschritten: Priorität hoch + Team informieren': 'SLA breached: raise the priority + tell the team',
    'Neues Ticket: Eingangsbestätigung': 'New ticket: confirmation of receipt',
    'App-Ereignis: Kontakt taggen + Aufgabe': 'App event: tag the contact + task',
  },
  es: {
    'Neuer Lead: Willkommen + Follow-up': 'Nuevo lead: bienvenida + seguimiento',
    'Termin gebucht: Tag + Aufgabe': 'Cita reservada: etiqueta + tarea',
    'No-Show: neu buchen lassen': 'No asistió: proponer otra cita',
    'Nach dem Termin: Bewertung anfragen': 'Después de la cita: pedir una reseña',
    'Deal gewonnen: Kunde taggen': 'Oportunidad ganada: etiquetar al cliente',
    'Warenkorbabbruch-Serie': 'Serie de carrito abandonado',
    'Verpasster Anruf: SMS zurück + Rückruf-Aufgabe': 'Llamada perdida: SMS de respuesta + tarea de devolución de llamada',
    'SLA überschritten: Priorität hoch + Team informieren': 'SLA superado: subir la prioridad + avisar al equipo',
    'Neues Ticket: Eingangsbestätigung': 'Nuevo ticket: acuse de recibo',
    'App-Ereignis: Kontakt taggen + Aufgabe': 'Evento de app: etiquetar el contacto + tarea',
  },
  fr: {
    'Neuer Lead: Willkommen + Follow-up': 'Nouveau lead : bienvenue + suivi',
    'Termin gebucht: Tag + Aufgabe': 'Rendez-vous réservé : tag + tâche',
    'No-Show: neu buchen lassen': 'Absence : proposer un nouveau rendez-vous',
    'Nach dem Termin: Bewertung anfragen': 'Après le rendez-vous : demander un avis',
    'Deal gewonnen: Kunde taggen': 'Opportunité gagnée : taguer le client',
    'Warenkorbabbruch-Serie': 'Série panier abandonné',
    'Verpasster Anruf: SMS zurück + Rückruf-Aufgabe': 'Appel manqué : SMS de réponse + tâche de rappel',
    'SLA überschritten: Priorität hoch + Team informieren': "SLA dépassé : augmenter la priorité + prévenir l'équipe",
    'Neues Ticket: Eingangsbestätigung': 'Nouveau ticket : accusé de réception',
    'App-Ereignis: Kontakt taggen + Aufgabe': "Événement d'app : taguer le contact + tâche",
  },
};
