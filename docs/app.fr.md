[English](app.md) · [Deutsch](app.de.md) · [Español](app.es.md) · **Français**

<a id="installing-the-app--push-notifications"></a>
# Installer l'application et notifications push

Deux façons de l'avoir sur votre téléphone : l'application web installable (ci-dessous) ou l'[application Android native](#android-app).

L'interface est une application web installable (PWA) : elle a sa propre icône sur l'écran d'accueil ou dans le menu Démarrer, sa propre fenêtre sans barre de navigateur, elle démarre aussi hors ligne (avec les dernières données chargées) et elle annonce les nouveautés à votre appareil par push.

<a id="installing"></a>
## Installation

- **Chrome / Edge (Windows, Mac, Linux, Android) :** « Installer l'application » apparaît en bas, ou utilisez l'icône d'installation à droite de la barre d'adresse. Un bouton se trouve aussi dans **Paramètres → Mon compte** tant que le navigateur le propose.
- **iPhone / iPad :** dans Safari, touchez *Partager* → **« Sur l'écran d'accueil »**. Sur iOS, le push fonctionne à partir de la version 16.4 et uniquement dans l'application installée de cette façon.

Le nom, la couleur et l'icône viennent de l'image de marque (Agence → marque blanche ; sur un domaine de connexion client, la marque du client). L'icône (carré bleu avec deux flèches) est fournie en `icon.svg` et en PNG de 192/512 px, avec en plus une variante « maskable ».

<a id="turning-on-notifications"></a>
## Activer les notifications

**Paramètres → Mon compte → Notifications :** cochez « Notifications sur cet appareil », acceptez la demande du navigateur, puis « Envoyer une notification de test ». Ce réglage vaut appareil par appareil ; tous les appareils avec notifications sont listés en dessous et peuvent être retirés un à un.

Ce qui vous avertit (désactivable, valable pour tous vos appareils) :

