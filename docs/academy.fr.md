[English](academy.md) · [Deutsch](academy.de.md) · [Español](academy.es.md) · **Français**

<a id="academy--guided-tours"></a>
# Académie : visites guidées

L'**Académie** (entrée de menu *Académie*, tout en bas, au-dessus de *Paramètres*) apprend à chacun à diriger l'entreprise avec l'application, directement dans l'interface réelle : la visite met en évidence le champ ou le bouton, l'explique en une ou deux phrases, vous dit quoi cliquer ou saisir, attend que ce soit fait (ou que vous cliquiez sur « Suivant ») et passe à la suite, sur plusieurs pages si nécessaire.

![L'Académie avec une visite en cours : la première étape désigne le guide complet de 14 chapitres](assets/academy.png)

<a id="what-is-included"></a>
## Ce qu'elle contient

- **Guide complet « Reprendre l'entreprise »** : 14 chapitres pour un successeur, environ cinq heures au total, chaque chapitre indépendant et pouvant être repris à tout moment : Accès et sécurité → Vue d'ensemble de l'agence → Routine quotidienne (avec les tickets et votre propre tableau de bord) → Clients et projets (avec les entreprises, les objets personnalisés et les propriétés) → Marketing (avec le lead scoring et le tableau de bord marketing) → Sites web et funnels → Formations et communauté → Chiffre d'affaires → Réputation → Service et support → IA → Paramètres et intégrations (avec le catalogue des intégrations, Zapier/Make/n8n, l'importation depuis HubSpot et l'application Android) → Exploitation → Liste de contrôle finale.
- **Formation « Diriger votre entreprise avec HyperLevel »** : dix leçons pour les fondateurs qui dirigent leur propre entreprise avec l'application (mise en place de l'entreprise, ventes, marketing, service client, finances, projets et temps, IA et automatisation, indicateurs et routine hebdomadaire, confidentialité et conformité, passage à l'échelle), chacune avec une tâche de 10 minutes dans l'interface réelle ; avec son propre groupe et ses badges dans l'Académie. Version imprimée : [kurs-firma-fuehren.md](kurs-firma-fuehren.md) (générée à partir de `web/src/tour/content/company.ts` via `web/src/tour/company-course.ts`), et le manuel d'exploitation qui l'accompagne : [company-playbook.md](company-playbook.md).
- **Visites par module** : plus de 110 visites, une pour chaque domaine, de 5 à 15 étapes, en dix groupes : Premiers pas, Clients et activité quotidienne, Marketing, Sites web, formations et communauté, Chiffre d'affaires, Réputation, Service et support, IA, Paramètres et canaux, et Agence et exploitation. La liste complète avec le nombre d'étapes et la durée figure dans l'[annexe du manuel](handbook.md#appendix-all-module-tours) et dans l'Académie elle-même.
- **« ? » en haut à droite** : sur chaque page, les visites qui correspondent exactement à cette page, « Continuer » et le guide complet.
- **Progression et badges** : enregistrés par personne sur le serveur : visites commencées, visites terminées (✓), dernière étape. Si vous rechargez la page, vous revenez directement dans la visite en cours.
- **Entreprise d'entraînement** (agence uniquement) : un sous-compte distinct « Entreprise d'entraînement (Académie) » avec des contacts inventés (et leurs entreprises), des opportunités, des tâches, un rendez-vous, un formulaire, un site web, des produits, une facture, une campagne, un workflow, deux tickets, un article d'aide, l'objet personnalisé « Projets » avec deux enregistrements, des libellés d'association et un modèle de lead scoring (toutes les adresses e-mail en `…@example.com`). L'e-mail et le SMS y sont réglés sur « Enregistrer seulement » : rien n'est envoyé. Les visites avec exercices proposent d'y basculer au début. Créez-la et supprimez-la dans l'Académie ; tant que vous êtes dedans, un bandeau jaune en haut vous rappelle que tout n'est qu'entraînement.
- **État de la passation** (agence uniquement) : ce qui est configuré et ce qui manque (envoi d'e-mails/SMS, informations de facturation, canaux, téléphonie, téléphone dans le navigateur, assistant IA, agent téléphonique IA, Stripe, Google, chat du site web, planificateur social, service (attribution, boîte mail du support, centre d'aide et tickets ouverts sans responsable), migration depuis HubSpot, marque blanche, domaines, OAuth, boîtes mail, Supabase, Todoist, SaaS, sauvegardes, clés d'agence, application Android avec les téléphones associés), **qui a accès** (avec l'état de la 2FA) et **points en suspens** (administrateurs sans 2FA, configuration obligatoire manquante, sites web en panne, tâches en retard). Les données viennent des endpoints d'état existants : les mots de passe, jetons et clés ne sont jamais affichés.
- **Manuel** : tout le guide complet sous forme de document (*Académie → Manuel*), à imprimer ou à « Enregistrer au format PDF ». La même version est disponible en Markdown dans [handbook.md](handbook.md) (allemand : [handbook.de.md](handbook.de.md)) ; dans l'application, elle suit la langue de l'interface.
- **Guides dans l'application** : à la fin de chaque visite, « En savoir plus » mène au guide correspondant de `docs/`, directement dans l'application (uniquement connecté ; les connexions client ne voient que les guides sans détails sur le serveur).

<a id="getting-started"></a>
## Premiers pas

L'Académie est proposée là où vous en avez besoin :

