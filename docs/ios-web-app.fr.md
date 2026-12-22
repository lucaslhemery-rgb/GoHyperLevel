[English](ios-web-app.md) · [Español](ios-web-app.es.md) · **Français**

<a id="iphone-ipad-and-foldables-the-installable-web-app"></a>
# iPhone, iPad et pliables : l'application web installable

Il n'existe pas d'application iOS native, et c'est voulu : HyperLevel fonctionne sur iPhone et iPad comme une **application web depuis l'écran d'accueil** : sa propre fenêtre sans barres de navigateur, une icône avec le nom et le logo de votre agence, les notifications push, un nombre sur l'icône et des mises en page pensées pour le téléphone, l'iPad (portrait, paysage, Split View, Stage Manager) et les appareils pliables comme l'iPhone Duo. Pas d'App Store, pas de validation, pas d'étape de compilation : une mise à jour est un déploiement.

| Élément | Ce que c'est | Où |
| --- | --- | --- |
| **Installation** | Métadonnées d'écran d'accueil, icônes tactiles dans toutes les tailles, images de lancement pour chaque écran actuel d'iPhone, d'iPad et de pliable en clair et en sombre, un manifeste avec `display: standalone` ; le tout à la couleur, au nom et au logo de votre agence | `web/index.html` (les lignes du head sont écrites à la compilation), `/manifest.webmanifest`, `/pwa/icon/*`, `/pwa/splash/*` |
| **Guide d'installation** | Un panneau accueillant « Ajouter à l'écran d'accueil » avec l'icône Partager dessinée, affiché quelques secondes après la connexion sur iOS (jamais dans l'application installée) et mémorisé par personne | `web/src/ios/InstallSheet.tsx`, aussi *Paramètres → Mon compte → iPhone & iPad* |
| **Push** | Web Push depuis l'application installée (iOS/iPadOS 16.4+), un bouton explicite **Activer les notifications**, un toucher sur une notification ouvre la bonne page | `web/src/pages/PushSettings.tsx`, `web/public/sw.js`, `server/modules/push.ts` |
| **Pastille** | Le nombre de messages non lus sur l'icône de l'application (API Badging), fixé par l'application et par chaque message push | `web/src/ios/badge.ts`, `server/modules/pwa-ios.ts` (`GET /api/app-badge`) |
| **Mise en page téléphone** | Sous 600 px : une barre en bas (Accueil, Messages, Contacts, Tâches, Plus), un panneau à la fois, qui tient compte du clavier | `web/src/ios/TabBar.tsx`, `web/src/ios/ios.css` |
| **Mise en page iPad / déplié** | À partir de 600 px : la barre latérale en rail ; à partir de 720 px : liste et fiche côte à côte (boîte de réception, contacts, tâches ; les contacts seulement quand un contact est ouvert, sinon le tableau complet), les opportunités s'ouvrent dans un panneau latéral | `web/src/ios/MasterDetail.tsx`, `web/src/ios/ios.css` |
| **Clavier, stylet, pointeur** | ⌘K, ⌘N, ⌘/ (maintenez ⌘ pour l'aperçu), Esc ; l'Apple Pencil écrit dans chaque champ (Scribble) ; états de survol avec un pointeur, pas de survol persistant après un toucher | `web/src/ios/IosLayer.tsx`, `web/src/ios/shortcuts.ts` |

Tout est construit avec les éléments existants (service worker, Web Push, manifeste, marque blanche) ; aucun nouveau service, aucun réglage de la part de la personne qui auto-héberge et aucun paquet npm ne sont nécessaires. Web Push et l'installation exigent **HTTPS** (un vrai certificat, ou `localhost`).

<a id="what-was-tested-and-what-was-not"></a>
## Ce qui a été testé, et ce qui ne l'a pas été

Soyez clair sur ce point quand vous promettez quelque chose à des clients.

- **Testé dans ce dépôt :** la logique pure (détection, invite d'installation avec rejet, étapes du push, pastille, partage, clavier, classes de largeur, lecture de la pliure), le serveur (manifeste, icônes en marque blanche et images de lancement dessinées par marque, le compte de la pastille, les contenus push), le service worker face à des caches simulés (pastille dans le push, clics sur les notifications qui ne quittent jamais l'application, changement d'abonnement, page hors ligne, taille du cache), les garde-fous CSS (dvh, champs de 16 px, accolades équilibrées) et les **mises en page dans Chromium sans interface avec des user agents iOS et les viewports de l'iPhone 15, de l'iPhone SE, de l'iPad Pro 12,9" (paysage et portrait), de l'iPad mini, du Split View (507 et 678 px) et de l'iPhone Duo (plié et déplié), en clair et en sombre** : `npm run ios:shots`. La même exécution **fait passer la fenêtre de 466×678 → 890×626 → 466×678 au cours d'une seule session et vérifie que la route, la page, la position de défilement, la boîte de dialogue ouverte, le menu ouvert, le texte saisi, la sélection et le focus survivent sans rechargement.**
- **Non testé sur du matériel :** un iPhone, un iPad ou un iPhone Duo réels. Chromium n'est pas WebKit : les barres d'outils propres à Safari, le clavier à l'écran (simulé en réduisant le viewport visuel), l'installation sur l'écran d'accueil, le service push d'Apple et l'API Badging se comportent comme Apple le documente, mais n'ont pas été exécutés ici. Signalez tout écart en précisant l'appareil et la version d'iOS.

<a id="install"></a>
## Installation

1. Ouvrez HyperLevel dans **Safari** et connectez-vous (tout autre navigateur sur iOS/iPadOS 16.4+ peut aussi ajouter des applications web ; un navigateur intégré à une application, comme celui d'Instagram ou de Gmail, ne le peut pas : ouvrez le lien dans Safari).
2. Touchez **Partager** (iPhone : la barre du bas ; iPad : en haut à droite ; sur les iOS plus récents, il peut se trouver sous **⋯**), faites défiler, touchez **Sur l'écran d'accueil**, laissez **Ouvrir comme app web** activé et touchez **Ajouter**.
3. Désormais, ouvrez HyperLevel depuis cette icône. Vous devez **vous connecter une nouvelle fois** dans l'application : Safari et l'application de l'écran d'accueil ne partagent pas les cookies. La session dure ensuite aussi longtemps que votre connexion (le cookie a une durée de vie, il survit donc à la fermeture de l'application).

Le panneau apparaît de lui-même quelques secondes après la connexion sur un iPhone ou un iPad dans un navigateur. *Compris* le masque pendant deux semaines, la deuxième fois pendant deux mois, la troisième fois (ou *Ne plus afficher*) définitivement ; c'est mémorisé par personne sur cet appareil. Il ne s'affiche jamais dans l'application installée, dans l'application Android ni sur d'autres systèmes. Le même guide reste disponible sous *Paramètres → Mon compte → iPhone & iPad*.

<a id="white-label"></a>
### Marque blanche

Le **nom, la couleur et le logo** de l'agence (*Agence → Marque*, ou l'image de marque propre d'un client sur son propre domaine) servent pour

- le manifeste (`name`, `short_name`, `theme_color`) et le `apple-mobile-web-app-title`,
- les **icônes tactiles** (120, 152, 167, 180 et 1024 px : opaques et à fond perdu, iOS arrondit lui-même les coins) et les icônes Android (192, 512 et une 512 maskable), dessinées sur le serveur dans la couleur de la marque avec le logo (un PNG/JPEG envoyé ou lié ; un SVG ou l'absence de logo donne la première lettre du nom),
- les **images de lancement** : l'icône de l'application et le nom sur la couleur de fond propre à l'application, en clair et en sombre, pour chaque écran listé dans `server/services/pwa-devices.ts`.

Sans aucun changement de marque, les icônes HyperLevel fournies sont utilisées (mises à l'échelle à partir de `icon-1024.png`). Les images sont générées à la demande (quelques millisecondes ; la plus grande image iPad, environ 150 ms), gardées en mémoire et mises en cache par le navigateur pendant une heure.

> **iOS lit le nom, l'icône et l'image de lancement au moment où l'application est ajoutée.** Après avoir changé l'image de marque, retirez l'application de l'écran d'accueil et ajoutez-la de nouveau pour voir le nouvel aspect.

<a id="push-notifications-on-iphone-and-ipad"></a>
## Notifications push sur iPhone et iPad

Ce qu'Apple exige, et comment HyperLevel y répond :

| Exigence | Dans HyperLevel |
| --- | --- |
| iOS/iPadOS **16.4 ou plus récent** | La page des paramètres l'indique quand la version est plus ancienne (`push-flow.ts`). |
| L'application doit être **sur l'écran d'accueil** (un onglet Safari n'a pas de `PushManager`) | `display: standalone` dans le manifeste ; la page des paramètres explique « Ajoutez d'abord l'application à l'écran d'accueil » avec un bouton vers le guide. |
| L'autorisation ne peut être demandée **qu'à partir d'un toucher** | *Paramètres → Mon compte → Notifications → **Activer les notifications*** : le premier `await` du gestionnaire de clic est `Notification.requestPermission()`. |
| **Chaque** push doit afficher une notification (les push silencieux font supprimer l'abonnement) | Le service worker en affiche toujours une, générique quand le contenu est illisible. |
| Un contact **VAPID** valide | L'adresse e-mail de l'administrateur, ou `PGHL_PUSH_CONTACT` (une adresse `mailto:` ou `https:`). L'endpoint d'Apple `web.push.apple.com` est accepté. |

La page des paramètres fait passer par les étapes : *D'abord installer* → *Activer les notifications* → *activées* (avec le choix de ce dont vous voulez être averti et un bouton de test) ; *bloqué* explique où se trouve l'interrupteur (dans iOS **Réglages → Notifications → HyperLevel**) ; *Reconnecter l'appareil* apparaît quand iOS a l'autorisation mais que cet appareil n'est plus enregistré (il a remplacé l'abonnement, ou quelqu'un d'autre s'est connecté). Le service worker se réabonne aussi de lui-même quand le service push remplace un abonnement (`pushsubscriptionchange`).

**Liens profonds depuis les notifications.** Un toucher sur une notification ouvre ou met au premier plan l'application installée et affiche la page concernée (`/app/conversations/<id>`, `/app/tasks`, …) dans le bon sous-compte (`?loc=`). Seuls les chemins situés dans `/app` sont ouverts ; tout le reste mène à la page d'accueil.

<a id="the-number-on-the-app-icon"></a>
### Le nombre sur l'icône de l'application

L'icône indique le nombre de messages non lus (tous les sous-comptes que vous pouvez voir, seulement si vous avez accès à la boîte de réception ; le nombre de la barre du bas ne compte que le sous-compte à l'écran). Il est fixé

- par l'application chaque fois qu'elle passe au premier plan, après une navigation et toutes les 90 secondes tant qu'elle est visible (`GET /api/app-badge`), et
- par le **service worker** à partir du nombre `badge` contenu dans chaque message push, il est donc juste même quand l'application est fermée.

Il disparaît à 0. iOS n'autorise une pastille qu'après l'autorisation des notifications. Les navigateurs sans l'API Badging n'affichent tout simplement rien.

<a id="layouts"></a>
## Mises en page

La mise en page dépend de la **largeur de la fenêtre, jamais du user agent** : le même code sert donc un téléphone, un iPad en Split View, une fenêtre Stage Manager et un pliable qui s'ouvre.

| Largeur | Classe | Ce que vous obtenez | Appareils |
| --- | --- | --- | --- |
| moins de 600 px | compact | barre en bas, menu en panneau derrière **Plus**, liste **ou** fiche (avec *‹ Liste* / *‹ Tâches*) | iPhone (320 à 440 px), iPhone Duo plié (466), iPad Slide Over et Split View 1/3 (320 à 507) |
| 600 à 1023 px | medium | la barre latérale en rail d'icônes, toujours ; à partir de **720 px**, liste et fiche côte à côte | iPad en portrait (744 à 834), Split View 1/2 et 2/3, iPhone Duo déplié (626 à la verticale, 890 en largeur), iPhone en paysage |
| 1024 px et plus | expanded | la barre latérale complète (ou le rail que vous avez choisi), trois colonnes dans la boîte de réception | iPad en paysage, fenêtres Stage Manager, ordinateur |

Là où deux panneaux tiennent, le choix est une requête de conteneur CSS sur la boîte elle-même (`MasterDetail.tsx`) : **boîte de réception** (vues | liste | conversation, qui se replient étape par étape), **contacts** (liste | contact), **tâches** (liste | tâche avec titre, description, échéance et état terminé). Une **opportunité** s'ouvre dans un panneau latéral à droite pour que le pipeline reste visible. En plus étroit, les mêmes pages affichent un panneau à la fois.

**Clavier.** Sur iOS, le clavier à l'écran réduit le viewport visuel mais pas le viewport de mise en page. `viewport.ts` mesure la différence (`visualViewport`), définit `--vv-h`/`--kb-h` et `data-keyboard="open"` ; la coque suit alors la partie visible, la barre du bas s'efface, les zones de rédaction restent au-dessus des touches et le champ actif défile jusqu'à être visible.

**Sensation native.**

| Sujet | Ce qui est fait |
| --- | --- |
| Encoche, Dynamic Island, indicateur d'accueil | `viewport-fit=cover` et `env(safe-area-inset-*)` sur la coque, la barre du haut, la barre du bas, le panneau latéral, les boîtes de dialogue, les messages éphémères et les boutons flottants. Le style de la barre d'état est `default` : il reste lisible en clair comme en sombre (`black-translucent` dessine toujours du texte blanc, qui disparaît sur un en-tête clair, et ne peut pas suivre le thème). |
| `100vh` | Chaque taille en `vh` a un jumeau `dvh` juste après (protégé par un test) : la barre d'adresse et l'indicateur d'accueil bougent. |
| Zoom | Les champs font 16 px sur les écrans tactiles (iOS zoome sur les plus petits) ; **le zoom par pincement n'est pas bloqué** (accessibilité). `touch-action: manipulation` supprime le délai du double toucher. |
| Rebond | La page en arrière-plan ne rebondit jamais (`overscroll-behavior`) ; les zones de défilement rebondissent d'elles-mêmes. |
| Tirer pour actualiser | Dans l'application installée, tirer une page vers le bas depuis le haut la recharge (pas sur les pages qui ont leurs propres gestes : canvas, boards, wiki, éditeurs ; pas tant que le clavier est ouvert). |
| Tactile | Cibles d'au moins 44 px ; pas de flash gris au toucher mais un état enfoncé ; pas de `:hover` persistant après un toucher ; les boutons d'action qui apparaissaient au survol restent visibles. |
| Fichiers déposés | Un fichier déposé hors d'une zone d'envoi ne remplace plus l'application par ce fichier. |

## iPad

- **Split View, Slide Over, Stage Manager :** toute largeur à partir de 320 px fonctionne, il n'y a aucune détection d'appareil. Les classes ci-dessus changent pendant que vous faites glisser le séparateur ou redimensionnez la fenêtre ; rien ne se recharge et rien n'est perdu.
- **Clavier physique :** ⌘K accès rapide, ⌘N l'action principale de la page (« + Contact », « + Opportunité » …), ⌘B barre latérale, ⌘Z annuler, ⌘⏎ envoyer ou enregistrer, Esc ferme une boîte de dialogue, un menu ou l'aperçu ; **⌘/** les affiche tous, et **maintenir ⌘ pendant une seconde** affiche la liste courte (la surcouche « maintenir ⌘ » propre au système n'est pas accessible aux applications web). La boîte de réception a ses propres touches (`?` les liste). L'ordre de tabulation suit la page.
- **Trackpad et souris :** états de survol et infobulles du rail, menus de clic droit là où ils existent sur ordinateur (le canvas), glisser-déposer des cartes du pipeline et des tickets ainsi que de fichiers dans les zones d'envoi (canvas, wiki, studio vidéo, médiathèque).
- **Apple Pencil :** champs standard, **Scribble** transforme donc l'écriture manuscrite en texte dans chaque champ ; le canvas dessine avec les Pointer Events et la **pression du stylet** (`pointerType: 'pen'`).
- **Feuille de partage :** les factures (*Partager* à côté de *Voir / PDF*) et les exports (rapports en CSV, calculateur de rentabilité) passent par la feuille de partage du système dans l'application installée : Mail, Messages, AirDrop, *Enregistrer dans Fichiers*.

<a id="iphone-duo-and-other-foldables"></a>
## iPhone Duo et autres pliables

L'iPhone Duo est un iPhone pliable (2026). Les viewports CSS ci-dessous proviennent de **tiers** (webmobilefirst.com, screensize.io), qui indiquent qu'Apple n'avait pas encore publié de valeurs pour le navigateur ; considérez-les comme des estimations ; **rien dans la mise en page n'en dépend** :

| État | Viewport (px CSS, 3×) | Classe | Mise en page |
| --- | --- | --- | --- |
| plié (5,4") | 466 × 678 | compact | téléphone : barre en bas, un panneau |
| déplié (7,6"), en largeur | 890 × 626 | medium | rail, liste + conversation côte à côte |
| déplié, à la verticale | 626 × 890 | medium | rail, un panneau à la fois (sous 720 px) |

**Plier et déplier conservent votre position.** La classe de largeur est changée sur `<html>` dans la même image que le redimensionnement ; les pages ne sont pas remontées : la route, la position de défilement, la boîte de dialogue ouverte, le panneau de menu ouvert, le texte saisi, la sélection et le focus restent. Deux détails rendent cela possible pour les panneaux qui n'existent que dans une des mises en page : la liste et la fiche restent montées quelle que soit celle affichée (`MasterDetail`), et la position de lecture d'une conversation (défilée par tout le fil à l'état plié et par la liste des messages à l'état déplié) est reportée en proportion de la hauteur de défilement (`viewport.ts`). `npm run ios:shots` vérifie tout cela sur un aller-retour 466×678 → 890×626 → 466×678.

**La charnière.** Si un navigateur la signale (`visualViewport.segments`, `@media (horizontal-viewport-segments: 2)`, `env(viewport-segment-*)`), `html` reçoit `data-segments="2"` et `--hinge-gap`, la boîte de réception aligne sa liste sur le premier segment et les boîtes de dialogue restent hors de l'espace de la charnière. Aujourd'hui, Safari ne publie rien de tout cela ; la mise en page n'en a pas besoin.

Des images de lancement et des icônes existent pour les deux écrans (`iphone-duo-folded`, `iphone-duo-open` dans `pwa-devices.ts`).

<a id="offline-and-robustness"></a>
## Hors ligne et robustesse

- **Service worker** (`web/public/sw.js`) : la coque de l'application n'est servie depuis le cache que lorsque tous les fichiers qu'elle nomme sont en cache (une coque à moitié mise en cache démarrerait une page blanche) ; les fichiers à empreinte ne sont mis en cache que s'ils sont bien ce que leur nom annonce ; les réponses de `/api` servent de solution de repli hors ligne, **limitée à 80 entrées par appareil** et vidée à la déconnexion ; une page dédiée (« Vous êtes hors ligne », mode sombre, zones sûres, *Réessayer*) apparaît quand rien n'est encore en cache.
- **Stockage sur iOS :** Safari supprime le stockage écrit par les scripts d'un site après 7 jours sans visite ; **les applications ajoutées à l'écran d'accueil échappent à cette limite** (Intelligent Tracking Prevention de WebKit), mais iOS peut tout de même évincer du stockage quand le disque est plein. L'application demande un stockage persistant (`navigator.storage.persist()`, iOS 17+), garde des caches petits et n'en dépend jamais : un cache manquant signifie un premier démarrage plus lent, pas une perte de données (tout est sur votre serveur).
- **Garde de démarrage** (`web/public/boot-guard.js`) : si l'application ne démarre pas en 10 secondes, elle remplace la page blanche par une page simple (ce qui n'a pas marché, *Recharger*, *Supprimer les données hors ligne*), à l'intérieur des zones sûres, et le signale pour les utilisateurs qui ont autorisé les rapports d'erreurs.
- **Appareil photo et fichiers :** les champs d'envoi indiquent leurs types de fichiers (`accept="image/png,image/jpeg,…"`), iOS propose donc *Photothèque*, *Prendre une photo* et *Fichiers* ; l'attribut `capture` n'est volontairement pas défini : il imposerait l'appareil photo et masquerait la photothèque.
- **Cible de partage :** l'API Web Share Target (recevoir des partages d'autres applications) **n'est pas disponible dans Safari**, le manifeste n'a donc pas de `share_target`. Le partage depuis HyperLevel vers l'extérieur fonctionne (voir plus haut).

<a id="deep-links-what-ios-allows"></a>
## Liens profonds : ce qu'iOS permet

- Les **notifications** ouvrent l'application installée (voir plus haut).
- **Les liens dans les e-mails, les messages et les autres applications s'ouvrent dans Safari, pas dans l'application installée.** iOS n'a ni Universal Links pour les applications web de l'écran d'accueil ni capture de liens. Un lien vers `/app/…` affiche la page dans Safari ; connectez-vous là, ou ouvrez l'application depuis l'écran d'accueil et naviguez. (L'application Android, elle, ouvre ces liens.)
- **Dans l'application**, les liens vers des pages hors de la portée `/app` (une facture publique `/i/…`, une page de réservation, un écran de consentement OAuth d'un autre fournisseur) s'ouvrent dans un petit navigateur intégré avec un bouton *OK*. C'est ainsi qu'iOS traite les liens hors portée ; connecter Google ou Microsoft depuis l'application installée peut s'achever dans cette fenêtre : touchez *OK* et rouvrez la page.

<a id="limits-compared-with-a-native-app"></a>
## Limites par rapport à une application native

| | Application web sur iPhone/iPad | Application native |
| --- | --- | --- |
| Installation | Safari → Sur l'écran d'accueil (guidée) | App Store |
| Push | iOS 16.4+, application installée, un toucher pour autoriser ; pas de médias enrichis, pas d'actions sur l'écran verrouillé au-delà de deux boutons | tout ce qu'offre APNs, alertes critiques |
| Widgets, Siri/Raccourcis, Live Activities, extension de partage, Spotlight | **non** | oui |
| Travail en arrière-plan | aucun quand l'application est fermée (les push réveillent brièvement le service worker) | actualisation en arrière-plan, localisation, appels VoIP |
| Liens depuis d'autres applications | s'ouvrent dans Safari | les Universal Links ouvrent l'application |
| Hors ligne | la coque et les dernières réponses | ce que l'application stocke |
| Appels téléphoniques | téléphone du navigateur tant que l'application est ouverte ; pas de CallKit | CallKit |
| Retour haptique | non disponible | oui (volontairement omis) |
| Biométrie | les clés d'accès (Face ID/Touch ID) fonctionnent pour la connexion | oui |
| Mises à jour | immédiates au prochain démarrage | via la boutique d'applications |

<a id="troubleshooting"></a>
## Dépannage

| Symptôme | Cause et solution |
| --- | --- |
| « Sur l'écran d'accueil » n'apparaît pas dans la feuille de partage | Navigateur intégré à une application (Instagram, Gmail …) : ouvrez la page dans Safari. Les onglets de navigation privée des anciennes versions d'iOS ne permettent pas non plus l'ajout. |
| Après l'installation, l'application redemande la connexion | Safari et l'application de l'écran d'accueil gardent des cookies séparés : connectez-vous une fois dans l'application. |
| « Activer les notifications » est absent | Vous êtes encore dans Safari : ouvrez HyperLevel depuis l'icône de l'écran d'accueil. iOS doit être en 16.4 ou plus récent. |
| La boîte de dialogue iOS n'est jamais apparue / « bloqué » | L'autorisation a été refusée une fois. Dans iOS, **Réglages → Notifications → HyperLevel** (ou le nom de l'application) → autoriser. |
| La notification de test arrive mais pas les vraies | Les modes de concentration et *Notifications → Distribution* les masquent ; vérifiez aussi le choix de ce dont vous êtes averti (*Mon compte*). |
| « Reconnecter l'appareil » | iOS a remplacé l'abonnement. Touchez le bouton ; l'autorisation n'est demandée qu'une fois. |
| Pas de nombre sur l'icône | Les notifications doivent être autorisées ; 0 non lu n'affiche rien. Vérifiez *Mon compte → iPhone & iPad*. |
| Le nom ou l'icône sont les anciens | iOS les lit au moment de l'ajout de l'application : retirez l'application et ajoutez-la de nouveau. |
| Écran blanc après une mise à jour | La garde de démarrage affiche une page au bout de 10 s ; *Recharger*, puis *Supprimer les données hors ligne* si cela persiste. Aussi : fermez complètement l'application et rouvrez-la. |
| Le clavier masque un champ | Signalez-le avec la version d'iOS : la mise en page suit `visualViewport` ; les claviers tiers indiquent parfois leur hauteur en retard. |
| La mise en page ressemble à celle d'un téléphone sur un iPad | La fenêtre fait moins de 600 px de large (Slide Over, Split View étroit) : c'est voulu, il s'agit de la mise en page téléphone. |

<a id="for-developers"></a>
## Pour les développeurs

| Élément | Fichier |
| --- | --- |
| Table des appareils (taille CSS × rapport de pixels, une ligne par écran), lignes du head, media queries des images de lancement | `server/services/pwa-devices.ts` (aucun import ; la compilation l'utilise) |
| Manifeste, marque blanche, dessin des icônes et des images de lancement | `server/services/pwa-ios.ts` |
| Routes `/pwa/icon/:kind.png`, `/pwa/splash/:w×h-:scheme.png`, `GET /api/app-badge`, `app.services.pushBadge` | `server/modules/pwa-ios.ts` |
| Lignes du head dans `index.html` à la compilation (`<!--ios-head-->`) | `scripts/vite-ios-head.ts` |
| Détection, classes de largeur, clavier, charnière | `web/src/ios/platform.ts`, `viewport.ts` |
| Invite d'installation, étapes du push, pastille, partage, raccourcis, onglets | `install.ts`, `push-flow.ts`, `badge.ts`, `share.ts`, `shortcuts.ts`, `tabs.ts` |
| Barre du bas, panneau d'installation, carte des paramètres, panneau des raccourcis, tirer pour actualiser, liste + fiche | `TabBar.tsx`, `InstallSheet.tsx`, `IosAppCard.tsx`, `IosLayer.tsx`, `MasterDetail.tsx` |
| Styles | `web/src/ios/ios.css` (coque, chargé avec l'entrée), `ios-sheet.css` (différé) |
| Tests | `tests/ios-pwa.test.ts`, `tests/ios-logic.test.ts`, `tests/service-worker-ios.test.ts` ; exécution dans le navigateur : `npm run ios:shots` |

Un nouvel appareil tient en une ligne dans `IOS_DEVICES` : les lignes du head, les tailles d'image autorisées et les tests suivent. Une nouvelle page liste + fiche s'écrit `<MasterDetail open={!!id} list={…} detail={…} />` ; les lignes de la liste peuvent porter `.md-sub` pour une seconde ligne dans la liste étroite. Les tailles des images de lancement sont sur liste blanche (`SPLASH_SIZES`) : on ne peut pas demander à la route des images arbitraires.

Environnement : `PGHL_PUSH_CONTACT` (contact push, `mailto:` ou `https:`). Rien d'autre.
