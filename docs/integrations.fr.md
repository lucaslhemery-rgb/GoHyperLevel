[English](integrations.md) · [Deutsch](integrations.de.md) · [Español](integrations.es.md) · **Français**

<a id="integrations-zapier-make-n8n-rest-hooks-inbound-webhooks-hubspot-migration-lexware-officesevdesk"></a>
# Intégrations : Zapier, Make, n8n, REST hooks, webhooks entrants, migration depuis HubSpot, Lexware Office/sevDesk

Tout ce que les utilisateurs de HubSpot connaissent sous « Apps & integrations », auto-hébergé et sans marketplace. Vue d'ensemble avec état en direct :

- **Agence → Intégrations → Catalogue** : toutes les intégrations fournies (Stripe, Twilio, Meta/WhatsApp, Google/Microsoft, fiche Google, Todoist, Postiz, OpenShorts (studio vidéo), Norman, Supabase, Anthropic, comptes publicitaires, SMTP/IMAP, MCP), plus Zapier, Make, n8n, REST hooks, webhooks entrants et les migrations depuis HubSpot/GHL (Migration), avec recherche, catégories, état (configuré / incomplet / en attente / utilisable tout de suite) et mode d'emploi. Les intégrations propres à chaque sous-compte affichent « x sous-comptes sur y configurés ». Les anciennes cartes de réglages se trouvent sous **Configuration**. Les modules ajoutent leurs propres entrées, avec leur sonde d'état, via `app.services.catalogExtra` (par ex. le studio vidéo).
- **Sous-compte → Applications** : le même catalogue pour le sous-compte en cours. Les accès clients ne voient les réglages de l'agence que sous la forme « Configuré par l'agence ». Sous les intégrations fournies apparaissent les applications correspondantes de **Composio** (plus de 250 applications avec connexion gérée) ; s'y ajoutent les onglets *Applications Composio*, *Événements d'application*, *IA et MCP* et *Connexions directes* (Slack/Discord, Notion, Google Sheets), voir [docs/connectors.md](connectors.md).

L'état provient des points d'accès d'état existants (`GET /api/stripe`, `/api/telephony/settings`, `/api/settings/meta`, `/api/ai/settings`, `/api/ads/accounts`, `/api/agency/todoist`, …) : aucune API externe n'est appelée. API : `GET /api/integrations/catalog` (sous-compte), `GET /api/agency/integrations/catalog` (administrateurs uniquement).

## REST hooks

Des déclencheurs instantanés pour les outils d'automatisation qui suivent le modèle REST hook (comme c'est l'usage avec Zapier) : l'outil enregistre une URL cible pour un déclencheur, et HyperLevel y envoie chaque événement correspondant par un `POST`.

| Endpoint | Rôle |
| --- | --- |
| `GET /api/hooks/me` | Tester la connexion (nom/ID du sous-compte) |
| `GET /api/hooks/triggers` | Déclencheurs avec leurs filtres |
| `GET /api/hooks/triggers/:key/sample` | Données d'exemple : les trois derniers événements réels des 30 derniers jours, sinon un modèle (l'effacement RGPD d'un contact supprime ses exemples et ses livraisons) |
| `POST /api/hooks` | S'abonner : `{target_url, event, filters?, source?, label?}` (`hookUrl`/`url`/`targetUrl` fonctionnent aussi) → abonnement avec `id` et `secret` |
| `GET /api/hooks`, `GET/PATCH/DELETE /api/hooks/:id` | Lister, suspendre/reprendre (`{status: active\|paused}`), changer les filtres, se désabonner |
| `POST /api/hooks/:id/test` | Livrer un exemple immédiatement |
| `GET /api/hooks/deliveries`, `GET /api/hooks/deliveries/:id`, `POST /api/hooks/deliveries/:id/retry` | Journal des livraisons (30 jours), détail avec payload/réponse, renvoi |

