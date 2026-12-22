[English](objects.md) · [Deutsch](objects.de.md) · [Español](objects.es.md) · **Français**

<a id="companies-custom-objects-associations--lead-scoring"></a>
# Entreprises, objets personnalisés, associations et scoring des leads

Le CRM relationnel à la manière de HubSpot : en plus des contacts et des opportunités, il y a des **entreprises**, des **objets personnalisés** (par ex. véhicules, contrats, biens immobiliers), des **associations** avec libellés entre toutes sortes de fiches, une page **Propriétés** pour tous les champs et le **scoring des leads**. Rien à configurer, aucun identifiant : tout fonctionne sur votre propre serveur.

<a id="companies"></a>
## Entreprises

Menu **Entreprises** (sous Contacts).

- **Champs :** nom, domaine, secteur, taille (1-10 … 1000+, un nombre est classé dans une tranche), téléphone, site web, adresse/code postal/ville/pays, responsable, étape du cycle de vie (abonné, lead, MQL, SQL, opportunité, client, ambassadeur, autre), description, plus des propriétés personnalisées (voir plus bas).
- **Pas de doublons :** chaque domaine n'existe qu'une fois. Créer une entreprise avec un domaine déjà connu met à jour l'entreprise existante (API, import, workflows). Les entreprises en double (même nom) se regroupent avec **Fusionner** sur la page de l'entreprise : contacts, opportunités, notes et champs vides suivent.
- **Contacts ↔ entreprises :** relation plusieurs à plusieurs, avec exactement une **entreprise principale** par contact. Le champ « Entreprise » du contact affiche toujours son nom et reste ainsi compatible avec les fonctions plus anciennes (variable `{{contact.company}}`, exports, Supabase) :
  - Si vous saisissez un nom d'entreprise sur le contact (formulaire, API, import), l'entreprise portant ce nom devient principale ; si elle n'existe pas, elle est créée (désactivable).
  - Si vous videz le champ, l'association reste, seule la mention « principale » disparaît. Si l'association principale est retirée ou l'entreprise supprimée, l'entreprise suivante prend sa place (sinon le champ devient vide).
  - Renommer une entreprise modifie le champ de tous les contacts qui l'ont comme entreprise principale.
  - Les changements sans événement (import CSV, workflow « Définir un champ ») sont repris par le traitement d'arrière-plan en quelques minutes.
