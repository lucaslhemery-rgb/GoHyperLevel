import type { Catalog } from '../registry';

/** French – mark as spam and block sender (pages/InboxSpam.tsx). */
export default {
  Spam: 'Spam',
  Belästigung: 'Harcèlement',
  Sonstiges: 'Autre',
  Blockiert: 'Bloqué',
  '{m} Nachrichten, {c} Anrufe abgefangen': 'Messages interceptés : {m}, appels : {c}',
  'Blockierung aufgehoben': 'Blocage levé',
  Entsperren: 'Débloquer',
  'Als Spam markieren und Absender blockieren': "Marquer comme spam et bloquer l'expéditeur",
  'Als Spam markieren & blockieren': 'Marquer comme spam et bloquer',
  'Absender blockiert': 'Expéditeur bloqué',
  Blockieren: 'Bloquer',
  'Neue Nachrichten dieses Absenders werden still archiviert – ohne Benachrichtigung und ohne Workflow. Anrufe werden abgewiesen. Die Konversation verschwindet aus dem Posteingang (Filter „Spam“).':
    'Les nouveaux messages de cet expéditeur sont archivés en silence, sans notification ni workflow. Ses appels sont rejetés. La conversation disparaît de la boîte de réception (filtre « Spam »).',
  Grund: 'Motif',
  'Notiz (optional)': 'Note (facultative)',
  'Rückgängig jederzeit mit „Entsperren“ in der Konversation.': 'Vous pouvez revenir en arrière à tout moment avec « Débloquer » dans la conversation.',
} satisfies Catalog;
