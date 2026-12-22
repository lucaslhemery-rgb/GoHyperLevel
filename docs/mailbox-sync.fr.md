[English](mailbox-sync.md) · [Español](mailbox-sync.es.md) · **Français**

<a id="mailbox-sync-gmail-and-outlook--microsoft-365"></a>
# Synchronisation des boîtes mail : Gmail et Outlook / Microsoft 365

HyperLevel peut travailler avec une boîte mail **de façon native via les API officielles** de Google (Gmail API) et de
Microsoft (Graph), sans IMAP ni mots de passe SMTP. (L'ancienne [synchronisation IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail)
reste disponible pour tous les autres fournisseurs.)

- **La boîte de réception, les envois et les brouillons** deviennent des conversations et des messages : le contact est
  identifié par son adresse e-mail, et les fils, les pièces jointes, les libellés et dossiers ainsi que l'état lu, favori
  et archivé suivent.
- **Dans les deux sens :** archivez, étiquetez, marquez comme lu/non lu et mettez en favori dans HyperLevel, et cela se
  passe dans Gmail/Outlook, et inversement. Les brouillons aussi : créez, modifiez, envoyez et supprimez d'un côté comme
  de l'autre.
- **Répondez depuis HyperLevel avec votre propre boîte mail**, dans le même fil (Gmail `threadId` + `In-Reply-To`/`References`,
  Graph `createReply`), avec signature, pièces jointes, brouillon ou **envoi programmé**.
- **Push** quand c'est possible (Gmail → Cloud Pub/Sub, notifications de modification de Graph) ; sinon, une
  interrogation toutes les 3 minutes.
- **Les e-mails des workflows** peuvent, en option, partir par une boîte mail connectée (fournisseur *Boîte mail connectée*).
- **Outils MCP** `ghl_mailbox_list`, `ghl_mail_search`, `ghl_mail_draft`, `ghl_mail_send` pour l'agent HyperLevel, Claude et Codex.

