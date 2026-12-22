[English](helpdesk.md) · [Deutsch](helpdesk.de.md) · [Español](helpdesk.es.md) · **Français**

<a id="service-tickets-slas-knowledge-base-surveys--health-score"></a>
# Service : tickets, SLA, base de connaissances, sondages et score de santé

Le helpdesk d'HyperLevel, comparable à HubSpot Service Hub. Le menu **Service client** contient *Tickets*, *Base de connaissances* et *Sondages* ; les réglages se trouvent sous **Paramètres → Service client**. Droits : domaine **Service** (les accès clients ont besoin de la case « Service ») ; les réglages du service relèvent du domaine *Paramètres*, les scores de santé de *Contacts*. En mode SaaS, la formule doit inclure le domaine « Service » (les formules existantes ne le reçoivent pas automatiquement : cochez-le sous Agence → SaaS → Formule).

Aucun identifiant n'est nécessaire : les réponses partent par le mode d'envoi configuré (Paramètres → E-mail et SMS, canaux pour WhatsApp) ; l'e-mail → ticket fonctionne grâce à un transfert vers une URL de webhook.

## Tickets

Un ticket a un objet, une description, un **statut** (une étape d'un pipeline de tickets), une **priorité** (basse, normale, haute, urgente), une catégorie, des tags, un **responsable** (utilisateur) et une **équipe/file d'attente**, un contact (et un champ vide `company_id` pour un futur objet Entreprise), une **source** (e-mail, chat, WhatsApp, SMS, formulaire, portail, téléphone, manuel, API, workflow), une échéance, des notes internes et un **historique** avec les messages du client, les réponses, les notes, les changements de statut, de priorité et d'attribution, les alertes SLA et les évaluations.

**Pipelines :** celui par défaut est *Nouveau → En cours → En attente du client → Résolu → Fermé*. Sous *Paramètres → Service client → Pipelines*, vous pouvez créer autant de pipelines que vous voulez, avec leurs propres étapes ; chaque étape a un sens (*Nouveau*, *Ouvert*, *En attente*, *Résolu*, *Fermé*) et, en option, « Suspendre le SLA ».

**Vues :** liste ou kanban (glisser-déposer entre les étapes), filtres par statut, priorité, responsable (« Mes tickets », « Sans responsable »), équipe, catégorie, source, SLA (« bientôt à échéance », « dépassé ») et recherche (objet, texte, contact, `#number`). Les filtres s'enregistrent comme **vue**, pour vous seul ou pour l'équipe. **Actions groupées :** statut, priorité, attribution, équipe, tag, fusion, suppression.

**Fusion :** les doublons (par ex. une personne qui a écrit deux fois) en un seul ticket : l'historique, les tags et le contact passent sur le ticket cible, les autres sont fermés et renvoient vers lui.

<a id="where-tickets-come-from"></a>
### D'où viennent les tickets

| Voie | Fonctionnement |
| --- | --- |
| Conversations | Bouton **Créer un ticket** dans la conversation : il lie la conversation et reprend le dernier message du client. S'il existe déjà un ticket, le bouton vous y mène. |
| Boîte mail du support | *Paramètres → Service client → E-mail → ticket* : saisissez l'URL affichée (`/hooks/<sub-account>/support-email?key=…`) comme cible d'un transfert d'e-mails (Cloudflare Email Workers, ImprovMX, Mailgun Routes … ; JSON ou formulaire avec `from`, `to`, `subject`, `text`/`html`). Chaque e-mail devient un ticket ou rejoint le ticket ouvert de l'expéditeur ; si le service renvoie le même e-mail (même `Message-Id`), il n'est accepté qu'une fois. |
| E-mails entrants normaux | même page : « Un ticket si une règle s'applique » (adressé à l'adresse du support, objet contenant, domaine de l'expéditeur) ou « chaque e-mail ». En option aussi les e-mails de la synchronisation de boîte mail (IMAP), à partir de l'activation, sans les anciens. |
| Formulaires | Formulaire → Réglages → **Créer un ticket pour chaque envoi** (priorité, catégorie, équipe). Un champ « Objet »/« Motif » devient l'objet, toutes les réponses la description. |
| Portail client | « Mes demandes » dans le portail des membres (voir plus bas). |
| Appels | Bouton de ticket dans la liste des appels, avec la transcription de la messagerie vocale et l'appel lié. |
| API / MCP / workflow | `POST /api/tickets`, `ghl_create_ticket`, action de workflow **Créer un ticket**. |

**Les réponses dans le ticket** partent par l'envoi normal (e-mail, SMS, chat en direct, WhatsApp) vers le contact, apparaissent aussi dans Conversations et portent `[Ticket #123]` dans l'objet des e-mails. Si le client répond (avec ce numéro, ou par n'importe quel canal tant qu'un ticket est ouvert), le message arrive dans le ticket ; *En attente du client* et *Résolu* repassent alors à *En cours*. En option, HyperLevel envoie un **accusé de réception** (Paramètres → Service client → Réponses).

**Réponses types** avec des variables : `{{contact.first_name}}`, `{{contact.name}}`, `{{ticket.number}}`, `{{ticket.subject}}`, `{{ticket.status}}`, `{{agent.name}}`, `{{location.name}}` (valeur de repli : `{{contact.first_name|du}}`). Pendant que vous écrivez, HyperLevel propose des **articles d'aide** pertinents (un clic insère le titre et le lien).

<a id="assignment"></a>
### Attribution

*Paramètres → Service client → Équipes et attribution* : **Manuelle**, **à tour de rôle dans l'équipe par défaut** ou **par catégorie** (règle catégorie → équipe ou personne, sinon à tour de rôle). Chaque équipe a des membres, entre qui les tickets sont répartis à tour de rôle ; dans un ticket, « ↻ Personne suivante dans l'équipe » choisit à la main. **Charge** (onglet dans Tickets) : tickets ouverts, en attente, urgents et en retard par personne, ceux résolus au cours des 7 derniers jours, ceux sans responsable.

<a id="slas"></a>
## SLA

Un objectif par priorité pour la **première réponse** et la **résolution** (en heures, 8 h = une journée de travail). « Heures d'ouverture » ne compte que les heures d'ouverture du sous-compte (dans son fuseau horaire, sans les jours fériés ni les jours de fermeture), « 24 h/24 » compte chaque minute. Par défaut : urgente 1 h/1 jour, haute 4 h/3 jours, normale 1 jour/5 jours, basse 2/10 jours. Dans une étape avec « Suspendre le SLA » (*En attente du client*), le temps de résolution s'arrête puis reprend avec le temps restant. Si la priorité change, les nouveaux objectifs s'appliquent ; si un ticket résolu est rouvert, le temps de résolution repart de zéro.

Les comptes à rebours apparaissent dans la liste, le kanban et le ticket (« Réponse dans 3 h », en jaune « bientôt à échéance » à partir de 75 % du temps, réglable, en rouge « en retard »). L'horloge d'arrière-plan inscrit l'alerte et le dépassement dans l'historique, les signale par push et lance les workflows **SLA bientôt dépassé** et **SLA dépassé**. Escalade intégrée (désactivable) : prévenir le responsable par e-mail + push, monter la priorité d'un niveau, confier à une équipe. Davantage avec un workflow (modèle « SLA dépassé : priorité haute + prévenir l'équipe ») : action **Modifier / escalader un ticket** (statut, priorité « un niveau au-dessus », équipe, responsable y compris à tour de rôle, note, notification) et **Prévenir l'équipe**.

