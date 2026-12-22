import type { DataDict } from '../data.js';

/**
 * The tones of "KI-Antwort vorschlagen" (Bewertungen). Keys: the German labels and hints in
 * server/services/review-replies.ts; the prompt itself keeps the German text. See server/i18n/data.ts.
 */
export const REVIEW_TONE_TEXTS: DataDict = {
  en: {
    'Freundlich': 'Friendly',
    'warm, aufmerksam und unkompliziert, ohne Floskeln': 'warm, attentive and easy-going, no empty phrases',
    'Herzlich': 'Warm-hearted',
    'persönlich und begeistert, mit echter Wertschätzung': 'personal and enthusiastic, with real appreciation',
    'Professionell': 'Professional',
    'höflich, klar und seriös, ohne Übertreibungen': 'polite, clear and serious, no exaggeration',
    'Sachlich': 'Factual',
    'knapp und neutral, ohne Ausrufezeichen': 'brief and neutral, no exclamation marks',
    'Locker': 'Casual',
    'entspannt und nahbar, wie im Gespräch, aber nie flapsig': 'relaxed and approachable, like a conversation, but never flippant',
  },
  es: {
    'Freundlich': 'Amable',
    'warm, aufmerksam und unkompliziert, ohne Floskeln': 'cálido, atento y sencillo, sin frases hechas',
    'Herzlich': 'Cordial',
    'persönlich und begeistert, mit echter Wertschätzung': 'personal y entusiasta, con aprecio sincero',
    'Professionell': 'Profesional',
    'höflich, klar und seriös, ohne Übertreibungen': 'educado, claro y serio, sin exageraciones',
    'Sachlich': 'Objetivo',
    'knapp und neutral, ohne Ausrufezeichen': 'breve y neutro, sin signos de exclamación',
    'Locker': 'Informal',
    'entspannt und nahbar, wie im Gespräch, aber nie flapsig': 'relajado y cercano, como en una conversación, pero nunca frívolo',
  },
  fr: {
    'Freundlich': 'Aimable',
    'warm, aufmerksam und unkompliziert, ohne Floskeln': 'chaleureux, attentif et simple, sans formules toutes faites',
    'Herzlich': 'Chaleureux',
    'persönlich und begeistert, mit echter Wertschätzung': 'personnel et enthousiaste, avec une vraie reconnaissance',
    'Professionell': 'Professionnel',
    'höflich, klar und seriös, ohne Übertreibungen': 'poli, clair et sérieux, sans exagération',
    'Sachlich': 'Factuel',
    'knapp und neutral, ohne Ausrufezeichen': "bref et neutre, sans point d'exclamation",
    'Locker': 'Décontracté',
    'entspannt und nahbar, wie im Gespräch, aber nie flapsig': 'détendu et accessible, comme dans une conversation, mais jamais désinvolte',
  },
};