- **Carte de bienvenue « Prêt en 10 minutes : ouvrir l'Académie »** : sur la page d'accueil (tableau de bord et vue d'ensemble de l'agence) tant que la première visite (« Trouvez vos repères ») n'est pas terminée ; dans la démo, en permanence (tous les visiteurs partagent une même connexion). ✕ la masque dans ce navigateur. Les nouvelles connexions la voient aussi en haut de la boîte de dialogue « Que voulez-vous faire ? » du mode simple : « Commencer l'Académie » reprend les objectifs choisis et ouvre la visite.
- **« Apprendre » / « Démarrer la visite »** : dans les vues vides des zones principales (contacts, conversations, agenda, formulaires, sites web et funnels, workflows, campagnes), dans l'en-tête de page du tableau de bord, de l'agence et des paramètres, et dans le bandeau de la démo (« Démarrer la visite guidée »). Le lien lance la visite qui correspond à la page ; s'il n'y en a pas, il ouvre l'Académie.
- **Menu d'aide « ? »** : tant que la première visite n'est pas terminée, il affiche « Apprendre : prêt en 10 minutes ».
- **Menu** : en mode simple, *Académie* fait partie des entrées fixes (à côté du tableau de bord, des conversations, des contacts, de l'agenda et des tâches).

Côté technique : `web/src/tour/learn.tsx` (léger, ne charge le moteur de visite qu'au clic ; `Empty` a pour cela la propriété `learn`) et `web/src/tour/welcome.tsx`.

<a id="using-the-academy"></a>
## Utiliser l'Académie

- **Suivant / Retour** font défiler la visite, **Passer** saute au chapitre suivant du guide complet (sinon, il met fin à la visite), **✕** ou **Esc** la met en pause : votre progression est conservée. Si une boîte de dialogue est ouverte, Esc ferme d'abord la boîte de dialogue.
- Les étapes marquées 👉 vous attendent : un clic, une saisie, un changement de page ou un message de réussite (« Enregistré »). « Suivant » fonctionne toujours.
- **Faites-le pour moi** remplit un exemple à certaines étapes (par ex. un nom), uniquement pour des saisies sans conséquence, jamais pour un envoi ou une suppression.
- Sur téléphone, l'explication apparaît sous forme de barre en bas ; le menu s'ouvre de lui-même pour la visite quand c'est nécessaire.
- Les connexions client ne voient que les visites et les étapes des zones qu'elles peuvent utiliser ; les visites et étapes d'agence sont réservées aux administrateurs.

<a id="for-developers"></a>
## Pour les développeurs

- Les visites sont de simples données dans `web/src/tour/content/*.ts` (types dans `web/src/tour/types.ts`), le moteur est dans `web/src/tour/engine.tsx`, la page dans `web/src/pages/Academy.tsx`, le serveur dans `server/modules/academy.ts`.
- Une étape désigne un élément via `data-tour="key"` (sur `Link`, `Field`, `Stat`, `Check` et `Empty` via la propriété `tour`). Disponibles automatiquement : `nav-<route>` (menu), `tab-<key>` (chaque onglet), `page-head` / `page-title` / `page-actions` (en-tête de page), `modal` / `modal-foot`, `search`, `jump`, `help`, `project-switcher`, `account`. Ajoutez seulement des attributs, ne modifiez jamais la mise en page.
- Types d'étape : `info`, `click` (continue après un clic sur l'élément), `navigate` (`to` : route ; `to: 'forms/'` = n'importe quelle sous-page), `fill` (attend une valeur ; pour une liste de sélection, l'option de `demo.fill`), `wait` (`toast`, `appear` ou `route`). `route` ouvre la page avant l'étape, `optional` autorise un élément absent (`missing` l'explique alors), `admin`/`perm` masquent des étapes, `demo` correspond à « Faites-le pour moi ».
- `tests/academy.test.ts` vérifie que chaque cible existe en tant que `data-tour` dans le code, que les routes et onglets sont réels, que les liens des guides pointent vers des titres existants et que `docs/handbook.md` / `docs/handbook.de.md` sont à jour (avec une ligne en anglais dans `web/src/tour/handbook.en.ts` pour chaque texte). Les pages sont tous les `case '…':` de `web/src/main.tsx` (même sans entrée de menu, par ex. `properties`). Si les chapitres sont renumérotés, leurs identifiants changent : une migration dans `server/modules/academy.ts` reporte la progression enregistrée (voir `002-journey-service-chapter`). Après des modifications du guide complet, régénérez le manuel :

  ```
  npm run docs:gen
  ```

### API

| Méthode | Chemin | Rôle |
| --- | --- | --- |
| GET | `/api/academy` | Progression par visite, visite en cours, entreprise d'entraînement |
| PUT | `/api/academy/tours/:id` | `{step, total, active?, done?}` : enregistrer la position ; `active` = en cours (reprend après un rechargement) |
| DELETE | `/api/academy/tours/:id` | Réinitialiser une visite |
| DELETE | `/api/academy/active` | Plus aucune visite en cours |
| POST / DELETE | `/api/academy/sandbox` | Créer (avec des données de démonstration) / supprimer l'entreprise d'entraînement, administrateurs uniquement |
| GET | `/api/academy/docs`, `/api/academy/docs/:name` | Guides de `docs/` (tous pour les administrateurs, une sélection pour les connexions client) |