Sommaire : [Configuration](#setup-for-the-agency-once) · [Connexion](#connecting-a-mailbox) · [Fonctionnement de la synchronisation](#how-the-sync-works) ·
[Envoi](#sending-and-drafts) · [Push](#push-notifications) · [Règles et vérification](#google-restricted-scopes-and-what-to-do-about-them) ·
[Consentement Microsoft](#microsoft-permissions-and-admin-consent) · [Sécurité](#security-and-privacy) · [API et MCP](#api-and-mcp) ·
[Dépannage](#troubleshooting) · [Pour les développeurs](#for-developers)

<a id="setup-for-the-agency-once"></a>
## Configuration pour l'agence (une seule fois)

La connexion des boîtes mail réutilise les applications OAuth Google et Microsoft de l'agence (**Agence → Intégrations → Configuration →
Google et Microsoft (OAuth)**, ou `PGHL_GOOGLE_CLIENT_ID/SECRET`, `PGHL_MS_CLIENT_ID/SECRET/TENANT`). Si la synchronisation
des agendas fonctionne déjà, **les URI de redirection sont déjà enregistrées** : le courrier utilise les mêmes. Ce que vous ajoutez :

<a id="redirect-uris-to-register"></a>
### URI de redirection à enregistrer

| Où | URI |
| --- | --- |
| Google Cloud Console → Credentials → votre client OAuth (type *Web application*) → *Authorized redirect URIs* | `https://<PGHL_BASE_URL>/oauth/google/callback` |
| Microsoft Entra → App registration → Authentication → plateforme *Web* → *Redirect URIs* | `https://<PGHL_BASE_URL>/oauth/microsoft/callback` |

Avec un domaine d'agence en service (marque blanche), son adresse apparaît comme seconde URI dans la même carte :
enregistrez les deux. L'adresse sur laquelle vous êtes connecté est celle vers laquelle le flux revient. Le navigateur
n'appelle rien d'autre.

Pour le **push** seulement (facultatif, voir plus bas), il existe des adresses de serveur à serveur ; ce ne sont *pas*
des URI de redirection :

| Rôle | URL |
| --- | --- |
| Endpoint push Gmail Pub/Sub | `https://<PGHL_BASE_URL>/hooks/mailbox/gmail` (la carte de configuration l'affiche avec la clé secrète ajoutée) |
| Notifications de modification de Graph | `https://<PGHL_BASE_URL>/hooks/mailbox/graph` et `…/graph/lifecycle` (créées automatiquement pour chaque boîte mail) |

<a id="google-enable-the-api-and-add-the-scopes"></a>
### Google : activer l'API et ajouter les scopes

1. Dans le projet Google Cloud de votre application OAuth : **APIs & Services → Library → Gmail API → Enable.** (Pour le
   push, aussi *Cloud Pub/Sub API*.)
2. **OAuth consent screen → Data access (scopes) :** ajoutez
   - `…/auth/gmail.modify` (lire, étiqueter, archiver, créer des brouillons, envoyer : tout sauf la suppression définitive),
   - `…/auth/gmail.send`,
   - `…/auth/gmail.readonly` (nécessaire uniquement pour le niveau d'accès en *lecture seule*),
   - plus `openid` et `email` (déjà présents pour l'agenda et le SSO).
3. Choisissez comment publier l'application ; c'est important, voir [plus bas](#google-restricted-scopes-and-what-to-do-about-them).

HyperLevel demande exactement les scopes du **niveau d'accès** choisi quand quelqu'un se connecte :

| Niveau d'accès | Scopes Gmail | Scopes Microsoft Graph (délégués) |
| --- | --- | --- |
| **Complet** : lire, envoyer, gérer | `gmail.modify`, `gmail.send` | `Mail.ReadWrite`, `Mail.Send`, `offline_access` |
| **Lecture seule** : synchronise, ne modifie et n'envoie jamais rien | `gmail.readonly` | `Mail.Read`, `offline_access` |
| **Envoi seul** : aucune synchronisation (pour les e-mails des workflows) | `gmail.send` | `Mail.Send`, `offline_access` |
| Boîte mail partagée (Microsoft) | - | les variantes `.Shared` : `Mail.ReadWrite.Shared`, `Mail.Send.Shared` (ou `Mail.Read.Shared`) |

Google permet de décocher des autorisations une à une sur l'écran de consentement ; s'il en manque une qui est
nécessaire, HyperLevel révoque l'autorisation et demande de se reconnecter en les accordant toutes.

<a id="microsoft-app-registration"></a>
### Microsoft : inscription de l'application

Dans la même inscription d'application Entra que celle utilisée pour l'agenda : **API permissions → Microsoft Graph → Delegated permissions**
→ ajoutez `Mail.ReadWrite`, `Mail.Send` (et, pour les boîtes mail partagées, `Mail.ReadWrite.Shared`, `Mail.Send.Shared` ;
pour un accès en lecture seule, `Mail.Read`). `offline_access`, `openid` et `email` y sont déjà. Voir
[Autorisations Microsoft et consentement de l'administrateur](#microsoft-permissions-and-admin-consent).

<a id="connecting-a-mailbox"></a>
## Connecter une boîte mail

**Paramètres → E-mail et SMS → Connecter une boîte mail (Gmail / Outlook).** Choisissez

- le **fournisseur** (Gmail / Google Workspace, Outlook / Microsoft 365 ; pour Outlook, en option, l'adresse d'une
  **boîte mail partagée** que votre compte peut ouvrir),
- **pour qui :** *Ce sous-compte* (toute l'équipe de ce sous-compte travaille avec ; nécessite la zone des paramètres) ou
  *Pour moi uniquement (personnelle)* (une boîte mail **personnelle** que vous êtes seul à pouvoir utiliser),
- le **niveau d'accès** (complet, lecture seule, envoi seul).

Vous êtes envoyé chez Google/Microsoft, vous donnez votre consentement et vous revenez ; la première importation
s'exécute en arrière-plan (« import en cours »). Vous pouvez avoir plusieurs boîtes mail par sous-compte, y compris
plusieurs boîtes personnelles. Si vous reconnectez le même compte, la boîte mail et tous ses réglages sont conservés
(seuls les jetons sont remplacés).

| | Boîte mail du sous-compte | Boîte mail personnelle |
| --- | --- | --- |
| Le courrier est classé dans | toujours ce sous-compte | les sous-comptes vers lesquels pointent vos **règles** (la première règle qui correspond l'emporte ; sous-compte par défaut facultatif ; tout le reste **n'est pas importé**) |
| Qui peut l'utiliser | toute personne ayant *Conversations* dans le sous-compte (lire, répondre, archiver, étiqueter) ; *Paramètres* pour la gérer | seulement son propriétaire, uniquement dans le navigateur ou l'application : **jamais avec une clé d'API, une clé d'agence ou MCP** |
| Les règles peuvent viser | - | seulement les sous-comptes que le propriétaire peut utiliser (vérifié à l'enregistrement *et* à chaque synchronisation) |

Une boîte mail personnelle **n'importe rien** tant que vous n'ajoutez pas une règle ou un sous-compte par défaut : le
courrier privé n'arrive donc jamais dans le CRM par accident. Le courrier entré par une boîte personnelle est visible du
sous-compte où il a été classé (ce sont des données CRM de ce sous-compte), mais seul le propriétaire peut le modifier
chez le fournisseur.

<a id="settings-per-mailbox"></a>
### Réglages de chaque boîte mail

*Paramètres* sur la carte de la boîte mail : nom, signature, **période de synchronisation** (de 30 jours à un an, 90 par
défaut), le **choix des dossiers / libellés**, le filtre des expéditeurs (tous les expéditeurs, ou seulement les contacts
qui existent déjà), l'exclusion des catégories Promotions et Réseaux sociaux de Gmail, la possibilité pour le nouveau
courrier entrant de démarrer des workflows, **Suivre les ouvertures et les clics** (désactivé par défaut ; voir plus bas),
les règles de routage, l'état du push et *Tout relire*.
Changer les dossiers ou élargir la période déclenche une nouvelle lecture (le courrier déjà connu est reconnu ; rien
n'est dupliqué).

- Gmail : les libellés système *Boîte de réception, Envoyés, Brouillons*, vos propres libellés et *Tous les e-mails*
  (tout sauf Spam et Corbeille). Par défaut : Boîte de réception, Envoyés, Brouillons.
- Outlook : les dossiers standard (Boîte de réception, Éléments envoyés, Brouillons, Archive) et vos dossiers situés
  directement sous la Boîte de réception. Par défaut : Boîte de réception, Éléments envoyés, Brouillons, Archive. Les
  catégories sont les libellés.

Le courrier indésirable / Junk et la Corbeille / Éléments supprimés ne sont jamais importés.

<a id="how-the-sync-works"></a>
## Fonctionnement de la synchronisation

| | Gmail | Outlook / Microsoft 365 |
| --- | --- | --- |
| Première importation | `users.messages.list` pour chaque libellé choisi dans la période ; le `historyId` est relevé **avant** de lister, pour ne rien manquer de ce qui arrive entre-temps | une requête `messages/delta` par dossier choisi, filtrée par `receivedDateTime` |
| Ensuite | `users.history.list` à partir du `historyId` enregistré (messages ajoutés/supprimés, libellés ajoutés/retirés) | le `deltaLink` enregistré de chaque dossier |
| Curseur trop ancien | HTTP 404 → la période est relue | HTTP 410 → ce dossier est relu |
| Ids | id du message | ids immuables (`Prefer: IdType="ImmutableId"`) : un message garde son id quand on le déplace |
| Corps | `format=full`, selon le jeu de caractères, texte brut de préférence | `Prefer: outlook.body-content-type="text"` |

- Une longue première importation est répartie sur plusieurs exécutions (environ 150 messages chacune) et reprend là où
  elle s'est arrêtée.
- **Correspondance :** une conversation par contact (comme partout dans HyperLevel) ; chaque message distant est un
  message dans celle-ci. Une ligne `mailbox_messages` conserve l'id du fil, le dossier, les libellés, les indicateurs
  lu/favori, les pièces jointes et le `Message-ID` RFC.
- **Le même e-mail deux fois** (une copie dans une seconde boîte, un e-mail envoyé depuis HyperLevel, un e-mail de
  workflow qui revient depuis les *Envoyés*) est reconnu par `Message-ID` / id du fournisseur et relié, sans doublon.
- **Indicateurs, dans les deux sens.** Ce que vous changez dans HyperLevel (lu, favori, archivé et libellés) est appliqué
  aussitôt à notre copie et mis en file pour le fournisseur (une file d'envoi avec nouvelles tentatives et attente
  progressive ; une modification en attente n'est jamais écrasée par un état plus ancien du fournisseur). Les
  modifications faites chez le fournisseur arrivent à la synchronisation ou au push suivant. Ouvrir une conversation
  marque aussi son courrier comme lu chez le fournisseur.
  Archiver = Gmail : retirer `INBOX` ; Outlook : déplacer vers le dossier *Archive*. Mettre en favori = Gmail `STARRED` ; Outlook :
  indicateur.
- **Supprimé ou mis à la corbeille chez le fournisseur :** le message **reste dans la conversation** (l'historique est
  précieux) et il est seulement marqué ; les **brouillons non envoyés** disparaissent aussi ici.
- **Workflows :** le nouveau courrier entrant postérieur à la première importation émet `message.inbound` (comme le
  courrier par webhook). L'importation elle-même ne le fait jamais, pas plus que le courrier de plus de 48 heures.
- **Service d'assistance :** avec *E-mail → Ticket → inclure les e-mails importés*, les e-mails deviennent aussi des
  tickets (à partir de l'activation, sans déferlement).
- Limites maintenues volontairement : 100 000 caractères de texte par e-mail, 8 Mo de pièces jointes par e-mail que nous
  envoyons, 50 destinataires.

Pannes : les problèmes de réseau et de fournisseur entraînent une attente progressive (3 minutes, doublée à chaque fois,
jusqu'à une heure ; `Retry-After` est respecté). Une autorisation révoquée ou expirée arrête la boîte mail et affiche
**à reconnecter** ; la tâche d'arrière-plan n'y touche plus jusqu'à la reconnexion.

<a id="sending-and-drafts"></a>
## Envoi et brouillons

Depuis une conversation : **Répondre par la boîte mail** (choix de la boîte, À/Cc/Cci, objet, texte, pièces jointes,
signature, *Envoyer plus tard*, *Enregistrer en brouillon*). La réponse

- reste dans le fil : Gmail reçoit `threadId`, `In-Reply-To` et `References` de l'e-mail auquel vous répondez (et un objet
  en `Re:`) ; Outlook utilise `createReply` sur le message (Outlook conserve ainsi sa conversation) ;
- est consignée dans la conversation du contact comme envoyée sous le nom de la boîte mail, et la copie qui apparaît
  ensuite dans les *Envoyés* est reconnue ;
- porte la **signature** de la boîte mail (désactivable e-mail par e-mail).

Également disponibles : un nouvel e-mail depuis n'importe quelle boîte (`POST /api/mail/send`), l'**envoi programmé**
(jusqu'à 90 jours à l'avance ; une tâche d'arrière-plan l'envoie ; quand Gmail/Outlook le refuse (occupé, limite de
débit), l'envoi est retenté jusqu'à trois fois puis l'échec est affiché ; mais quand l'envoi n'a reçu aucune réponse
(délai dépassé, connexion perdue pendant l'attente), il n'est pas répété, car l'e-mail est peut-être déjà parti : il est
marqué en échec avec une note invitant à regarder dans les *Envoyés* ; il en va de même pour un e-mail que le serveur
était en train d'envoyer lorsqu'il a planté ou redémarré : après 30 minutes en *cours d'envoi*, il est marqué en échec
avec cette note et n'est jamais renvoyé automatiquement), et
des **brouillons qui vivent dans la boîte mail** : créer, modifier, envoyer et supprimer fonctionnent dans HyperLevel et
apparaissent dans Gmail/Outlook, et les brouillons rédigés là-bas apparaissent ici (une modification dans Gmail donne au
brouillon un nouvel id de message ; la correspondance suit).

**Suivi des ouvertures et des clics (sur activation).** Avec *Suivre les ouvertures et les clics* activé pour la boîte
mail, les e-mails envoyés depuis HyperLevel par celle-ci (nouveaux e-mails, réponses, envois programmés) portent le même
pixel et les mêmes liens suivis que les e-mails de campagne ; l'éditeur de réponse a un interrupteur pour envoyer un
e-mail isolé sans suivi. Désactivé par défaut, car suivre des e-mails individuels peut exiger le consentement du
destinataire. Seules les personnes comptent : Apple Mail, les proxys d'images et les scanners de liens sont reconnus et
affichés sous la forme « +N automatiques ». Ne sont pas suivis : les brouillons, la partie texte, le courrier envoyé hors
d'HyperLevel. Détails et confidentialité : [docs/email-tracking.md](email-tracking.md).

Pièces jointes : jusqu'à 10 fichiers, 8 Mo au total par e-mail. Les fichiers Outlook de plus de 3 Mo passent par une
session d'envoi. Les pièces jointes reçues sont transmises en flux depuis le fournisseur à la demande et toujours servies
comme un simple téléchargement (`octet-stream`, `Content-Disposition: attachment`, en bac à sable).

<a id="e-mails-of-the-sub-account-through-a-mailbox"></a>
### E-mails du sous-compte via une boîte mail

*Paramètres → E-mail et SMS → Fournisseur → Boîte mail connectée* ; choisissez l'une des boîtes mail du sous-compte. Les
workflows, les campagnes et les messages simples de la boîte de réception partent alors par elle (ils apparaissent donc
dans son dossier *Envoyés*). Le pied de désabonnement et le suivi restent tels quels. Gmail et Microsoft ont leurs propres
limites d'envoi (Gmail environ 500 destinataires par jour pour les comptes gratuits, 2 000 pour Workspace ; Exchange
Online 10 000 destinataires par jour, 30 par minute) : une boîte mail n'est pas un outil d'envoi en masse ; utilisez un
fournisseur d'API e-mail pour les campagnes adressées à beaucoup de monde.

<a id="push-notifications"></a>
## Notifications push

Sans push, la boîte mail est interrogée toutes les 3 minutes (toutes les 15 minutes par sécurité quand le push est
activé). Avec le push, le courrier apparaît en quelques secondes.

### Gmail → Cloud Pub/Sub

1. Dans le projet Google Cloud : créez un **sujet Pub/Sub**, par ex. `projects/my-project/topics/gmail-push`, et donnez au
   compte Google **`gmail-api-push@system.gserviceaccount.com`** le rôle *Pub/Sub Publisher* sur ce sujet.
2. Créez un **abonnement push** sur ce sujet avec l'endpoint indiqué dans *Agence → Intégrations → Configuration →
   Synchronisation des boîtes mail : push (Gmail et Outlook)* (`https://…/hooks/mailbox/gmail?key=…`).
3. Recommandé : activez l'**authentification** sur l'abonnement avec un compte de service (donnez à l'agent de service
   Pub/Sub le rôle *Service Account Token Creator* sur ce compte) et une audience (par défaut : l'URL de l'endpoint sans la
   clé). Saisissez le **compte de service** (et une audience personnalisée, si vous en avez défini une) dans la carte.
   HyperLevel vérifie alors à chaque appel le jeton OpenID signé par Google : signature (clés publiées par Google),
   émetteur, expiration, **audience**, e-mail vérifié = le **compte de service** fixé. Sans compte de service, seul le
   secret partagé de l'URL est vérifié (comparaison en temps constant ; changez-le avec *Renouveler la clé*).
4. Saisissez le **sujet** dans la carte et enregistrez. Chaque boîte Gmail lance alors un `users.watch` (aussi via
   *Paramètres → Configurer le push (à nouveau)*) ; HyperLevel le renouvelle avant la fin des sept jours.

Un push n'est qu'un signal (« quelque chose a changé », l'id d'historique) ; la synchronisation elle-même lit via l'API.
Les adresses inconnues, les envois en double et les corps illisibles sont acquittés et ignorés.

<a id="microsoft-graph-change-notifications"></a>
### Notifications de modification Microsoft Graph

Nécessite une **adresse https publique** (`PGHL_BASE_URL`). HyperLevel crée un abonnement par boîte mail sur `me/messages`
(ou `users/<shared>/messages`) avec un **`clientState`** aléatoire (chiffré), répond à la **poignée de main de
validation** de Microsoft (le `validationToken` est renvoyé en texte brut) et n'accepte les notifications qu'avec le
`clientState` correspondant (sinon `401`).
Les abonnements durent moins de 3 jours ; ils sont renouvelés en arrière-plan, et l'endpoint de **cycle de vie** gère
`reauthorizationRequired` (renouveler), `subscriptionRemoved` (se réabonner) et `missed` (lire maintenant). Si
l'abonnement ne peut pas être créé (pas d'adresse publique, pare-feu), la boîte mail est interrogée périodiquement et la
carte en indique la raison.

<a id="google-restricted-scopes-and-what-to-do-about-them"></a>
## Scopes restreints de Google : que faire

Google classe les scopes Gmail : **`gmail.modify` et `gmail.readonly` sont « restreints »**, `gmail.send` est
« sensible ».
Pour une **application publique en production** qui stocke sur un serveur des données issues de scopes restreints (ce que
fait HyperLevel), Google exige la **vérification de l'application OAuth ainsi qu'une évaluation de sécurité annuelle
(CASA, par un évaluateur agréé)** : un effort et un coût réels, et les règles évoluent, alors vérifiez les exigences
actuelles de Google avant de planifier quoi que ce soit.

Ce que cela signifie pour vous :

| Option | Quand elle convient | Vérification ? | Le revers |
| --- | --- | --- | --- |
| **Votre propre application d'agence en « Testing » avec des utilisateurs test** | vous et votre équipe/vos clients (jusqu'à 100 utilisateurs test que vous listez) | aucune | **Les refresh tokens expirent au bout de 7 jours** en mode test : reconnexion chaque semaine (la carte affiche *à reconnecter*) |
| **Application interne (Google Workspace)** | tout le monde est dans une même organisation Workspace ; réglez le type d'utilisateur de l'écran de consentement sur *Internal* | aucune | seulement les comptes de cette organisation ; les jetons n'expirent pas |
| **Production, vérifiée** | beaucoup de clients externes connectent leur Gmail | vérification **et** CASA | coût, délai, réévaluation annuelle |
| **Envoi seul** (`gmail.send`, niveau d'accès *Envoi seul*) | vous avez seulement besoin d'envoyer par Gmail (e-mails des workflows) | vérification de scope sensible, pas de CASA | pas de synchronisation, pas de lecture |
| **IMAP avec un mot de passe d'application** (l'ancienne [synchronisation IMAP](self-hosting.md#connect-an-e-mail-mailbox-gmail)) | petites installations, sans vouloir d'application OAuth | aucune | pas de push, pas de libellés ni d'indicateurs dans les deux sens, pas de réponses dans le fil |

Pour une agence qui s'auto-héberge, la réponse habituelle est *Testing* (reconnexion chaque semaine) ou *Internal*. Une
application de production non vérifiée est limitée à 100 utilisateurs et affiche un écran d'avertissement. L'écran de
consentement exige un nom d'application, un e-mail d'assistance et un domaine autorisé ; rien de tout cela n'est une
limite d'HyperLevel : c'est la politique de Google pour les données Gmail.

<a id="microsoft-permissions-and-admin-consent"></a>
## Autorisations Microsoft et consentement de l'administrateur

Les **autorisations de messagerie déléguées de Microsoft Graph ne demandent aucune vérification particulière** de la part
de Microsoft : `Mail.ReadWrite`, `Mail.Send`, `Mail.Read` et les variantes `.Shared` peuvent être demandées par toute
application inscrite. Deux choses peuvent tout de même faire obstacle :

- **Les réglages de consentement du tenant.** Beaucoup d'organisations ne laissent les utilisateurs consentir qu'à une
  courte liste d'autorisations à faible risque (ou seulement à des applications d'*éditeurs vérifiés*). Un
  **administrateur du tenant doit alors accorder le consentement** une fois : Entra admin center → Enterprise applications
  → votre application → Permissions → *Grant admin consent*, ou envoyez à l'administrateur
  `https://login.microsoftonline.com/<tenant>/adminconsent?client_id=<application id>`. Le flux de connexion fonctionne
  ensuite pour tous les utilisateurs de ce tenant.
- **Les boîtes mail partagées** exigent les scopes `.Shared` *et* que la personne connectée ait le **Full Access**
  (lire/gérer) ou le droit **Send As / Send on Behalf** (envoyer) sur la boîte dans l'Exchange admin center. HyperLevel
  vérifie l'accès à la connexion.

Réglage du tenant : `common` accepte les comptes professionnels et personnels, `organizations` seulement les comptes
professionnels, ou saisissez un id de tenant.
Le secret client de l'application expire (au plus tard au bout de 24 mois) : créez-en un nouveau avant.

<a id="security-and-privacy"></a>
## Sécurité et confidentialité

- Les jetons (d'accès et d'actualisation) sont chiffrés avec AES-256-GCM comme tout identifiant stocké et ne quittent
  jamais le serveur ; rien dans les réponses de l'API ne les contient (le test de fuite de secrets couvre les nouvelles
  routes).
- Le flux OAuth utilise PKCE (S256) et un `state` signé qui expire au bout de 10 minutes, est lié à la session du
  navigateur et ne peut servir qu'une fois. La connexion exige d'être connecté dans le navigateur ; les clés et MCP ne
  peuvent ni connecter ni déconnecter des boîtes mail.
- Isolation des sous-comptes : chaque route filtre par sous-compte ; la boîte mail d'un sous-compte est invisible pour les
  autres (aussi dans le test d'isolation des tenants). Zones : gérer = *Paramètres*, travailler dans la boîte de réception
  = *Conversations*.
- Les boîtes mail personnelles ne sont utilisables que par leur propriétaire, dans une session ou dans l'application.
- Les vérifications du jeton Pub/Sub et du `clientState` de Graph sont décrites plus haut ; les webhooks ne révèlent rien
  et acquittent les corps inexploitables.
- Chaque écriture figure dans le journal d'audit (`mailbox.connect`, `mailbox.disconnect`, `mailboxes.update`,
  `mail.send.create`, `mail.conversations.reply.create`, `mail.drafts.*`, `mail.send.scheduled`, `mailbox.tracking`, …).
- **Déconnecter** révoque l'autorisation chez Google (Microsoft ne permet pas de révoquer un seul jeton : retirez aussi
  l'application dans *myaccount.microsoft.com → Privacy → Apps*), arrête le push et supprime les jetons et la
  correspondance de synchronisation. Le courrier déjà présent dans les conversations **reste** (supprimez le contact, ou
  utilisez l'effacement RGPD, pour le retirer).
- RGPD : effacer un contact supprime aussi les lignes de correspondance de son courrier ; le courrier de la boîte mail
  elle-même appartient à son propriétaire.
- Sécurité des agents : l'agent HyperLevel traite le courrier comme un contenu non fiable ; `ghl_mail_send` est un outil
  *sensible* (il demande confirmation avant d'envoyer, sauf si un administrateur l'a désactivé), `ghl_mail_draft` crée
  seulement un brouillon.

<a id="api-and-mcp"></a>
## API et MCP

Routes (limitées au sous-compte, `x-location-id` ; la *zone* détermine qui peut les appeler) :

| Zone | Route |
| --- | --- |
| Paramètres | `GET /api/mailboxes` (boîtes mail, fournisseurs, disponibilité du push), `POST /api/mailboxes/connect` `{provider, scope: location\|user, access: full\|readonly\|send, name?, shared_address?, mailbox_id?}` → `{url}`, `PATCH /api/mailboxes/:id` `{name, enabled, window_days, folders[], rules[], default_location_id, contact_policy: all\|known, skip_promotions, trigger_workflows, signature}`, `DELETE /api/mailboxes/:id`, `POST /api/mailboxes/:id/sync` `{full?}`, `GET /api/mailboxes/:id/folders`, `POST /api/mailboxes/:id/push` `{enable}` |
| Agence | `GET/PUT /api/agency/mailbox-push` `{gmail_topic, audience, service_account, rotate_secret}` |
| Conversations | `GET /api/mail/mailboxes`, `GET/POST /api/mail/mailboxes/:id/labels`, `GET /api/mail/conversations/:id`, `POST /api/mail/conversations/:id/archive` `{archive, mailbox_id?}`, `POST …/labels` `{add[], remove[]}`, `POST …/reply`, `POST /api/mail/send`, `GET/POST /api/mail/drafts`, `PUT/DELETE /api/mail/drafts/:id`, `POST /api/mail/drafts/:id/send`, `GET /api/mail/scheduled`, `DELETE /api/mail/scheduled/:id`, `GET /api/mail/search?q&mailbox_id&folder&unread&label&limit&remote=1`, `GET /api/mail/attachments/:messageId/:index?mailbox=` |
| Public | `GET /oauth/<google\|microsoft>/callback` (partagé avec l'agenda et Business Profile), `POST /hooks/mailbox/gmail`, `POST /hooks/mailbox/graph` et `/hooks/mailbox/graph/lifecycle` |
| Hooks de la boîte de réception | `GET /api/conversations?mailbox=<id\|any>&folder=inbox\|archive\|sent\|drafts\|all&label=<id>` filtre par boîte mail ; les lignes contiennent `mail: {folder, labels, label_names, mailboxes}` ; `GET /api/conversations/:id/messages` ajoute `mail` (dossier, libellés, indicateurs, pièces jointes avec URL de téléchargement) à chaque message |
| Application mobile | `GET /api/mobile/mailboxes`, `POST /api/mobile/conversations/:id/mail-reply` `{body, subject?, mailbox_id?, send_at?, signature?}` |

Corps de l'envoi : `{mailbox_id, to, cc, bcc, subject, body, html?, attachments: [{filename, content_base64, content_type}], reply_to_message_id?, contact_id?, signature?, send_at?}`.

Outils MCP (chaque outil est un relais vers ces routes, les droits et le journal d'audit s'appliquent donc) :

- `ghl_mailbox_list` : les boîtes mail du sous-compte (jamais les personnelles), état, capacités.
- `ghl_mail_search` : recherche dans le courrier synchronisé (`q`, `mailbox_id`, `folder`, `unread`, `label`, `limit`) ; `remote=true` cherche dans Gmail/Outlook.
- `ghl_mail_draft` : crée (ou, avec `draft_id`, modifie) un brouillon dans la boîte mail ; rien n'est envoyé.
- `ghl_mail_send` : envoie, répond dans un fil (`reply_to_message_id`), envoie un brouillon (`draft_id`) ou programme (`send_at`).

<a id="troubleshooting"></a>
## Dépannage

| Symptôme | Cause / solution |
| --- | --- |
| « L'agence n'a pas encore enregistré d'application Google » | saisissez l'application OAuth dans *Agence → Intégrations* |
| Google : *Access blocked* / « app not verified » | le compte n'est pas **utilisateur test** de l'application (Testing), ou l'application est *Internal* et le compte n'est pas dans l'organisation |
| Google : reconnexion nécessaire chaque semaine | l'application est en *Testing* : les refresh tokens expirent au bout de 7 jours ; utilisez *Internal*, ou publiez et faites vérifier |
| Google : `Gmail API has not been used in project … or it is disabled` | activez la **Gmail API** dans le projet Cloud |
| Microsoft : « Need admin approval » | un administrateur du tenant doit donner son consentement, voir plus haut |
| Boîte mail partagée Outlook : « Aucun accès à la boîte mail partagée » | le compte a besoin du Full Access / Send As sur cette boîte |
| La boîte mail affiche **à reconnecter** | l'autorisation a été révoquée ou a expiré (changement de mot de passe, administrateur, limite de 7 jours en mode test) : *Reconnecter* sur la carte |
| Le courrier n'arrive pas en quelques secondes | aucun push configuré → interrogation toutes les 3 minutes ; voir la carte du push |
| Rien n'est importé d'une boîte mail personnelle | ajoutez une règle de routage ou un sous-compte par défaut |
| « Rien à archiver » | l'e-mail est dans une boîte que vous n'avez pas le droit de modifier (boîte personnelle de quelqu'un d'autre, accès en lecture seule) |
| Courrier manquant | hors de la période de synchronisation, dans un dossier/libellé non sélectionné, dans Spam/Corbeille, ou dans Promotions/Réseaux sociaux de Gmail (désactivez l'exclusion dans les paramètres) |

<a id="for-developers"></a>
## Pour les développeurs

- Fichiers : `server/modules/mailboxes.ts` (tables, connexion OAuth, réglages, tâche de synchronisation, hooks de la boîte
  de réception, entrée du catalogue), `mailbox-mail.ts` (`/api/mail/*`, transport des workflows, outils MCP, mobile),
  `mailbox-push.ts` (endpoints push, inscription, renouvellement) ; `server/services/mailbox-sync.ts` (moteur, file
  d'envoi), `mailbox-gmail.ts` et `mailbox-graph.ts` (clients derrière une seule `MailApi`), `mailbox-send.ts`,
  `mailbox-actions.ts`, `mailbox-access.ts`, `mailbox-push.ts` (vérification des jetons), `mailbox-kit.ts` (types, scopes,
  MIME) ; l'interface dans `web/src/pages/Mailboxes.tsx`.
- OAuth : finalité `mail` de `oauth_connections` ; `modules/oauth-connect.ts` transmet le callback partagé à
  `app.services.oauthPurposes.mail`. Les jetons viennent de `app.services.oauth.token(connectionId)`.
- Hooks de la boîte de réception ajoutés à `modules/conversations.ts` : `app.services.conversationFilters`,
  `conversationRows`, `messageRows`. Le fournisseur `mailbox` se branche sur `deliverEmail` via
  `app.services.emailTransports`.
- Les tests utilisent de faux endpoints Gmail/Graph/OAuth (`tests/mailbox-fakes.ts`) via `app.services.oauthFetch` :
  `mailbox-gmail`, `mailbox-graph`, `mailbox-push`, `mailbox-graph-push`, `mailbox-access`, `mailbox-unit`. Rien ne
  communique avec les vrais services.
