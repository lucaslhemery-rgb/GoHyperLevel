import type { Catalog } from '../registry';

/** French – Ersteinstieg: the welcome wizard, the "Erste Schritte" card, the academy hint and the practice-company banner (web/src/onboarding, web/src/tour/welcome.tsx). */
export default {
  // welcome wizard (onboarding/FirstRun.tsx)
  'Willkommen! Was machst du?': 'Bienvenue ! Que faites-vous ?',
  'Woher kommen deine Daten?': "D'où viennent vos données ?",
  'Dein erster Erfolg': 'Votre première réussite',
  'Überspringen': 'Passer',
  'Zurück': 'Retour',
  'Weiter': 'Suivant',
  'Übungs-Firma wird angelegt …': "Création de l'entreprise d'entraînement…",
  'Los geht’s': "C'est parti",
  'Schritt {n} von {total}': 'Étape {n} sur {total}',
  'Wir zeigen dir nur die Bereiche, die du dafür brauchst. Alles andere liegt unter „Mehr“ – nichts wird gelöscht oder gesperrt.':
    "Nous n'affichons que les sections dont vous avez besoin pour cela. Tout le reste est sous « Plus » : rien n'est supprimé ni bloqué.",
  'Mit echten Daten macht HyperLevel sofort Sinn. Du kannst das jederzeit später nachholen.': 'Avec de vraies données, HyperLevel prend tout de suite son sens. Vous pourrez toujours le faire plus tard.',
  'Such dir eine Sache aus, die heute live geht. Die Seite öffnet sich direkt mit dem passenden Dialog.': "Choisissez une chose à mettre en ligne aujourd'hui. La page s'ouvre directement avec la bonne fenêtre.",
  'Danach zeigt dir die Karte „Erste Schritte“ auf dem Dashboard, was noch fehlt.': 'Ensuite, la carte « Premiers pas » du tableau de bord montre ce qui manque encore.',
  // choices and steps (onboarding/first-run-model.ts)
  'Kontakte importieren': 'Importer des contacts',
  'Eine CSV-Datei aus Excel, Google Sheets oder deinem alten Programm hochladen.': "Envoyez un fichier CSV d'Excel, de Google Sheets ou de votre ancien logiciel.",
  'Umzug aus einem anderen Tool': 'Migrer depuis un autre outil',
  'Kontakte, Deals und Termine aus GoHighLevel, HubSpot, Pipedrive & Co. übernehmen.': 'Reprendre les contacts, opportunités et rendez-vous de GoHighLevel, HubSpot, Pipedrive et autres.',
  'Erst mal üben': "S'entraîner d'abord",
  'Eine Übungs-Firma mit erfundenen Kontakten, Terminen und Deals – nichts wird verschickt.': "Une entreprise d'entraînement avec contacts, rendez-vous et opportunités fictifs : rien n'est envoyé.",
  'Leer starten': 'Commencer sans modèle',
  'Ich lege selbst los – Daten kann ich jederzeit später holen.': 'Je me lance : je pourrai importer des données à tout moment.',
  'Buchungsseite live schalten': 'Mettre en ligne une page de réservation',
  'Kunden buchen selbst einen Termin bei dir – ein Link für Website, E-Mail und Social Media.': 'Vos clients réservent eux-mêmes un rendez-vous avec vous : un seul lien pour le site, les e-mails et les réseaux sociaux.',
  'Kontaktformular veröffentlichen': 'Publier un formulaire de contact',
  'Aus einer fertigen Vorlage – jede Anfrage landet als Kontakt in deinem CRM.': "À partir d'un modèle prêt à l'emploi : chaque demande arrive comme contact dans votre CRM.",
  'Landingpage bauen': 'Créer une landing page',
  'Eine Seite für dein Angebot – mit Vorlage oder von der KI entworfen.': "Une page pour votre offre, à partir d'un modèle ou rédigée par l'IA.",
  'Ersten Kurs anlegen': 'Créer votre première formation',
  'Lektionen hochladen, Zugang verkaufen oder verschenken.': "Envoyez des leçons, vendez l'accès ou offrez-le.",
  'Tour in 10 Minuten': 'Visite guidée en 10 minutes',
  'Menü, Suche, Hilfe und die wichtigsten Bereiche – direkt in der echten Oberfläche.': 'Menu, recherche, aide et sections principales, directement dans la vraie interface.',
  // "Erste Schritte" card (onboarding/FirstSteps.tsx)
  'Geschafft – du bist startklar!': 'Terminé : vous pouvez démarrer !',
  'Erste Schritte': 'Premiers pas',
  '{done} von {total} erledigt': '{done} sur {total} terminées',
  'Ausblenden': 'Masquer',
  'Live:': 'En ligne :',
  'Tour starten': 'Démarrer la visite',
  'Jetzt erledigen': 'Le faire maintenant',
  // academy hint (tour/welcome.tsx)
  'Academy': 'Académie',
  'In 10 Minuten startklar – Academy starten': "Prêt en 10 minutes : ouvrir l'Académie",
  'Die geführte Tour zeigt dir Menü, Suche, Hilfe und die wichtigsten Bereiche – direkt in der echten Oberfläche, Schritt für Schritt. Danach findest du für jeden Bereich eine eigene Tour.':
    "La visite guidée présente le menu, la recherche, l'aide et les sections principales, directement dans la vraie interface, étape par étape. Ensuite, chaque section a sa propre visite.",
  'Academy starten': "Commencer l'Académie",
  'Alle Touren ansehen': 'Voir toutes les visites',
  'Schließen': 'Fermer',
  // practice company banner (tour/help.tsx#SandboxBanner)
  'Übungs-Firma:': "Entreprise d'entraînement :",
  'Hier ist alles erfunden – probier ruhig alles aus.': 'Ici, tout est fictif : essayez tout ce que vous voulez.',
  'E-Mails und SMS werden nur gespeichert, nie verschickt.': 'Les e-mails et SMS sont seulement enregistrés, jamais envoyés.',
  'Zur Akademie': "Vers l'Académie",
} satisfies Catalog;
