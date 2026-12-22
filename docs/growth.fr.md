[English](growth.md) · [Deutsch](growth.de.md) · [Español](growth.es.md) · **Français**

<a id="growth-attribution-affiliates--ad-reports"></a>
# Growth : attribution, affiliés et rapports publicitaires

Trois modules qui travaillent ensemble :

- **Attribution** : d'où viennent les leads, les clients et le chiffre d'affaires (UTM, gclid/fbclid, referrer, page d'entrée), premier et dernier point de contact sur la fiche contact, rapport par source, campagne ou funnel. Sans Google Analytics, sans Meta Pixel : tout passe par votre propre serveur.
- **Gestion des affiliés** : les partenaires font la promotion avec leur propre lien (`?ref=<code>`), touchent une commission sur les ventes et consultent leurs chiffres dans un petit espace partenaire.
- **Rapports publicitaires** : dépenses, clics et leads de Meta Ads et Google Ads (lecture seule, chaque jour), reliés à l'attribution pour donner le coût par lead (CPL) et le ROAS. En option, la Conversions API renvoie les leads et les achats à Meta.
- **Gestionnaire de publicités** : créez des campagnes Meta et Google Ads directement dans HyperLevel (en pause, avec contrôle et confirmation), gérez-les et récupérez comme contacts les leads des publicités à formulaire. Le gestionnaire définit les paramètres UTM automatiquement, les chiffres apparaissent dans le même rapport publicitaire ; voir [docs/ads-manager.md](ads-manager.md).

Menu : **Attribution** (sous *Marketing*) et **Affiliés** (sous *Chiffre d'affaires*). Permissions : le rapport relève du domaine *Tableau de bord*, les réglages de suivi et de comptes publicitaires du domaine *Paramètres*, les affiliés du domaine *Factures et produits*.

<a id="attribution"></a>
## Attribution

<a id="what-is-captured"></a>
### Ce qui est relevé

| Où | Comment |
| --- | --- |
| Pages de funnel et de site web | À chaque requête, le serveur lit les paramètres UTM (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`), les identifiants de clic (`gclid`, `gbraid`/`wbraid`, `fbclid`, `msclkid`, `ttclid`, `li_fat_id`), le code d'affiliation (`ref`) et le referrer. La page reçoit un jeton visiteur signé que transmettent les formulaires, les prises de rendez-vous intégrées, les liens d'achat et le chat en direct. |
| Liens d'achat `/buy/…` | comme les pages de funnel ; le jeton traverse Stripe Checkout jusqu'à l'achat |
| Formulaires `/f/…` | les paramètres UTM de la page sur laquelle se trouve le formulaire |
| Prise de rendez-vous, chat en direct | le jeton ou l'adresse de la page sur laquelle fonctionne la réservation ou le chat |
| autres sites web (WordPress et compagnie) | avec le script sous *Attribution → Suivi et comptes publicitaires* (voir plus bas) |

Sans UTM : identifiant de clic → source de la régie publicitaire (`google / cpc`, `facebook / social` …), moteur de recherche connu → `organic`, réseau social → `social`, autre site web → `referral`, rien du tout → `(direct)`. Un lien d'affiliation sans UTM apparaît comme `affiliate / affiliate`.

Sur le **contact** (carte *Origine*), vous trouvez le premier et le dernier point de contact avec la campagne, le funnel et l'heure, et en dessous tout l'historique. Le « dernier contact » est la dernière visite *non directe* avant la conversion (une personne venue d'abord par Google puis ayant tapé l'adresse plus tard reste attribuée à Google).

<a id="report"></a>
### Rapport

*Attribution → Rapport* : période (avec 7/30/90 jours et « Année »), regroupement par **source**, **source / support**, **campagne** ou **funnel**, attribution au **premier** ou au **dernier contact**. Par ligne : nouveaux leads (contacts créés sur la période), opportunités gagnées avec leur montant (selon le jour du gain), clients payants et chiffre d'affaires (factures payées, Stripe compris, selon la date de paiement). **CSV** télécharge le tableau (avec BOM, il s'ouvre dans Excel avec les accents intacts).

Les contacts sans données (import, saisie manuelle, sans consentement) apparaissent comme `(inconnue)`.

<a id="filtering-contacts--smart-lists"></a>
### Filtrer les contacts et les listes intelligentes

Dans **Contacts**, on trouve (dès que des données existent) des filtres par source et par campagne, au choix sur le premier ou sur le dernier contact seulement ; `(sans provenance)` affiche les contacts sans données. « Enregistrer le filtre » crée une liste intelligente : les campagnes adressées à cette liste utilisent le même filtre. Par l'API : `GET /api/contacts?attr_source=google&attr_campaign=Sommer&attr_touch=first`.

<a id="utm-parameters-in-ads"></a>
### Paramètres UTM dans les publicités

- **Meta Ads** (publicité → *Paramètres d'URL*) : `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
- **Google Ads** (compte → *Modèle de suivi*) : `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}` ; le marquage automatique (`gclid`) peut rester activé en plus.

Pour les rapports publicitaires, `utm_campaign` doit correspondre au **nom de la campagne** ou à l'**ID de la campagne** (la casse ne compte pas).

<a id="embedding-other-websites"></a>
### Intégrer d'autres sites web

```html
<script src="https://<your-domain>/a/<locationId>/t.js" async></script>
```

Le script (prêt à copier sous *Suivi et comptes publicitaires*) signale la visite à `/api/public/attribution/<locationId>/touch`, n'enregistre le jeton qu'avec consentement dans un cookie propre à **ce** site web, et l'ajoute aux liens et aux iframes de formulaires (`/f/`), de prises de rendez-vous (`/book/`) et de liens d'achat (`/buy/`) ; le chat en direct le lit aussi.

Consentement depuis votre bandeau de cookies :

```js
window.pghlConsent = true;        // before the script, or later:
pghl.consent(true);               // yes – the cookie is set
pghl.consent(false);              // no – the cookie is deleted
// alternatively the banner sets a cookie pghl_consent=1 (yes) or 0 (no)
```

<a id="consent-on-funnel-pages"></a>
### Consentement sur les pages de funnel

Pour des raisons de sécurité, les pages de funnel s'exécutent dans un bac à sable : les scripts de la page ne peuvent pas y déposer de cookies. C'est pourquoi :

- Cochez **« Afficher sur les pages de funnel un petit avis maison avec ‘D'accord / Non’ (seulement avec ‘Uniquement avec consentement’) »** : un avis sobre avec *D'accord / Non, merci* en bas de chaque page de funnel (seulement dans le mode « Seulement avec consentement » et tant qu'aucun choix n'a été fait).
- ou votre propre bandeau renvoie vers `<website>/pghl-consent?v=1` (oui) ou `?v=0` (non), éventuellement avec `&r=/page` comme chemin de retour (uniquement des chemins du même site web). Sur le domaine de l'application, le chemin est `/p/<funnel>/pghl-consent`, et pour les liens d'achat `/a/consent?v=1&r=/buy/…`.
- **Le bandeau de cookies d'HyperLevel** (*Paramètres → Consentement et mentions légales → Bandeau cookies*, [docs/consent.md](consent.md#cookie-banner-cmp)) remplace le petit avis : s'il est activé, **un seul** bandeau apparaît. Le cookie visiteur `pghl_vid` est déposé quand les *Statistiques* ou le *Marketing* sont autorisés ; le choix est enregistré dans le cookie `pghl_cmp` (avec `pghl_consent` en forme abrégée) et journalisé.

<a id="settings"></a>
### Réglages

*Attribution → Suivi et comptes publicitaires → Suivi* :

| Réglage | Effet |
| --- | --- |
| Relever la provenance | désactivé = rien n'est relevé |
| Cookie visiteur | **Seulement avec consentement** (par défaut), **Toujours** (uniquement avec une base légale qui vous est propre), **Jamais** |
| Durée du cookie | 1 à 730 jours, 90 par défaut |
| Bandeau d'avis | voir ci-dessus |

<a id="privacy-gdpr-tdddg"></a>
## Confidentialité (RGPD, TDDDG)

- **Aucun suivi par des tiers.** Aucun script tiers n'est chargé ; toutes les données sont dans votre base de données.
- **Cookie `pghl_vid` :** un identifiant aléatoire (ni nom ni e-mail), interne (first-party), `HttpOnly`, `SameSite=Lax`, de durée réglable. Il n'est **pas** techniquement nécessaire : selon le § 25 TDDDG (anciennement TTDSG), il exige un consentement. C'est pourquoi « Seulement avec consentement » est la valeur par défaut. Ne choisissez « Toujours » que si vous pouvez justifier correctement une autre base légale.
- **Cookie `pghl_consent` :** il n'enregistre que le choix (oui/non) et, pour cela, il est techniquement nécessaire.
- **Sans consentement**, rien n'est enregistré sur l'appareil : le jeton n'existe que dans la page qui a été ouverte. Si une personne y envoie un formulaire, la provenance de *cette* visite est attribuée au nouveau contact (le visiteur transmet les données avec le formulaire). Les visites directes sans cookie ne laissent aucune trace.
- **Non, c'est non :** avec `pghl_consent=0` ou avec Global Privacy Control activé (`Sec-GPC: 1`, sans un oui explicite), la visite n'est pas relevée du tout.
- **Minimisation des données :** la page d'entrée et le referrer sont enregistrés sans la chaîne de requête (elle contient parfois des e-mails ou des jetons). Les visites qui n'ont pas donné de contact sont supprimées par l'application à l'expiration de la durée du cookie. Les aperçus de liens et les robots d'indexation sont ignorés.
- **Suppression :** quand un contact est supprimé, tout son historique de provenance disparaît avec lui (droit à l'effacement).
- **Politique de confidentialité**, formulation proposée : *« Nous enregistrons sur notre propre serveur la publicité ou le site web qui vous a mené jusqu'à nous (paramètres de campagne, page d'origine, page d'entrée). Avec votre consentement (art. 6, § 1, a du RGPD, § 25, al. 1 TDDDG), nous déposons pour cela un cookie qui nous est propre avec un identifiant aléatoire (durée 90 jours). Les données ne sont pas transmises à des tiers. »*, à compléter par les paragraphes sur la Conversions API de Meta et sur le programme d'affiliation, si vous les utilisez.
- **Conversions API (Meta) :** transmet à Meta l'e-mail, le téléphone et le nom sous forme d'empreinte SHA-256, ainsi que l'identifiant de clic. Il s'agit d'un transfert de données personnelles à Meta (États-Unis, responsabilité conjointe), qui exige un **consentement** et une mention dans la politique de confidentialité. Désactivée par défaut ; lorsqu'elle est activée, seuls sont envoyés les contacts venus par des publicités Meta **et** dont le consentement « Suivi et cookies → Marketing » est confirmé (bandeau de cookies ou saisie manuelle), comme pour les conversions hors ligne de Google Ads. Sans consentement, la conversion apparaît dans la liste comme *bloquée*.
- **Conversions hors ligne (Google Ads) :** transmet à Google l'identifiant de clic (gclid/gbraid/wbraid), la valeur et, avec les conversions améliorées pour les leads, l'e-mail et le téléphone sous forme d'empreinte SHA-256. HyperLevel n'envoie que les contacts dont le consentement « Suivi et cookies → Marketing » est confirmé (vérifié à l'événement et juste avant l'envoi) et les signale avec `consent.adUserData: GRANTED`. N'oubliez pas la mention dans la politique de confidentialité. Mise en place : [docs/ads-manager.md](ads-manager.md#offline-conversions-google-ads).
- **Les rapports publicitaires** ne lisent que des chiffres de campagne agrégés, aucune donnée personnelle.
- **Programme d'affiliation :** le nom, l'e-mail et les coordonnées bancaires des partenaires sont conservés pour le règlement (art. 6, § 1, b du RGPD). Les partenaires ne voient jamais les noms ni les e-mails des clients qu'ils ont recommandés, seulement la date, le type et le montant de la commission.

<a id="affiliate-manager"></a>
## Gestion des affiliés

<a id="setup"></a>
### Mise en place

1. **Affiliés → Programmes → + Programme** :
   - **Commission** en pourcentage du montant HT ou en montant fixe par vente,
   - **Compte :** le dernier ou le premier clic,
   - **Durée du cookie** (ancienneté maximale du clic à l'arrivée du lead ; le cookie visiteur lui-même suit l'attribution, réglez-y donc une durée au moins aussi longue),
   - **Renouvellements d'abonnement** (commission récurrente oui/non),
   - **Versement à partir de** (montant minimum), **délai de rétention** (0 = approbation à la main, sinon automatiquement après N jours, par ex. 14 pour le droit de rétractation),
   - **Lien de destination** des liens partenaires (vide = votre premier funnel), inscription publique, activation immédiate, conditions.
2. Partagez le **lien d'inscription** (`https://<domain>/affiliate/<program>/join`) ou créez les partenaires à la main sous *Affiliés → + Affilié*. Chaque partenaire est aussi créé comme contact avec le tag `affiliate`.
3. Les partenaires se connectent à l'**espace partenaire** `https://<domain>/affiliate/<program>` avec leur e-mail (lien de connexion valable 30 minutes, à usage unique, avec son propre cookie, distinct des accès administrateur et membre). Pour cela, l'envoi SMTP doit être configuré sous **Paramètres → E-mail et SMS** ; *Envoyer le lien de connexion*, sur la fiche de l'affilié, l'envoie à la main.

Dans l'espace partenaire : lien et code personnels, clics, leads, ventes, commission en attente, approuvée et versée, liste des commissions et des versements, ses propres coordonnées de paiement (IBAN ou PayPal).

<a id="how-counting-works"></a>
### Comment se fait le décompte

- **Clic :** une requête vers une page de funnel ou de site web, un lien d'achat ou une page équipée du script de suivi avec le `?ref=<code>` d'un partenaire actif. Le même visiteur ou la même connexion compte au plus une fois en 24 heures ; les clics venant de la connexion avec laquelle le partenaire s'est connecté en dernier ne comptent pas. L'identifiant visiteur et l'empreinte de connexion d'un clic sont supprimés au bout de deux jours ; le clic lui-même (page, referrer, pris en compte) reste pour les chiffres.
- **Lead :** le visiteur devient un contact (formulaire, rendez-vous, chat, achat) et a un clic partenaire dans la durée du cookie. Qui a été recommandé une fois le reste.
- **Autoparrainage** (même contact ou même e-mail que le partenaire) : il n'est pas compté et apparaît dans l'activité.
- **Commission :** chaque facture payée d'un client recommandé (marquée payée à la main, réglée par Stripe ou issue d'un lien d'achat) crée une commission (statut *en attente*). Les renouvellements d'abonnement (abonnement Stripe, factures récurrentes) uniquement si le programme le permet. Chaque facture ne compte qu'une fois.
- **Annulation, remboursement, avoir :** un remboursement Stripe (`charge.refunded`, abonnez-vous aussi à cet événement dans le webhook Stripe), une facture annulée ou un **avoir / correction de facture** sur la facture → une commission en attente ou approuvée est annulée, et réduite au prorata en cas de remboursement partiel ou d'avoir partiel (pour les avoirs, en proportion du montant HT crédité ; un avoir déjà émis avant le paiement est pris en compte dès la création de la commission). Si la commission était déjà versée ou figure dans un versement en cours, elle reste en l'état et une **reprise (chargeback)** négative est créée, compensée sur le versement suivant, sans jamais dépasser ce qui a été versé. Un remboursement et un avoir portant sur la même somme ne comptent pas deux fois (la réduction la plus forte s'applique). La résiliation d'un abonnement met seulement fin aux commissions futures.

<a id="approving-and-paying-out"></a>
### Approuver et verser

1. *Commissions* (filtre « En attente ») → cochez → **approuver** (ou automatiquement grâce au délai de rétention).
2. *Versements* → **Créer les versements** : regroupe par partenaire toutes les commissions approuvées dès que le total atteint le seuil de versement.
3. Téléchargez le **CSV** (tous les versements en attente avec IBAN ou PayPal) ou le **fichier SEPA** (`pain.001.001.03`, exécution le lendemain) et envoyez-le dans votre banque en ligne. Le fichier SEPA utilise votre IBAN/BIC de **Paramètres → Factures** ; les partenaires PayPal ne figurent que dans le CSV.
4. Après le virement, cliquez sur **Versé** : les commissions passent alors à *versées*.

Aussi : *Avoir / correction* pour les écritures manuelles (négatives comprises), *Annuler* pour des commissions isolées.

### Workflows

Déclencheurs **« Nouvel affilié »** (`affiliate.created`) et **« Commission créée »** (`affiliate.commission_created`) ; `contactId` est à chaque fois le contact du partenaire (par ex. e-mail de bienvenue, « Vous avez gagné une commission »). Données : `affiliateId`, `programId`, `affiliate.{name, email, code, status, link, portal}` ou `commissionId`, `amount_cents`, `kind`, `customerId`, `invoiceId`.

<a id="ad-reports-meta-ads--google-ads"></a>
## Rapports publicitaires (Meta Ads et Google Ads)

*Attribution → Suivi et comptes publicitaires*. Toutes les clés sont stockées chiffrées et ne sont jamais renvoyées au navigateur. L'application récupère chaque jour les 7 derniers jours (30 la première fois), car les plateformes corrigent les chiffres rétroactivement ; « Récupérer 30 jours » et « Récupérer maintenant » sont disponibles à tout moment.

### Meta Ads

1. [Meta Business Suite](https://business.facebook.com/settings) → *Utilisateurs → Utilisateurs système* → créez un utilisateur système (le rôle Employé suffit) et attribuez-lui le **compte publicitaire** (autorisation *Voir le compte publicitaire*).
2. *Générer un token* pour votre application Meta avec l'autorisation **`ads_read`**, expiration « Jamais ».
3. Saisissez dans l'application : l'**ID du compte publicitaire** (`act_1234567890` ou seulement les chiffres) et le **jeton**. « Tester la connexion » récupère les 7 derniers jours.

La lecture porte sur `GET /v23.0/act_<id>/insights` (niveau campagne, par jour) : dépenses, impressions, clics et leads (action `lead`). La version de l'API peut être changée au besoin avec `api_version` dans `PUT /api/ads/accounts/meta`.

**Conversions API (facultatif) :** saisissez l'ID du pixel ou de l'ensemble de données depuis le Events Manager et cochez la case ; le jeton ci-dessus doit alors aussi avoir accès à l'ensemble de données (ou vous saisissez un jeton CAPI distinct, Events Manager → Paramètres → *Générer un token d'accès*). Sont envoyés `Lead` (premier contact depuis un formulaire, un rendez-vous ou un chat) et `Purchase` (chaque facture payée, avec son montant) en `action_source: system_generated`, avec e-mail, téléphone et nom sous forme d'empreinte, `external_id` et, le cas échéant, `fbc` issu du `fbclid`. Chaque conversion part exactement une fois (`event_id` `lead_<contact>` / `purchase_<invoice>`) ; avec le **code de test**, elles apparaissent sous *Événements de test*. La liste « Conversions envoyées » indique le statut et les erreurs. Confidentialité : voir ci-dessus.

### Google Ads

L'API Google Ads demande quatre éléments : à mettre en place une fois, ensuite elle tourne :

1. **Developer token :** Google Ads (compte administrateur/MCC) → *Outils → Centre API*. Pour vos propres comptes, l'accès « Explorer » ou « Basic » suffit ; un jeton de test ne lit que les comptes de test.
2. **Client OAuth :** [Google Cloud Console](https://console.cloud.google.com) → créez un projet → activez la *Google Ads API* → *API et services → Identifiants → ID client OAuth* (type « Application Web », URI de redirection autorisé `https://developers.google.com/oauthplayground`). Notez l'ID client et le secret client.
3. **Refresh token** (sans formulaire de connexion dédié, à la main) : [OAuth 2.0 Playground](https://developers.google.com/oauthplayground) → icône d'engrenage → *Use your own OAuth credentials* → saisissez l'ID et le secret client → à gauche, saisissez le scope `https://www.googleapis.com/auth/adwords` → *Authorize APIs* avec le compte Google qui a accès au compte publicitaire → *Exchange authorization code for tokens* → copiez le **refresh token**. (Si l'écran de consentement OAuth est en mode « Test », le jeton expire au bout de 7 jours : passez-le « En production ».)
4. **Numéro client (Customer ID)** du compte publicitaire (`123-456-7890`, en haut à droite dans Google Ads) ; si l'accès passe par un compte administrateur, saisissez aussi le numéro de celui-ci comme **ID du compte administrateur**.

La lecture porte sur `googleAds:searchStream` (API `v21`, modifiable avec `api_version`) : coût, impressions, clics et conversions par campagne et par jour.

<a id="cpl-and-roas"></a>
### CPL et ROAS

*Attribution → Publicités : CPL et ROAS* : par campagne, dépenses, clics, CTR, leads selon la plateforme, **leads dans le CRM** (contacts dont `utm_campaign` correspond au nom ou à l'ID de la campagne ; pour les campagnes Meta avec la source facebook/instagram, pour Google avec la source google), **coût par lead** (dépenses ÷ leads du CRM), **chiffre d'affaires** (factures payées de ces leads sur la période) et **ROAS** (chiffre d'affaires ÷ dépenses). Au-dessus, les dépenses par jour. Les leads sont comptés au dernier (par défaut) ou au premier contact, au choix.

## API

| Domaine | Endpoints |
| --- | --- |
| Attribution | `GET /api/attribution/report?from&to&group=source\|source_medium\|campaign\|funnel&model=first\|last`, `GET /api/attribution/report.csv` (mêmes paramètres), `GET /api/attribution/sources`, `GET /api/contacts/:id/attribution`, `GET/PUT /api/attribution/settings` `{enabled, cookie: consent\|always\|never, cookie_days, banner, banner_text}` ; filtre `GET /api/contacts?attr_source&attr_medium&attr_campaign&attr_touch=first\|last` |
| Affiliés | `GET/POST /api/affiliates/programs`, `PATCH/DELETE /api/affiliates/programs/:id`, `GET/POST /api/affiliates` (`?program_id&status`), `PATCH/DELETE /api/affiliates/:id`, `POST /api/affiliates/:id/login-link`, `GET /api/affiliates/overview`, `GET /api/affiliates/commissions?status&affiliate_id`, `POST /api/affiliates/commissions` `{affiliate_id, amount_cents, note}`, `POST /api/affiliates/commissions/approve` `{ids}`, `POST /api/affiliates/commissions/:id/reverse`, `GET/POST /api/affiliates/payouts`, `POST /api/affiliates/payouts/:id/paid`, `DELETE /api/affiliates/payouts/:id`, `GET /api/affiliates/payouts/export.csv?ids=`, `GET /api/affiliates/payouts/sepa.xml?ids=` |
| Publicités | `GET /api/ads/accounts`, `PUT/DELETE /api/ads/accounts/meta\|google`, `POST /api/ads/accounts/:platform/test`, `POST /api/ads/sync` `{platform?, days?}`, `GET /api/ads/report?from&to&model`, `GET /api/ads/capi-log` |
| Public | `GET /a/<locationId>/t.js`, `POST /api/public/attribution/<locationId>/touch` `{url, referrer, token?, consent?}`, `GET /a/consent?v=1\|0&r=`, `<website>/pghl-consent?v=1\|0&r=`, espace partenaire `/affiliate/<program>` (+ `/join`, `/login`, `/auth`) |

Outils MCP : `ghl_attribution_report` (leads, opportunités, chiffre d'affaires par source, campagne ou funnel) et `ghl_list_affiliates` (partenaires avec leurs chiffres, sans coordonnées bancaires).