**Déclencheurs de workflow :** ticket créé, statut du ticket modifié, ticket attribué, SLA bientôt à échéance, SLA dépassé, score de santé en baisse, avec des filtres (priorité, catégorie, pipeline, étape, responsable, première réponse/résolution, couleur). Pour que chaque ticket lance le workflow, cochez « Les contacts peuvent parcourir le workflow plusieurs fois » dans le workflow. Dans celui-ci, les données du ticket sont disponibles sous `{{event.ticket.number}}`, `{{event.ticket.subject}}`, `{{event.ticket.url}}`, etc.

## Tableau de bord

*Tickets → Vue d'ensemble* : tickets ouverts par statut, priorité et responsable, ceux sans responsable, SLA dépassés ou bientôt à échéance, **taux de SLA** (première réponse et résolution, respectés ou manqués), délai moyen de première réponse et de résolution, tendance (tickets ouverts par jour, nouveaux et résolus), CSAT et NPS, sur 7, 30 ou 90 jours.

<a id="knowledge-base--help-center"></a>
## Base de connaissances et centre d'aide

Des catégories et des articles en Markdown (titres, listes, liens, images, encadrés, code, liens vidéo) avec aperçu, brouillon/publié, des tags comme termes de recherche, un titre et une description SEO, `noindex`. Les brouillons se consultent via un lien d'aperçu secret.

