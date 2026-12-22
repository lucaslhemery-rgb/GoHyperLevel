import type { Catalog } from '../registry';

/** French – own numbers as caller ID under Settings → Telephony (pages/CallerIds.tsx). */
export default {
  'Bestätigungsanruf starten': "Lancer l'appel de vérification",
  'Bezeichnung (optional)': 'Libellé (facultatif)',
  'Danach ist die Nummer als Absender wählbar. Kam kein Anruf, schließe das Fenster und starte es neu.': "Le numéro pourra ensuite être choisi comme numéro affiché. Si vous n'avez reçu aucun appel, fermez la fenêtre et recommencez.",
  'Eigene Nummer als Absender': 'Afficher votre propre numéro',
  'Eigene Nummer bestätigen': 'Vérifier votre propre numéro',
  'Erste Twilio-Nummer ({n})': 'Premier numéro Twilio ({n})',
  Gespeichert: 'Enregistré',
  'Ich habe den Code eingegeben': "J'ai saisi le code",
  'Im Format +49…; die Nummer muss gerade erreichbar sein.': 'Au format +33… ; le numéro doit être joignable en ce moment.',
  'Nummer bestätigen': 'Vérifier le numéro',
  Nummer: 'Numéro',
  Prüfen: 'Vérifier',
  'Ruf mit deiner bestehenden Festnetz- oder Handynummer an, statt mit der Twilio-Nummer: Twilio ruft die Nummer einmal an, du tippst den angezeigten Code ein. Gilt für Browser-Telefon, Power-Dialer, Klick-Anruf und KI-Anrufe. Eingehende Anrufe auf diese Nummer laufen weiter wie bisher.':
    "Appelez avec votre numéro fixe ou mobile actuel plutôt qu'avec le numéro Twilio : Twilio appelle ce numéro une fois et vous tapez le code affiché. Valable pour le téléphone du navigateur, le Power Dialer, l'appel en un clic et les appels IA. Les appels entrants vers ce numéro fonctionnent comme avant.",
  'Standard-Absender': 'Numéro affiché par défaut',
  Status: 'Statut',
  'Twilio ruft jetzt {n} an. Nimm ab und tippe diesen Code ein:': 'Twilio appelle maintenant le {n}. Décrochez et tapez ce code :',
  bestätigt: 'vérifié',
  fehlgeschlagen: 'échec',
  'wartet auf Code {code}': 'en attente du code {code}',
  'z. B. Büro': 'Ex. : Bureau',
  '{n} als Absender entfernen?': 'Retirer {n} des numéros affichés ?',
  '{n} entfernen': 'Retirer {n}',
} satisfies Catalog;