**Déclencheurs** (`event`) : `contact.created`, `contact.updated`, `contact.tagged` (filtre `tag`), `opportunity.created` (`pipeline_id`), `opportunity.stage_changed` (`pipeline_id`, `stage_id`), `opportunity.won`, `opportunity.lost` (`pipeline_id`), `form.submitted` (`form_id`), `appointment.booked`, `appointment.cancelled` (`calendar_id`), `invoice.paid`, `product.purchased` (`product_id`), `task.completed`, `message.inbound` (`channel`), `call.missed`, `review.received` (avis propres, Google et [autres plateformes](reputation.md), champ `source`), `any` (tous les événements, avec en option `events: [...]`).

**Payload** : `{id, event, type, location_id, occurred_at, contact_id, contact, data}`. `id` est le même pour un événement donné (pour dédoublonner), `contact` est le contact complet, `data` les données brutes (par ex. `data.opportunity`, `data.appointment`, `data.invoice`).

**Livraison** : en-tête `x-pghl-signature = sha256(secret + body)` (comme pour les webhooks sortants), plus `x-pghl-event`, `x-pghl-delivery`, `x-pghl-hook`, `x-pghl-attempt`. 2xx = livré. Les erreurs réseau, les dépassements de délai (10 s), les codes 408, 429 et 5xx sont réessayés : après 1 min, 5 min, 30 min, 2 h et 6 h (6 tentatives au maximum). Les autres 4xx sont définitifs. **410 Gone** trois fois de suite → l'abonnement est désactivé (réactivez-le dans la liste). Les cibles situées dans des réseaux internes sont bloquées.