Vous activez le **centre d'aide** sous *Paramètres → Service client → Espace client et centre d'aide* (adresse, titre, message d'accueil, couleur, SEO, mention « Rien trouvé ? »). Il se trouve à `https://<your-domain>/help/<address>`, sur chaque domaine de site web connecté du sous-compte sous `/help` (aussi dans son `sitemap.xml`) et, en option, sur un domaine à lui (par ex. `help.company.com`, enregistrement CNAME/A pointant vers le serveur). Les visiteurs cherchent (titre, tags, texte), parcourent les catégories, notent les articles avec « Cet article vous a-t-il aidé ? » (une fois par visiteur et par jour) et accèdent à l'espace client par « Envoyer une demande ». Chaque page a un titre, une description, une URL canonique, des balises Open Graph et du JSON-LD ; `/help/<address>/sitemap.xml` liste tous les articles. Les vues et les notes apparaissent dans la liste des articles.

Les articles publiés rejoignent automatiquement les connaissances de l'**assistant IA** (suggestions de réponse, chatbot) ; MCP cherche avec `ghl_search_kb`.

<a id="client-portal-my-requests"></a>
## Portail client « Mes demandes »

Dans le portail des membres (`/portal/<sub-account>/tickets`, lien en haut et carte sur la page d'accueil) : les clients voient leurs tickets avec leur statut (« En attente de votre réponse »), lisent les réponses de l'équipe, répondent et envoient de nouvelles demandes (objet, sujet, message). Ils ne voient jamais les notes internes, les attributions ni le détail des SLA. Peuvent se connecter les contacts ayant un ticket (ou une formation ou une communauté) ; avec « Tout contact avec un e-mail peut se connecter », tout contact connu. Les formulaires du portail sont protégés contre les pages tierces (origine + jeton).

<a id="satisfaction-csat--nps"></a>
## Satisfaction (CSAT) et NPS

**CSAT :** quand un ticket est résolu ou fermé, le contact reçoit (éventuellement avec un délai) un lien signé : par e-mail avec cinq boutons à émoticônes, sinon par SMS. La page demande une note de 1 à 5 et un commentaire ; seul l'envoi compte (les analyseurs de messagerie qui ouvrent les liens ne votent pas). Le résultat s'affiche sur le ticket, sur le contact, dans le tableau de bord et sous *Sondages → Satisfaction* (moyenne, part de satisfaits, taux de réponse, répartition, commentaires). Événement `csat.received`. Le sondage part une seule fois par ticket : cela est noté sur le ticket avant l'envoi. Si le ticket est rouvert puis de nouveau résolu, aucun second sondage n'est envoyé (pas même tant que le premier est en cours d'acheminement). *Envoyer l'enquête* sur le ticket l'envoie volontairement une fois de plus ; un double clic dessus est refusé pendant l'acheminement. Un sondage de satisfaction compte juridiquement comme de la publicité : les contacts en « Ne pas déranger », ayant retiré leur consentement ou sans consentement selon le [contrôle avant envoi](consent.md#the-send-gate) ne le reçoivent pas (même à la main), et l'e-mail contient le lien de désabonnement.

**NPS :** *Sondages → Recommandation* → un sondage avec une question, un canal (e-mail/SMS), une audience (tags ou liste intelligente) et un texte avec `{{nps_link}}`. « Envoyer » contacte en arrière-plan tous les contacts concernés (hors « Ne pas déranger ») ; « Envoyer aux nouveaux contacts » écrit plus tard aux seuls nouveaux. Chaque destinataire est réservé avant l'envoi : deux exécutions simultanées ne lui écrivent donc pas deux fois ; un message qui était en cours lors d'un redémarrage n'est pas renvoyé, mais compté comme échec (« Envoi interrompu ») au bout de 30 minutes. Chaque lien est personnel et signé ; les réponses (0–10 + motif) peuvent être modifiées. NPS = % de promoteurs (9–10) − % de détracteurs (0–6). Événement `nps.received`.

<a id="customer-health-score"></a>
## Score de santé client

De 0 à 100 par contact, avec un feu tricolore (vert à partir de 70, jaune à partir de 40, réglable), calculé à partir de signaux pondérés : tickets ouverts, tickets en retard (SLA), dernière note CSAT, dernier NPS, jours depuis la dernière activité, factures en retard, état des opportunités (gagnées, ouvertes, perdues sur la dernière année) et engagement par e-mail (ouvertures et clics des 90 derniers jours). Chaque signal apporte de 0 à 100 points ; les signaux sans données ne comptent pas. Les pondérations, les seuils et « en baisse depuis » se règlent sous *Paramètres → Service client → Score de santé*.

Le score est recalculé dès qu'il se passe quelque chose de significatif (ticket, évaluation, paiement, opportunité, message, ouverture d'e-mail) et sinon toutes les 12 heures en arrière-plan. Il apparaît en **colonne et filtre** dans *Contacts* (il peut aussi être enregistré dans des listes intelligentes) et dans la carte **Service** de la fiche du contact (avec le détail, les tickets et les sondages). Si la couleur se dégrade ou si la valeur baisse d'au moins 15 points, le déclencheur **Score de santé en baisse** se lance (`health_score.dropped` avec `score, band, previousScore, previousBand`).

<a id="reports--import"></a>
## Rapports et import

**Rapports** (menu *Rapports*) : les sources *Tickets* (statut/étape, type de statut, priorité, catégorie, source, responsable, équipe, pipeline, tags, date de création, de première réponse, de résolution et de fermeture, délai de première réponse et de résolution en minutes, SLA dépassé (global, première réponse, résolution), CSAT ; indicateurs taux de SLA, taux de résolution, délai moyen de première réponse, délai moyen de résolution), *Satisfaction (CSAT)* (note, satisfait oui/non, commentaire, responsable ; note moyenne, part de satisfaits), *Recommandation (NPS)* (note, promoteur/passif/détracteur, sondage ; NPS) et *Score de santé des clients* (score, feu, évolution), chacune avec les champs du contact. Droits : domaine *Service* (score de santé : *Contacts*).

**Import HubSpot** (*Paramètres → Import*, élément « Tickets ») : les tickets HubSpot deviennent des tickets HyperLevel : pipeline d'après le nom (sinon le premier), étape d'après le nom ou le sens (« New » → Nouveau, « Waiting on contact » → Attend le client, « Waiting on us » → En cours, « Closed » → Fermé), priorité LOW/MEDIUM/HIGH/URGENT → basse/normale/haute/urgente, responsable et contact comme dans le reste de l'import, date de création d'origine. Une deuxième exécution met à jour au lieu de dupliquer (ID HubSpot sur le ticket). Les tickets importés n'ont pas d'échéances SLA et ne déclenchent aucun workflow.

<a id="api-mcp--events"></a>
## API, MCP et événements

Points d'accès : [docs/api.md](api.md#service-helpdesk). Outils MCP : `ghl_list_tickets`, `ghl_create_ticket`, `ghl_update_ticket`, `ghl_reply_ticket`, `ghl_search_kb`.

Événements (webhooks et workflows, tous avec `ticketId` et `ticket: {id, number, subject, status, status_kind, stage_id, pipeline_id, priority, category, source, owner_id, team_id, url}`, et `contactId` si un contact est rattaché) : `ticket.created`, `ticket.status_changed` (`from, to, stageId, status, kind, previousKind`), `ticket.assigned` (`ownerId, teamId, previousOwnerId`), `sla.warning` / `sla.breached` (`slaKind: first_response|resolution, dueAt`). S'y ajoutent `csat.received` (`ticketId, score, comment`), `nps.received` (`campaignId, score, comment`) et `health_score.dropped`.

<a id="for-developers"></a>
## Pour les développeurs

Modules : `server/modules/tickets.ts` (tables, tickets, pipelines, équipes, vues, réponses types, réglages, e-mail → ticket, formulaires, actions de workflow, MCP), `helpdesk-sla.ts` (horloge SLA, escalade, tableau de bord, charge), `knowledge-base.ts` (articles, centre d'aide, recherche, connaissances IA), `csat.ts` (CSAT, NPS), `health-score.ts`, `helpdesk-portal.ts` (via `app.services.portalKit`). Logique partagée : `server/services/tickets.ts` (créer/modifier/répondre/fusionner, routage des entrants), briques pures dans `services/helpdesk.ts`, `services/helpdesk-sla.ts` (calcul des heures d'ouverture) et `services/health-score.ts`. D'autres modules peuvent créer des tickets via `app.services.helpdesk.createTicket/updateTicket`, les imports passent par `app.services.ticketsImport` (idempotent par `external_source` + `external_id`) ; `helpdesk-reports.ts` enregistre les sources de rapport ; les nouvelles connaissances destinées à l'assistant IA arrivent par `app.services.aiKnowledge`.
