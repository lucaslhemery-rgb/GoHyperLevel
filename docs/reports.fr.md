[English](reports.md) · [Deutsch](reports.de.md) · [Español](reports.es.md) · **Français**

<a id="reports--dashboards"></a>
# Rapports et tableaux de bord

Vos propres analyses sur tous les domaines, comme les rapports de HubSpot : des rapports assemblés librement, plusieurs tableaux de bord avec une grille où l'on déplace et redimensionne, des modèles, le partage, un mode TV et des e-mails réguliers. Menu **Rapports** (juste sous *Tableau de bord* ; depuis le tableau de bord, aussi par **Tableaux de bord personnalisés**). Il ne demande ni identifiants ni paquet supplémentaire : l'application dessine elle-même tous les graphiques.

<a id="creating-a-report"></a>
## Créer un rapport

**Rapports → Créer un rapport** (ou **+ Rapport**). Vous réglez tout à gauche et l'aperçu à droite montre aussitôt le résultat.

1. Choisissez la **source de données** (voir le tableau plus bas).
2. **Type de graphique** : Chiffre clé (avec comparaison à la période précédente), Ligne, Aires, Colonnes, Empilé, Barres, Secteurs, Anneau, Entonnoir (par ex. les étapes du pipeline), Carte de chaleur (par ex. jour de la semaine × heure), Tableau (triable d'un clic sur la colonne). Quand vous changez de type, l'éditeur propose les regroupements adaptés (Ligne → par date, Carte de chaleur → jour et heure, Entonnoir → étape).
3. **Indicateurs** (jusqu'à 6) : Nombre, indicateurs calculés de la source (taux de gain, prévision pondérée du chiffre d'affaires, MRR, taux d'absence …), somme, moyenne, min. et max. des champs numériques, « Compter les valeurs uniques ». Les graphiques montrent le premier indicateur (ou tous ceux qui ont la même unité), le tableau les montre tous.
4. **Regrouper par** (jusqu'à 2) : n'importe quel champ ; les champs de date par jour, semaine, mois, trimestre, année, jour de la semaine ou heure, toujours dans le fuseau horaire du sous-compte. Les jours ou semaines vides apparaissent à 0. Avec deux regroupements, le second devient la série (empilée) ; au-delà de 8 séries, le reste est réuni dans « Autres ».
5. **Filtres** (jusqu'à 20) : est / n'est pas / est l'un de / contient / commence par / est vide ; pour les nombres, supérieur, inférieur, entre ; pour les dates, dans la période (par ex. « 30 derniers jours ») / avant / après ; oui/non ; « a le tag ».
6. **Période** : quel champ de date (par ex. *Créé le*, *Gagnée le*, *Payée le*) et quelle période : Aujourd'hui, Hier, Cette semaine ou Semaine dernière, les 7, 30, 90 ou 365 derniers jours, Ce mois-ci ou Mois dernier, Ce trimestre ou Trimestre dernier, Cette année ou Année dernière, les 12 derniers mois, Toute la période, ou du … au …. **Comparer à la période précédente** place la période d'avant en regard de chaque valeur ; « Ce mois-ci » (jusqu'à aujourd'hui) est comparé aux mêmes jours du mois précédent, « 30 derniers jours » aux 30 jours d'avant. **Conserver cette période dans le tableau de bord** rend le rapport indépendant de la période du tableau de bord (par ex. « Montant du pipeline ouvert » sur toutes les données).
7. **Sous-comptes** : « Ce sous-compte uniquement » ou « Tous mes sous-comptes (agence) » (vue agence ; chaque source dispose pour cela du groupe *Sous-compte*).
8. **Maximum (Top N)** : seulement les N plus grands groupes.

En haut : bascule **Tableau/Graphique**, **CSV** (pour Excel : point-virgule, virgule décimale), **Voir le tableau de bord** (existant ou nouveau), **Enregistrer dans la bibliothèque** (nom, description, visible par moi seulement / l'équipe de ce sous-compte / tous les administrateurs). Les rapports enregistrés se trouvent sous **Bibliothèque** ; ceux d'autres personnes peuvent être enregistrés en copie.

<a id="data-sources"></a>
### Sources de données

| Source | Contenu | Exemples |
| --- | --- | --- |
| Contacts | Source, Responsable, Ville, Tags, « A une opportunité », « Est client », première et dernière source (attribution) | Leads par source, Lead → opportunité |
| Opportunités | Pipeline, Étape, Statut, Valeur, Devise, Valeur pondérée, Probabilité, Motif de perte, Signature prévue (aussi « en retard »), Créée, Gagnée, Perdue ou Clôturée le, Jours jusqu'à la clôture, champs du contact | Valeur du pipeline par étape, taux de gain, prévision du chiffre d'affaires (aussi par mois de signature), motifs de perte, vélocité des opportunités |
| Tâches | Responsable, ouverte ou faite, en retard, échéance, date de réalisation | Tâches par utilisateur, taux de réalisation |
| Rendez-vous | Agenda, Statut, Origine, Durée, Délai de réservation | Taux d'absence, taux de présence, taux d'annulation |
| Messages | Canal, Sens, Statut, Envoyé par, ouvert ou cliqué (personnes uniquement), ouvert par un robot | Messages par canal, taux d'ouverture |
| Conversations | non lues, en favori, date de début | nouvelles conversations par semaine |
| Appels | Sens, Statut, décroché, Membre de l'équipe, Durée | Appels par utilisateur, taux de décroché, minutes d'appel |
| Factures et paiements | Type, Statut, en retard (à partir du lendemain de l'échéance, dans le fuseau horaire du sous-compte), Facture d'abonnement, TTC, HT, TVA, client | chiffre d'affaires encaissé, montants ouverts ou en retard |
| Chiffre d'affaires par produit | Lignes de facture avec quantité et chiffre d'affaires HT | Chiffre d'affaires par produit |
| Abonnements (MRR) | factures récurrentes ramenées au mois | MRR, ARR, MRR par périodicité |
| Campagnes | Destinataires par campagne | envois, taux d'ouverture et de clic (personnes uniquement ; Apple Mail, les proxys et les analyseurs figurent à part sous « Ouvert ou cliqué par un robot », voir [docs/email-tracking.md](email-tracking.md)) |
| Réponses aux formulaires | Formulaire, champs du contact | Réponses, conversion en opportunité ou en client |
| Attribution (points de contact) | Points de contact par type, canal, source, medium, campagne, funnel | visiteurs uniques par canal |
| Commissions d'affiliation | Partenaire, programme, statut, montant | Commission par partenaire |
| Inscriptions aux formations | Formation, statut, commencée ou terminée | Taux d'achèvement |

S'y ajoutent « Entreprises », une source pour chaque objet personnalisé avec ses propriétés, et « Scores des leads » ([docs/objects.md](objects.md#snapshots-supabase-reports-import)). D'autres modules (par ex. les tickets) peuvent enregistrer leurs propres sources, voir [architecture.md](architecture.md#reports-custom-data-sources).

<a id="custom-contact-fields"></a>
### Champs de contact personnalisés

Les champs personnalisés des contacts (*Paramètres → Champs personnalisés*) sont disponibles dans la source **Contacts** sous **Champs personnalisés** : les **champs numériques** comme indicateurs (somme, moyenne, min., max., par ex. « Somme du budget par formule », aussi comme bloc de tableau de bord), les champs **à choix**, **oui/non**, **date** et texte pour regrouper et filtrer. Chaque champ ne s'applique que dans les sous-comptes où il a été créé ; les champs nouveaux ou modifiés sont disponibles aussitôt. Détails techniques : `server/modules/report-custom-fields.ts` (étend la source `contacts` dans `app.services.reportSources`, clé de champ `cf_<key>`).

<a id="stage-probability-weighted-forecast"></a>
### Probabilité par étape (prévision pondérée)

**Opportunités → Modifier le pipeline** : à droite de chaque étape, la probabilité en % qu'une opportunité y soit gagnée. Vide = automatique selon la position (avec 4 étapes : 20/40/60/80 %). Les opportunités gagnées comptent pour 100 %, les perdues pour 0 %. La **prévision du chiffre d'affaires (pondérée)** est la somme des valeurs × probabilités de toutes les opportunités ouvertes. Désormais, l'application enregistre la date de gain ou de perte au changement de statut ; les opportunités plus anciennes utilisent leur dernière modification.

<a id="expected-close-loss-reason-and-currency"></a>
### Signature prévue, motif de perte et devise

Chaque opportunité a une **date de signature prévue** facultative, une **devise** (EUR par défaut) et, quand elle passe à « Perdue », un **motif de perte**. La date alimente la prévision par mois (tableau de bord Ventes : *Prévision par mois de conclusion prévu*, modèle Living Boards `forecast_by_close_month`) ; le filtre *Clôture en retard* montre les opportunités ouvertes dont la date est passée. Vous choisissez les motifs dans la liste du pipeline (**Opportunités → Modifier le pipeline → Motifs de perte**, un motif par ligne ; vide = liste par défaut) ou vous en écrivez un vous-même. *Opportunités perdues par motif* (tableau de bord Ventes, modèle de board `lost_reasons`) regroupe par `lost_reason` avec le nombre et `calc:lost_value`. Les montants en devises différentes **ne sont pas convertis** : les totaux du kanban s'affichent côte à côte par devise et, dans les rapports, le regroupement `currency` les sépare.

Le motif de perte est **obligatoire** au passage à « Perdue » : dans l'interface, par l'API (`lost_reason`), par MCP (`ghl_update_opportunity`), par le hook REST `move_stage` et dans l'application mobile. Les étapes d'automatisation ont un champ « Motif de perte » ; s'il reste vide, « Per Automation » y est inscrit (application mobile sans saisie : « Per App »). Repasser l'opportunité à Ouvert efface le motif ; les opportunités perdues avant cette mise à jour restent modifiables sans motif.

## Tableaux de bord

**Rapports → Tableaux de bord** affiche votre tableau de bord par défaut (ou le premier) ; en haut à gauche, vous passez de l'un à l'autre parmi tous ceux que vous avez le droit de voir.

- **Ligne de filtres** : période (s'applique à tous les widgets sans période fixe), sous-compte ou tous, Actualisation auto (1, 5, 15 ou 60 minutes), *Avec la période précédente*, recharger.
- **Modification** : faites glisser les widgets par la poignée, redimensionnez-les par le coin en bas à droite (grille de 12 colonnes, les autres se décalent), changez le titre directement, ✕ retire. Au clavier : placez le focus sur la poignée, déplacez avec les flèches, redimensionnez avec Maj. **+ Widget** va chercher un rapport enregistré ou ouvre l'éditeur ; le crayon d'un widget le modifie dans l'éditeur (**Mettre à jour le widget**).
- **Partage** : moi seulement, l'équipe de ce sous-compte ou tous les administrateurs. Les tableaux de bord partagés sont en lecture seule pour les autres, et chacun ne voit **que les chiffres des sous-comptes et des domaines auxquels il a lui-même accès**. C'est aussi là que se trouve **Utiliser par défaut**.
- **Mode TV** : plein écran pour l'écran du bureau, actualisé au moins chaque minute ; Échap ou ✕ pour quitter.
- Sur téléphone, les widgets sont empilés.

<a id="templates"></a>
### Modèles

**Rapports → Modèles → Tableau de bord à partir d'un modèle** crée en un clic :

- **Ventes** : valeur ouverte du pipeline, prévision pondérée du chiffre d'affaires, taux de gain, vélocité des opportunités, valeur du pipeline par étape (entonnoir), prévision par étape, chiffre d'affaires gagné par mois, opportunités par responsable.
- **Marketing** : nouveaux leads, lead → opportunité, réponses aux formulaires, taux d'ouverture, leads par source, leads par semaine, performance des campagnes, conversion des formulaires.
- **Chiffre d'affaires** : MRR, chiffre d'affaires encaissé, factures ouvertes et en retard, chiffre d'affaires par mois et par produit, factures ouvertes par client, MRR par périodicité.
- **Activité** : appels, messages sortants, tâches faites, taux de décroché, appels, messages et tâches par utilisateur, carte de chaleur des messages entrants.
- **Rendez-vous** : rendez-vous, taux d'absence, de présence et d'annulation, rendez-vous par agenda et par semaine, taux d'absence par agenda, carte de chaleur.

<a id="schedules-report-by-e-mail"></a>
## Envois programmés (rapport par e-mail)

Sur un tableau de bord, **Par e-mail** : chaque jour, chaque semaine (jour de la semaine) ou chaque mois (du 1 au 28) à l'heure choisie, à 20 adresses au maximum. L'e-mail contient les indicateurs avec leur évolution par rapport à la période précédente et chaque graphique sous forme de tableau avec des barres (sans images, lisible dans n'importe quelle messagerie), plus un lien vers le tableau de bord. Période par défaut : hier, la semaine dernière ou le mois dernier. Il part par l'envoi d'e-mails du sous-compte (**Paramètres → E-mail et SMS**, SMTP) ; sans SMTP, il est seulement journalisé. Les chiffres sont calculés avec les droits de la personne qui a créé l'envoi. **Rapports → Envois programmés** : aperçu, envoyer maintenant, modifier, mettre en pause, supprimer ; le résultat du dernier envoi y est aussi affiché.

<a id="security--limits"></a>
## Sécurité et limites

- Chaque requête est limitée aux sous-comptes de l'utilisateur (administrateurs : tous ; accès client : les leurs ; clés d'API d'un sous-compte : celui-là seulement) ; les accès client ont besoin du droit *Tableau de bord* et du droit du domaine concerné (par ex. *Factures et produits* pour les sources de chiffre d'affaires).
- Offres SaaS : les domaines que l'offre d'un sous-compte n'inclut pas sont aussi absents de ses rapports.
- Toutes les valeurs sont transmises à la base de données comme paramètres, les noms de champs proviennent uniquement de la liste fixe de la source. Au maximum 1 000 groupes par rapport, et une requête est interrompue au bout de 8 secondes (« Réduisez la période ou filtrez »).

<a id="api--mcp"></a>
## API et MCP

REST sous `/api/reports/*` (voir [api.md](api.md)), outils MCP `ghl_run_report` (rapport libre : source, indicateurs, regroupements, filtres, période, comparaison, vue agence), `ghl_list_dashboards` et `ghl_get_dashboard` (tous les widgets avec leurs chiffres, au besoin sur une autre période).

```bash
# Pipeline value of open deals per stage
curl -X POST https://crm.example.com/api/reports/run -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"query":{"source":"opportunities","measures":["sum:value","calc:forecast"],"group_by":["stage"],"filters":[{"field":"status","op":"eq","value":"open"}],"range":"all"}}'
```