- **Automatiquement par domaine e-mail :** les contacts en `…@firma.de` sont associés à l'entreprise `firma.de` (à la création du contact et quand une entreprise reçoit son domaine), jamais pour les adresses de messagerie gratuite (gmail.com, web.de, gmx.de, t-online.de, outlook.com, icloud.com …). En option, HyperLevel crée lui-même une entreprise pour les domaines professionnels inconnus. Les réglages se trouvent derrière l'icône d'engrenage de la liste des entreprises (« Vérifier tous les contacts maintenant » vérifie alors l'ensemble des contacts).
- **Opportunités :** les nouvelles opportunités sont associées à l'entreprise principale de leur contact ; d'autres entreprises peuvent être associées dans la fenêtre de l'opportunité.
- **Page de l'entreprise :** propriétés (par groupe), indicateurs (contacts, valeur des opportunités hors perdues, tâches ouvertes), **activité** tirée des modifications de l'entreprise *et* de tous les contacts associés, notes, tâches (visibles aussi sous *Tâches*), toutes les associations avec leurs libellés.
- **Liste :** recherche, filtres sur chaque champ (y compris les propriétés personnalisées, le nombre de contacts et d'opportunités, la valeur des opportunités), choix et ordre des colonnes, **vues enregistrées** par utilisateur (au besoin visibles par l'équipe), import CSV (les colonnes sont détectées ; même domaine, sinon même nom, met à jour ; fichiers en UTF-8 ou, comme avec l'export Excel « CSV (séparateur : virgule) », en Windows-1252) et export CSV.
- **Les listes de contacts et les listes intelligentes** filtrent sur les propriétés des entreprises associées (Contacts → « Entreprise : … »), par ex. tous les contacts d'entreprises du secteur « Software » ; le filtre fait alors partie de la liste intelligente, et donc aussi des campagnes.

<a id="custom-objects"></a>
## Objets personnalisés

Le menu **Objets** affiche tous les objets ; les objets personnalisés figurent aussi directement en dessous dans la barre latérale.

- **Créer un objet :** nom au singulier et au pluriel, icône, description et **propriété d'affichage** (le nom d'une fiche dans les listes et les associations, par ex. « Immatriculation », au besoin unique). Les autres propriétés s'ajoutent dans la même fenêtre ou plus tard. Le nom interne commence toujours par `p_` (par ex. `p_fahrzeuge`) et n'entre ainsi jamais en conflit avec les types d'autres modules.
- **Les propriétés** ont un type : texte, texte sur plusieurs lignes, nombre, montant (€), date, date et heure, liste, choix multiple, case à cocher, URL, e-mail, téléphone, utilisateur, fichier (envoi), et, en option, **obligatoire** et **unique**. Les valeurs sont contrôlées et normalisées selon le type à l'enregistrement (par ex. « 1.234,50 » → 1234.5, « 03.10.2026 » → 2026-10-03, « 24.12.2026 18:00 » → 18 h dans le fuseau horaire du sous-compte, options sans tenir compte de la casse ; un jour comme le 31 février n'existe pas).
- **Fiches :** liste avec recherche, filtres (comparaisons adaptées à chaque type), colonnes, tri et vues enregistrées par utilisateur ; page de la fiche avec propriétés, activité (chaque modification sous la forme ancien → nouveau), notes et associations ; import CSV (en-têtes de colonnes = noms des propriétés, les propriétés uniques mettent à jour au lieu de créer des doublons, erreurs avec numéro de ligne) et export.
- Supprimer un objet supprime aussi ses fiches, propriétés, vues et associations (l'interface demande d'abord confirmation).

<a id="associations"></a>
## Associations

Chaque fiche peut être associée à n'importe quelle autre : contacts, entreprises, opportunités, tâches, fiches d'objets personnalisés, **tickets** du helpdesk, et les types que d'autres modules enregistrent. Le champ **Associations** apparaît sur les pages de contact, d'entreprise et de fiche ainsi que dans la fenêtre de l'opportunité : rechercher, associer, poser des libellés, marquer comme principale, retirer.

- **Les libellés** décrivent la relation, par ex. contact ↔ entreprise « Décideur », « Contact de facturation », contact ↔ véhicule « Conducteur ». Vous créez les libellés sous *Propriétés* pour l'objet concerné ; un libellé supprimé disparaît de toutes les associations.
- Si une fiche est supprimée (contact, opportunité, tâche, entreprise, fiche, y compris à la suite de la suppression d'un sous-compte ou d'un pipeline), ses associations disparaissent automatiquement.
- Les événements `association.created` / `association.removed` sont envoyés aux webhooks.

<a id="properties"></a>
## Propriétés

Menu **Objets → Propriétés** (ou *Paramètres → Champs et tags → Toutes les propriétés*) : une seule page pour les champs personnalisés des **contacts** (les champs personnalisés existants, utilisables tels quels, désormais avec groupe et description), des **entreprises**, des **opportunités** et de chaque **objet personnalisé**.

- Rangez les propriétés dans des **groupes** (ils structurent les propriétés sur les pages d'entreprise et de fiche), avec libellé, type, options, description (texte d'aide sous le champ), obligatoire, unique. Les propriétés standard sont affichées pour référence.
- Les propriétés de contact proposent les types pris en charge par la page du contact (texte, plusieurs lignes, nombre, date, liste, case à cocher, e-mail, téléphone, URL) ; on n'y trouve ni « obligatoire » ni « unique ».
- **Les propriétés des opportunités** se modifient dans la fenêtre d'opportunité du pipeline.
- Quand vous supprimez une propriété d'entreprise, d'opportunité ou d'objet, ses valeurs sont effacées ; les champs de contact conservent leurs valeurs (comme auparavant). « Unique » ne peut être activé que s'il n'y a pas de valeurs en double.

## Workflows