**Actions** (`POST /api/hooks/actions/<action>`, exécutées en interne par l'API REST normale, avec les mêmes droits, contrôles et journal) : `create_contact`, `update_contact` (par `contact_id`/`email`/`phone`, `new_email`), `add_tag`, `remove_tag`, `create_opportunity` (pipeline/étape par ID **ou par nom**), `move_stage`, `create_task`, `add_note`, `send_message`, `create_invoice_draft` (`items: [{name, qty, price}]` en euros HT ou `price_cents`). Si un contact n'est pas connu par son e-mail ou son téléphone, `add_tag`, `create_opportunity`, `create_task`, `add_note`, `send_message` et `create_invoice_draft` le créent. **Recherches** : `GET /api/hooks/search/contacts?email|phone|q|id`, `GET /api/hooks/search/opportunities?contact_id|email|status|q|id` (10 résultats au maximum chacune).

Authentification : clé de sous-compte (`pghl_…`, Paramètres → API et webhooks) ou clé d'agence (`pghla_…`) avec `x-location-id`. Dans l'interface, **Paramètres → API et webhooks** affiche les abonnements (source Zapier/Make/n8n/API, état, dernière réponse) et le journal des livraisons.

## Zapier

Le dépôt contient une application privée prête à l'emploi : `integrations/zapier/` (Zapier Platform CLI). C'est vous qui décidez de l'envoyer ou non :

```bash
cd integrations/zapier && npm install && npx zapier login && npx zapier register "HyperLevel" && npx zapier push
```

Connexion dans Zapier : adresse (par ex. `https://crm.example.com`), clé d'API et, pour les clés d'agence, ID du sous-compte. Sont inclus : les 17 déclencheurs en déclencheurs instantanés, les 10 actions, « Find contact (or create) », « Find opportunity » et des listes déroulantes pour les pipelines, étapes, tags, formulaires, agendas et produits. Détails : [integrations/zapier/README.md](../integrations/zapier/README.md).

## Make

Une application personnalisée au format JSON dans `integrations/make/` (base, connexion, webhook dédié avec attach/detach, déclencheur instantané, actions, recherches, RPC). Créez-la dans Make sous **Custom Apps** et collez-y les sections : [integrations/make/README.md](../integrations/make/README.md).

## n8n

Des modèles importables dans `integrations/n8n/` (uniquement des nœuds webhook, HTTP request et déclencheur manuel) : créer un abonnement, recevoir des événements, formulaire → opportunité, opportunité gagnée → brouillon de facture, lead venu de l'extérieur, appel manqué → rappel. Accès dans n8n : authentification par en-tête « HyperLevel API » avec `Authorization: Bearer pghl_…`. [integrations/n8n/README.md](../integrations/n8n/README.md).

<a id="inbound-webhooks"></a>
## Webhooks entrants

Déclencheur de workflow **« Webhook reçu (avec correspondance des champs) »** (`webhook.received`), pour les outils qui savent seulement « envoyer un webhook à une URL » (boutiques, Typeform, Calendly, vos propres sites) :

- Chaque workflow doté de ce déclencheur reçoit une URL secrète `https://<domain>/hooks/in/<token>` (copiez-la dans le déclencheur ; « Nouvelle URL » invalide l'ancienne).
- Les cinq dernières requêtes sont conservées comme **données de test** (30 jours au maximum) ; « Attendre des données de test » affiche les nouvelles aussitôt. En **mode test**, la requête est seulement enregistrée, le workflow ne démarre pas. Si le workflow n'est pas actif, l'URL répond 409 (les données de test sont tout de même enregistrées). L'effacement RGPD d'un contact supprime les données de test qui contiennent son adresse e-mail ou son numéro de téléphone.
- **Correspondance des champs** : chemin dans le JSON (`customer.email`, `items.0.sku`, `order[0].id`) → champ du contact, champ personnalisé (`custom.<key>`), tags ou « Ne pas déranger » ; « Associer automatiquement » propose des champs d'après leur nom, « Aperçu » montre le résultat sans l'enregistrer. Sans correspondance, `email`, `phone`, `first_name`, `last_name`, `name`, `company` … et `tags` sont lus directement (ou dans `contact`). S'y ajoutent des tags fixes par workflow.
- Le contact est créé ou fusionné d'après l'e-mail ou le téléphone, puis le workflow démarre ; dans le workflow, tout le JSON est disponible sous `{{webhook.…}}`.
- **Signature facultative** : « Exiger la signature » génère un secret (visible une seule fois, stocké chiffré). Chaque requête doit alors porter `X-Signature-256: sha256=<HMAC-SHA256 du corps brut, hex>` (ou `X-Hub-Signature-256`, `X-Pghl-Hmac` ; le Base64 convient aussi), sinon 401.
- **Limite** par URL : 60 requêtes par minute par défaut (1–600) ; au-delà, 429.
- **Réessais** : si l'expéditeur joint un ID de livraison (`webhook-id`, `svix-id`, `Idempotency-Key`, `X-Webhook-Id`, `X-Delivery-Id`, `X-GitHub-Delivery`, `X-Shopify-Webhook-Id` …), une même livraison ne démarre le workflow qu'une fois (pendant 7 jours) ; le réessai reçoit `{ok: true, duplicate: true}`. Sans ID, chaque requête compte.

API (session ou clé) : `GET/PUT /api/inbound-webhooks/:workflowId` (`{mapping: [{from, to}], tags, capture, rate_limit}`), `POST …/secret` (`{enabled: false}` la désactive), `POST …/rotate`, `POST …/preview` (`{capture_id?, payload?, mapping?}`), `DELETE …/captures`. Le déclencheur classique « Webhook entrant » (`/hooks/workflow/:id?key=`) reconnaît les réessais grâce aux mêmes ID de livraison et rejette avec un 400 les requêtes sans e-mail, téléphone ni nom (auparavant, des contacts vides étaient créés).

<a id="hubspot-import"></a>
## Importation depuis HubSpot

**Paramètres → Import → Migrer depuis HubSpot** fait entrer un compte HubSpot dans le sous-compte en cours.

1. Dans HubSpot : Settings → Integrations → **Private Apps** → « Create a private app ». Autorisations (lecture) : `crm.objects.contacts.read`, `crm.objects.companies.read`, `crm.objects.deals.read`, `crm.objects.owners.read`, `crm.schemas.contacts.read`, `crm.lists.read`, `tickets`, `sales-email-read`.
2. Saisissez le jeton (`pat-…`) : il est vérifié (`/account-info/v3/details`), stocké **chiffré** et n'est plus jamais affiché ; « Déconnecter » le supprime.
3. Choisissez les éléments et lancez un **essai à blanc** : nombre par domaine dans HubSpot, déjà importés, nouveaux.
4. **Lancer l'import** : il s'exécute en arrière-plan, avec la progression de chaque étape et un journal ; « Mettre en pause » et « Reprendre » (aussi après des erreurs ou un redémarrage du serveur : il repart de la position enregistrée).

| HubSpot | HyperLevel |
| --- | --- |
| Owner (propriétaire) | Utilisateur ayant le même e-mail (pour « Attribué à » sur les contacts, opportunités et tâches) ; sans correspondance : une note dans le journal |
| Propriétés de contact | champs personnalisés (toutes celles que vous avez créées, plus la fonction, l'étape du cycle de vie, le statut du lead, le secteur, l'état ou la région, le téléphone mobile) ; les valeurs de liste en texte brut |
| Contacts | contacts (nom, e-mail, téléphone/mobile, entreprise, adresse, site web, anniversaire, date de création, source « HubSpot ») ; les contacts existants ayant le même e-mail sont fusionnés |
| Entreprises | module Entreprises s'il est installé (`app.services.companies`), sinon le nom de l'entreprise dans le champ « Entreprise » du contact |
| Pipelines d'opportunités + étapes | pipelines avec les mêmes étapes (les étapes que vous ajoutez ensuite sont conservées) |
| Opportunités | opportunités (montant, étape, gagnée/perdue d'après l'étape, responsable) ; les opportunités sans contact sont comptées puis ignorées |
| Notes | notes sur le contact (HTML → texte, date d'origine) |
| Tâches | tâches (faite/ouverte, échéance, responsable) |
| Appels, e-mails, réunions | activités dans la chronologie du contact (`hubspot.call` etc., date d'origine) |
| Tickets | module d'assistance, s'il est installé (`app.services.ticketsImport`), sinon ignorés avec une note |
| Listes de contacts | tags portant le nom de la liste |

L'import peut être relancé plusieurs fois : chaque ID HubSpot est mémorisé (`hubspot_ids`), une deuxième exécution met à jour au lieu de dupliquer. Les contacts importés ne déclenchent ni workflows ni webhooks. Limites de HubSpot : une courte pause entre les appels ; sur un 429, le délai `Retry-After` est respecté (sinon 1 s, 2 s, 4 s … jusqu'à 30 s, 6 tentatives au maximum), de même pour les 5xx ; ensuite l'exécution s'arrête et peut être reprise. Si l'autorisation d'un élément manque (403), cet élément est ignoré avec une note.

API (uniquement avec une session ouverte dans l'interface) : `GET /api/import/hubspot` (connexion sans le jeton, éléments, dernier essai à blanc et dernier import), `PUT/DELETE /api/import/hubspot/connection` `{token}`, `POST /api/import/hubspot/dry-run` `{parts}`, `POST /api/import/hubspot/start` `{parts}` (éléments : `owners, contacts, companies, deals, notes, tasks, engagements, tickets, lists`), `GET /api/import/hubspot/jobs[/:id]`, `POST /api/import/hubspot/jobs/:id/pause|resume`.

**Pour les modules d'entreprises ou d'assistance** (un point d'ancrage pour que l'import les utilise) : `app.services.companies = { upsert(locationId, {name, domain, website, phone, address, city, postal_code, country, industry, external_source, external_id, existing_id}) → {id} | id, linkContact?(locationId, companyId, contactId) }` (ou bien `app.services.associations.link(locationId, {type:'company', id}, {type:'contact', id})`) et `app.services.ticketsImport(locationId, {external_source, external_id, existing_id, subject, content, pipeline, stage, priority, contact_id, assigned_to, created_at}) → {id} | id`.

<a id="lexware-office-and-sevdesk-live-sync"></a>
## Lexware Office et sevDesk : synchronisation en direct

HyperLevel émet la facture (numérotation sans trou, document clôturé, PDF et XRechnung) et votre logiciel de comptabilité en reçoit automatiquement une copie. Auparavant, il n'y avait que l'import ponctuel de la [Migration](umzug.md) et le lien manuel (`ghl_link_invoice`).

**Où :** sous-compte → **Applications → Comptabilité** (aussi dans le catalogue des intégrations sous *Lexware Office (synchronisation en direct)* / *sevDesk (synchronisation en direct)*). Un seul logiciel par sous-compte.

**Connexion :**

| Logiciel | Ce que vous saisissez | Où le trouver |
| --- | --- | --- |
| Lexware Office (anciennement lexoffice) | Clé d'API de la Public API | Lexware Office → *Settings → Extensions → Public API* (en allemand : Einstellungen → Erweiterungen → Public API) → créer une clé (une offre avec accès à l'API est nécessaire) |
| sevDesk | Jeton d'API | sevDesk → *Settings → Users* (en allemand : Einstellungen → Benutzer) → votre utilisateur → *API token* |

La clé est stockée chiffrée (AES-256-GCM avec la clé du serveur) et n'est jamais renvoyée au navigateur : la page affiche seulement `…abcd`. **Tester la connexion** appelle `GET /v1/profile` (Lexware) ou `GET /SevUser` (sevDesk ; le premier utilisateur devient l'interlocuteur des factures sevDesk si vous n'en désignez pas un autre).

**Ce qui se passe :**

1. Une facture ou un avoir est **clôturé** (à la main, au paiement, par une facture d'annulation, via Stripe, à partir d'un devis) : l'événement `invoice.finalised` le place dans la file d'attente. Un seul ordre d'envoi par document et par logiciel : un événement répété, un transfert manuel ou une modification ultérieure n'en créent jamais un second.
2. Le **client** est recherché ou créé dans le logiciel : d'abord par le lien enregistré, puis par le numéro de client d'un champ de contact personnalisé (clé par défaut `customer_number`, remplie par l'import de la Migration), puis par l'adresse e-mail, sinon comme nouveau client (entreprise avec interlocuteur, ou particulier ; adresse de facturation, e-mail, téléphone, numéro de TVA). Dans Lexware, le *client collectif* peut être utilisé à la place.
3. Le **document** :
   - **Lexware Office :** un justificatif de vente (`POST /v1/vouchers`, type `salesinvoice` / `salescreditnote`) portant le numéro HyperLevel comme numéro de justificatif, les dates de facture, de prestation et d'échéance, une ligne par taux de TVA (HT, TVA, taux, catégorie comptable, par défaut *Produits* `8f8664a8-fd86-11e1-a21f-0800200c9a66`), après quoi le PDF d'HyperLevel est joint (`POST /v1/vouchers/{id}/files`). Lexware comptabilise le justificatif mais n'émet pas de seconde facture. Une facture de solde est comptabilisée sans les factures d'acompte déduites, qui l'ont déjà été une par une.
   - **sevDesk :** une facture (`POST /Invoice/Factory/saveInvoice`) avec le numéro HyperLevel, toutes les lignes (prix HT, taux de TVA, unité), la règle fiscale tirée du régime de TVA d'HyperLevel (imposition normale → 1, exportation → 2, livraison intracommunautaire → 3, exonération § 4 → 4, autoliquidation → 5, petite entreprise § 19 → 11 ; l'ancien `taxType` est envoyé aussi), le type de facture `RE`/`TR`/`ER`, puis *marquée comme envoyée* (`PUT /Invoice/{id}/sendBy` avec `VPDF` : aucun e-mail ne part). Les avoirs et les factures d'annulation deviennent des avoirs sevDesk (`POST /CreditNote/Factory/saveCreditNote`) avec le numéro HyperLevel.
4. L'ID attribué par le logiciel est enregistré dans **`invoice_links`** (fournisseur `lexware` / `sevdesk`) : la liste des factures affiche le badge, `ghl_list_invoices` le renvoie.
5. Toutes les deux heures (et avec **Synchroniser les paiements**), HyperLevel interroge le logiciel sur les **factures liées encore ouvertes** (Lexware `GET /v1/payments/{id}`, sevDesk `GET /Invoice/{id}`). Tout ce qui y a été encaissé au-delà de ce qu'HyperLevel connaît est enregistré par la voie normale des paiements (`recordPayment`, source `lexware` / `sevdesk`, date du logiciel) : la facture passe à *payée* ou *partiellement payée*, `invoice.paid` lance les workflows, la comptabilité et, si elle est activée, la conversion hors ligne Google Ads.

**Jamais deux fois :** en plus de l'ordre unique par document, l'ID attribué par le logiciel est enregistré dès qu'il existe (et l'ordre retient jusqu'où il est allé : créé, PDF joint, marqué comme envoyé) ; une nouvelle tentative reprend à cet endroit au lieu de tout recommencer. Avant toute création, HyperLevel cherche dans le logiciel un document portant le même numéro (`GET /v1/vouchers?voucherNumber=`, `GET /Invoice?invoiceNumber=`) et le lie à la place : cela couvre aussi une exécution interrompue entre « créé » et « enregistré ». Une facture déjà liée à un autre fournisseur (par ex. Norman) est ignorée.

**Limites et erreurs :** Lexware autorise deux requêtes par seconde et par clé ; HyperLevel cadence chaque appel d'une clé en conséquence (sevDesk : quatre par seconde). Sur un `429`, le délai `Retry-After` est respecté ; les `5xx` et les connexions coupées sont réessayés trois fois avec une attente au sein d'une même exécution ; ensuite une nouvelle tentative suit après 1 min, 5 min, 15 min, 1 h, 3 h, 6 h et 12 h, puis l'ordre s'arrête. Une clé refusée (`401/403`) ou un document rejeté par le logiciel (`400/406/422`) provoque un arrêt immédiat. Tout est consigné dans le **journal** de la page ; les ordres arrêtés proposent **Réessayer**, et l'entrée du catalogue passe au jaune tant qu'un ordre échoue.

**Factures plus anciennes :** **Transférer des factures plus anciennes** met en file les factures clôturées à partir d'une date et encore liées nulle part (200 par clic).

**Options (correspondance) :** rapprochement des clients (associer ou créer / client collectif Lexware), champ personnalisé contenant le numéro de client, avoirs activés ou non, rapprochement des paiements activé ou non ; Lexware : joindre le PDF, catégorie comptable ; sevDesk : marquer comme envoyée, interlocuteur (ID SevUser), ID d'unité. Désactiver *Transférer automatiquement* suspend la synchronisation sans oublier la clé.

**Non inclus (pour l'instant) :** les paiements enregistrés dans HyperLevel ne sont pas envoyés au logiciel (saisissez-les là-bas ou laissez faire l'import bancaire) ; un escompte déduit dans le logiciel laisse le reliquat ouvert dans HyperLevel ; les modifications ou suppressions faites dans le logiciel ne reviennent pas ; un seul logiciel par sous-compte. L'intégration suit la documentation publique de l'API des deux logiciels et elle est testée sur des simulations : vérifiez d'abord une facture, un avoir et un paiement avec un compte réel (en particulier la recherche d'e-mail de sevDesk `GET /CommunicationWay`, les champs de l'avoir et les catégories comptables Lexware pour les ventes en autoliquidation ou exonérées).

API (sous-compte, domaine *Paramètres*) : `GET /api/books-sync` (fournisseur, options, état, compteurs, sans la clé), `PUT /api/books-sync` `{provider: lexware|sevdesk, api_key?, enabled?, options?: {contact_match: auto|collective, customer_number_field, push_credit_notes, pull_payments, attach_pdf, category_id, mark_sent, sev_user_id, unity_id}}`, `DELETE /api/books-sync`, `POST /api/books-sync/test`, `GET /api/books-sync/jobs?status=`, `GET /api/books-sync/log`, `POST /api/books-sync/jobs/:id/retry`, `POST /api/books-sync/invoices/:id/push`, `POST /api/books-sync/backfill` `{since: YYYY-MM-DD}`, `POST /api/books-sync/pull`. Code : `server/modules/books-sync.ts` (file d'attente, hooks, routes), `server/services/books-sync-model.ts` (payloads, cadence, attentes), `server/services/books-sync-http.ts` (clients ; hooks de test `app.services.booksSyncFetch` / `booksSyncSleep`).

<a id="openapi--api-reference"></a>
## OpenAPI et référence de l'API

- `GET /api/openapi.json` : spécification OpenAPI 3.1 de l'API REST publique et des REST hooks (avec une section `webhooks` pour les livraisons), par ex. pour Postman, Insomnia, n8n ou des générateurs de code.
- `GET /api/docs.html` : la référence sous forme de page web, rendue par nos soins (sans CDN ni script). `/api/docs` est déjà l'API des documents des projets, d'où le `.html`.

Les deux sont générés à partir d'un catalogue de routes écrit à la main (`server/services/openapi.ts`) ; un test vérifie que chaque chemin documenté existe dans le routeur.