| Type | Quand | À qui |
| --- | --- | --- |
| Nouveaux messages | e-mail entrant, SMS, chat en direct (au plus une fois toutes les 30 secondes par conversation) | la personne à qui le contact est attribué, sinon toutes celles qui ont accès aux conversations du sous-compte |
| Site web en panne / de nouveau en ligne | surveillance du site web dans le profil du projet | toutes les personnes qui ont accès au sous-compte |
| Tâches | attribuées à vous (par quelqu'un d'autre, par un workflow, l'API ou MCP) ; chaque matin à partir de 8 h : ce qui arrive à échéance aujourd'hui | la personne responsable |
| Paiements et achats | facture payée via Stripe, produit acheté | toutes les personnes qui ont accès aux factures |

Un clic sur la notification ouvre la page correspondante (et bascule sur le bon sous-compte).

<a id="technical-details--operations"></a>
## Détails techniques et exploitation

- Le push exige **HTTPS** (ou `localhost`). Aucun service tiers n'intervient : l'application parle Web Push (VAPID + messages chiffrés selon la RFC 8291) directement avec les services push des navigateurs (Google, Mozilla, Apple, Microsoft).
- Les clés VAPID sont créées au premier démarrage et stockées dans la base de données (la partie privée est chiffrée). Une sauvegarde les contient : après une migration, les abonnements existants continuent de fonctionner.
- En option, définissez `PGHL_PUSH_CONTACT=mailto:du@example.com` : les services push reçoivent cette adresse de contact (par défaut : l'adresse e-mail du premier administrateur).
- Le service worker (`/sw.js`, portée `/app`) ne met en cache que l'application elle-même et, pour le démarrage hors ligne, les dernières réponses de l'API de votre propre compte ; à la déconnexion, ce cache est supprimé. Les pages publiques (réservation, formulaires, factures, funnels) ne sont pas touchées. Il ne conserve que les fichiers qui sont réellement ce que leur nom annonce (jamais une page HTML sous un nom de script, jamais une réponse d'erreur), et ne sert la page de démarrage hors ligne que si tous les fichiers dont elle a besoin sont dans le cache. Si l'interface ne démarre pas, `/boot-guard.js` remplace au bout de 10 secondes la page blanche par « L'application n'a pas pu démarrer » (Recharger, Effacer les données hors ligne) ; voir [Application Android](android-app.md#if-the-page-stays-blank-troubleshooting).
- Les autres modules envoient leurs propres notifications via `app.services.pushNotify({ locationId | userIds, kind, title, body, url, tag })`.

<a id="android-app"></a>
## Application Android

En plus de l'application web, il existe une application Android native (paquet `org.gohigh.android`, votre propre identifiant de paquet si vous la compilez vous-même ; nom et couleurs issus de l'image de marque, par ex. « HyperLevel »). Elle affiche la boîte de réception, les tâches, les rendez-vous, les opportunités, les appels, les chiffres et les projets de **tous** les sous-comptes auxquels vous avez accès, apporte des widgets d'écran d'accueil et annonce les nouveautés sous forme de notifications. Tout le reste, elle l'ouvre comme une vue web de cette interface.

<a id="installing"></a>
### Installation

- Sur votre téléphone, ouvrez **`https://<your-domain>/android`** (ou scannez avec l'appareil photo le code QR de cette page) → **Télécharger l'application** → ouvrez `hyperlevel.apk` → pour le navigateur, « Autoriser les applications de cette source » → **Installer**. Si Google Play Protect vous avertit : « Plus de détails » → « Installer quand même » (l'application ne vient pas du Play Store).
- Connectez-vous à l'application avec vos identifiants habituels (y compris avec un code à deux facteurs). L'application signale elle-même les mises à jour.
- Dans **Paramètres → Mon compte**, la carte **« Application pour téléphone »** en haut renvoie vers `/android`.

<a id="pairing--devices"></a>
### Association et appareils

Une fois que vous êtes connecté à l'application, elle échange une seule fois sa session contre une **clé d'appareil** (`ghm_…`). Celle-ci reste uniquement sur le téléphone ; le serveur la stocke sous forme de hachage SHA-256 et ne la montre plus jamais. La clé n'est valable que pour l'interface de l'application (`/api/mobile/*`) et agit en tant qu'utilisateur connecté : les administrateurs de l'agence voient tous les sous-comptes, les connexions client uniquement les leurs et uniquement les zones partagées avec elles ; le forfait SaaS (zones masquées, compte en pause = lecture seule) s'applique exactement comme dans le navigateur.

**Paramètres → Mon compte → Appareils (application)** liste tous les téléphones associés (nom, version de l'application, dernière utilisation, IP) avec **Se déconnecter**. Les appareils sont aussi déconnectés lors de *Changer le mot de passe*, de *Déconnecter tous les autres*, et lorsqu'un administrateur réinitialise le mot de passe de la connexion (*Équipe*) ou la déconnecte partout (`POST /api/users/:id/sessions/revoke`). Un appareil déconnecté reçoit `401` et demande une nouvelle connexion. Chaque modification faite depuis l'application apparaît dans le journal des modifications avec le canal **« App »** ; chaque appareil est limité à 300 requêtes par minute.

<a id="widgets--notifications"></a>
### Widgets et notifications

- Les **widgets** lisent `GET /api/mobile/summary` (nouveaux leads aujourd'hui/7 jours, opportunités ouvertes et valeur, gagnées ce mois-ci, chiffre d'affaires du jour/du mois avec une courbe sur 30 jours, factures ouvertes, conversations non lues, tâches du jour/en retard, rendez-vous du jour, appels manqués du jour, étoiles, sites web en ligne/en panne, leads des 14 derniers jours), ainsi que la boîte de réception, les tâches, les rendez-vous, les opportunités, les appels, les avis, les paiements et les publications sociales, chacun pour tous les sous-comptes ou un seul. « Aujourd'hui » désigne le jour dans le fuseau horaire du sous-compte concerné.
- Les **notifications** sont récupérées par l'application elle-même via `GET /api/mobile/feed?since=<cursor>` (aucun service push nécessaire) : nouveaux messages entrants (au plus une fois toutes les 30 secondes par conversation), appels manqués, nouveaux leads/contacts, factures payées, site web en panne/de nouveau en ligne, tâches à échéance (à l'heure d'échéance, ou à 8 h le jour de l'échéance, uniquement pour la personne responsable) et nouveaux avis. La première récupération ne renvoie que le curseur : aucune ancienne notification. Ces données ne sont stockées que si au moins un téléphone est associé, et pendant 14 jours.
- Un appui sur une notification ouvre la page correspondante dans l'application, par ex. `/app/conversations?c=<id>&loc=<sub-account>`. **`?loc=`** bascule d'abord sur le sous-compte (si vous avez le droit de le voir) ; `?c=` ouvre directement une conversation.

<a id="publishing-a-new-app-version-agency"></a>
### Publier une nouvelle version de l'application (agence)

**Paramètres → Mon compte → Appareils (application) → Envoyer une nouvelle version de l'application (agence) :** choisissez l'APK de version signé, saisissez le code de version (`versionCode`, au moins aussi élevé que l'actuel ; le même code remplace la compilation), le nom de version et « Quoi de neuf ? ». Par script, cela fonctionne avec une connexion administrateur ou une clé d'agence (écriture) :

```bash
curl -X PUT https://crm.example.com/api/mobile/app \
  -H "Authorization: Bearer $AGENTUR_KEY" -H 'content-type: application/vnd.android.package-archive' \
  -H 'x-version-code: 4' -H 'x-version-name: 1.1.0' -H "x-changelog: $(printf 'Neue Widgets' | jq -sRr @uri)" \
  --data-binary @app-release.apk
```

Le fichier (jusqu'à 200 Mo) est stocké dans `<PGHL_DATA_DIR>/mobile-app/` (les trois dernières versions), et le serveur calcule la somme de contrôle SHA-256. Il est aussitôt disponible sur `/android`, `/downloads/hyperlevel.apk` (alias `/downloads/gohigh.apk`) et `GET /api/mobile/app` (la recherche de mises à jour de l'application, avec `min_supported_code` : les applications plus anciennes exigent alors une mise à jour ; en option l'en-tête `x-min-supported-code`).

### App Links

`/.well-known/assetlinks.json` confirme à Android que les liens vers ce domaine peuvent s'ouvrir dans l'application. Par défaut, il s'agit du certificat de version de l'application (`51:33:42:92:…:05:DF`) : rien à faire dans ce cas. Pour une autre clé de signature : saisissez l'empreinte SHA-256 dans *Envoyer une nouvelle version de l'application* (plusieurs, séparées par des virgules), via `PUT /api/agency/mobile-app` `{cert_sha256, package_name, min_supported_code}`, ou via la variable d'environnement `PGHL_ANDROID_CERT_SHA256` (elle s'applique tant que rien n'est saisi dans l'agence). Le fichier doit être accessible sur chaque domaine dont l'application doit ouvrir les liens (adresse principale et domaine d'application de l'agence).