- **Déclencheurs :** « Entreprise créée », « Entreprise modifiée », « Propriété de l'entreprise modifiée » (propriété et, en option, nouvelle valeur, par ex. étape = `customer`), « Fiche (objet personnalisé) créée ou modifiée », « Propriété d'une fiche modifiée » (par objet). Les workflows s'exécutent par contact : ce sont les **contacts associés à la fiche** qui sont lancés, au choix uniquement avec un certain libellé (par ex. seulement « Décideur ») ou uniquement ceux dont c'est l'entreprise principale. Variables : `{{event.company.name}}`, `{{event.company.custom.<key>}}`, `{{event.record.display}}`, `{{event.record.properties.<key>}}`, `{{event.property}}`, `{{event.value}}`.
- **Actions :** « Créer une entreprise/fiche » (valeurs avec variables, entreprise par domaine sans doublon, association immédiate avec le contact, avec un libellé et comme entreprise principale), « Modifier une entreprise/fiche » (la fiche du déclencheur, toutes les fiches associées au contact ou l'entreprise principale), « Associer des fiches » (trouver au moyen d'une propriété, par ex. l'entreprise dont le domaine = `{{contact.email}}`, les adresses e-mail étant converties en domaine, et la créer au besoin si aucune ne correspond ; ou la fiche du déclencheur).

## Scoring des leads

Menu **Scoring des leads** (Marketing). Un ou plusieurs **modèles** par sous-compte ; l'un d'eux est le **score principal** (colonne, filtre et tri dans la liste des contacts).

- **Propriétés (adéquation) :** des points quand un contact correspond : champs du contact (source, e-mail, ville …), champs personnalisés, tags, origine issue de l'attribution (première et dernière source, medium, campagne, nombre de visites) et **propriétés des entreprises associées** (secteur, taille, étape, propriétés d'entreprise personnalisées). Comparaisons : est, n'est pas, contient, est vide / n'est pas vide, supérieur ou inférieur à.
- **Activité (engagement) :** des points par événement : e-mail ouvert, lien cliqué, formulaire envoyé, page visitée (attribution), rendez-vous réservé, message reçu (tout canal, ou seulement chat, WhatsApp, SMS, réponse par e-mail), appel abouti, opportunité créée ; pour chaque critère, en option, un **maximum de points** et une **période** (par ex. seulement les clics des 90 derniers jours). L'activité passée compte aussi (elle est lue dans les données existantes).
- **Les points négatifs** se soustraient (messagerie gratuite, domaine d'un concurrent …) ; le score ne descend jamais sous 0 et un **plafond** est possible (par ex. 100).
- **Décroissance :** par ex. −10 % tous les 30 jours sans activité (dernière ouverture, clic, envoi, réservation, message …).
- **Seuils** nommés, par ex. MQL à partir de 50, SQL à partir de 80 : ils apparaissent sous forme d'étiquette sur le contact et dans la liste.
- **Recalcul** immédiat lors des événements concernés (nouveaux tags, formulaires, clics, rendez-vous, messages, changements d'entreprise …) et chaque nuit (décroissance, périodes) ; « Recalculer » fonctionne à tout moment. Après une modification des règles, le recalcul est immédiat.
- **Sur le contact :** score avec son seuil, détail par critère et **historique** (quand, pourquoi, ▲/▼).
- **Liste des contacts :** colonne « Score » (triable), filtre « Score : à partir de MQL/SQL », aussi dans les listes intelligentes et donc dans les campagnes. API : `GET /api/contacts?score_min=50`, `?score_label=SQL` (= SQL ou plus), `?sort=score`.
- **Déclencheurs de workflow :** « Le score du lead atteint un seuil » (modèle, seuil ; seulement quand le score passe au-dessus) et « Score du lead modifié » (hausse ou baisse, score minimal) ; variables `{{event.score}}`, `{{event.label}}`, `{{event.previous}}`.

<a id="snapshots-supabase-reports-import"></a>
## Snapshots, Supabase, rapports, import

- **Les snapshots** contiennent les **définitions** : objets personnalisés, toutes les propriétés avec leurs groupes, groupes et descriptions des champs de contact, libellés d'association et modèles de scoring ; jamais d'entreprises, de fiches ni de scores.
- **Miroir Supabase :** des tables supplémentaires `ghl_companies` (avec `custom` en JSON), `ghl_object_records` (`object_type` = une clé comme `p_fahrzeuge`, `object_label`, `display`, `properties` en JSON) et `ghl_associations` (avec les noms des libellés). Le SQL se trouve, comme d'habitude, sous *Agence → Intégrations → Miroir Supabase* (exécutez-le une nouvelle fois).
- **Rapports :** les sources de données « Entreprises » (secteur, taille, étape, responsable, ville, date de création, valeur des opportunités au total, gagnées et ouvertes, nombre de contacts et d'opportunités, propriétés d'entreprise personnalisées), pour chaque objet personnalisé une source « <plural> (objet) » avec ses propriétés comme regroupements et indicateurs, et « Scores des leads » (modèle, seuil, score, score moyen, part au-dessus d'un seuil, champs du contact).
- **Import HubSpot** (*Applications → HubSpot*) : les entreprises arrivent dans ce module (sans doublons même si l'import est répété : par l'identifiant HubSpot, sinon par le domaine) et leurs contacts sont associés (première entreprise = principale).

<a id="permissions"></a>
## Droits

Les entreprises, fiches, associations, vues et scores relèvent du domaine **Contacts et tâches** ; créer ou modifier des objets, propriétés, libellés et modèles de scoring exige les **paramètres du sous-compte** (tout le monde peut lire les listes). Les clés d'agence en « lecture seule » ne peuvent rien modifier.

<a id="api--mcp"></a>
## API et MCP

Tous les points d'accès sont dans [api.md](api.md#companies-objects--associations). Outils MCP : `ghl_list_companies`, `ghl_upsert_company`, `ghl_list_object_types`, `ghl_search_records`, `ghl_upsert_record`, `ghl_associate`, `ghl_lead_score`.

```bash
# Create a company or update it by domain, and associate two contacts
curl -X POST https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"name":"Muster GmbH","domain":"muster.de","industry":"Software","custom":{"tier":"A"},"contact_ids":["…","…"]}'

# Create a record of a custom object (unique property = no duplicate) and associate it with a contact
curl -X POST https://crm.example.com/api/objects/p_fahrzeuge/records -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"properties":{"name":"HH-AB 123","marke":"VW","kilometer":"12.000"},"associations":[{"type":"contact","id":"…","label":"Fahrer"}]}'

# Filter: companies in the software industry with more than €10,000 deal value, sorted by deal value descending
curl -G https://crm.example.com/api/companies -H "Authorization: Bearer $KEY" \
  --data-urlencode 'filters=[{"field":"industry","op":"eq","value":"Software"},{"field":"deals_value","op":"gt","value":10000}]' --data-urlencode 'sort=-deals_value'
```

<a id="for-developers-connecting-other-modules"></a>
## Pour les développeurs : connecter d'autres modules

- `app.services.associations` : `registerType({type, label, plural, icon, table, get(locationId, id) → {id, name, sub?, link?}, search?})` enregistre un type de fiche à vous (avec `table`, les associations sont retirées automatiquement à la suppression), ainsi que `link(loc, a, b, {labels, primary})`, `unlink`, `list(loc, ref, {type, label})`, `ids`, `primary`, `setPrimary`, `removeAll`, `onChange`. Exemple du helpdesk : `registerType({ type: 'ticket', label: 'Ticket', plural: 'Tickets', table: 'tickets', get: … })`.
- `app.services.objectSchema` : propriétés par objet (`defs`, `validate`, `createProperty`), activité et notes par fiche.
- `app.services.companies` : `upsert(loc, input)` → `{id, created, company}` (idempotent pour les imports avec `external_source`/`external_id`), `linkContact`, `get`, `update`, `list`, `findByDomain`, `syncContact` ; `app.services.customObjects` : `types`, `type`, `upsert`, `update`, `get`, `list`.
- Nouveaux hooks dans le noyau : `app.services.supabaseTables` (vos propres tables miroir avec leur SQL), `app.services.workflowTriggerFilters` (filtres pour vos propres déclencheurs), `app.services.contactSorts` (vos propres tris pour la liste des contacts).
