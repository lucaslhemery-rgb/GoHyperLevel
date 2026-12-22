[English](team-chat.md) · [Español](team-chat.es.md) · **Français**

<a id="team-chat--talk-to-your-team-inside-hyperlevel"></a>
# Chat d'équipe : discutez avec votre équipe dans HyperLevel

Le Chat d'équipe est la messagerie interne d'un sous-compte (et, si vous le souhaitez, de toute l'agence) : des **canaux**
(publics ou privés), des **messages directs et de petits groupes**, des **fils**, des réactions en emoji, des @mentions, des fichiers,
des messages épinglés, la recherche, les indicateurs de saisie et de présence. Il est branché sur le CRM : coller un lien vers un
contact ou un ticket affiche une **carte en direct**, `/aufgabe` crée une tâche, `/kontakt` partage un contact,
`/agent` interroge l'Agent HyperLevel dans le canal. Les notifications arrivent sous forme de compteurs dans l'application, en **web
push** et sur l'**application Android**.

Menu : **Chat d'équipe** (`/app/team-chat`, domaine `teamchat` dans les droits des membres) avec une pastille des messages non
lus. Aucun service supplémentaire, aucun paquet npm, rien à installer : la partie temps réel est un flux
Server-Sent-Events par onglet ouvert (*SSE pour ce que le serveur vous annonce, des requêtes POST ordinaires pour tout ce
que vous faites*).

Il ne remplace pas les conversations avec les clients (**Conversations** : c'est la boîte de réception des clients) et
ne double pas les autres éléments :

| Élément existant | Comment le chat s'en sert |
| --- | --- |
| Tâches | `/aufgabe` appelle la route des tâches en votre nom (mêmes droits, même journal d'audit) ; les cartes du chat montrent la tâche en direct. |
| Contacts, entreprises, tickets, Canvas, Wiki | Des cartes dans les messages (liens collés vers `/app/contacts/…`, `/app/tickets/…` etc., ou bouton de partage) ; un message peut être enregistré comme **note interne** sur un contact (*… → Enregistrer comme note sur un contact*). |
| Passerelle Slack | **Copie à sens unique**, facultative, d'un canal vers le canal Slack configuré sous *Paramètres → Autres canaux → Slack* (voir plus bas). |
| Web push, flux Android | Type de push `chat`, type d'événement du flux `chat` : voir les notifications. |
| Agent HyperLevel | `/agent` exécute l'agent avec *vos* droits ; tout ce qu'il veut modifier attend *votre* clic. |

<a id="using-it"></a>
## Utilisation

| Action | Comment |
| --- | --- |
| Envoyer | Entrée envoie, Maj + Entrée passe à la ligne. Un message accepte un Markdown allégé : `**bold**`, `*italic*`, `` `code` ``, blocs de code, listes, citations, liens. |
| Mentionner | `@` suivi d'un nom (ou le sélecteur) ; `@alle` (aussi `@channel`, `@here`) s'adresse à tout le canal. |
| Répondre dans un fil | Survolez un message → ↳. Les réponses restent groupées ; le canal affiche « 3 réponses ». Les fils n'ont qu'un niveau. |
| Réagir | Survol → 😀＋, ou cliquez sur une réaction existante. Une réaction par personne et par emoji. |
| Épingler | *… → Épingler* (100 au maximum par canal) ; le bouton des épingles dans l'en-tête les liste. |
| Modifier / supprimer | *…* → *Modifier* (vos messages) / *Supprimer* (les vôtres ; pour ceux des autres, les propriétaires du canal et, dans les canaux publics, les administrateurs de l'agence). Un message supprimé laisse une ligne « supprimé » ; son texte, ses fichiers et ses réactions disparaissent. |
| Fichiers | Trombone, collage ou dépôt (10 au maximum par message, 8 Mo chacun ; PNG, JPEG, GIF, WebP, PDF, texte/CSV, Office, ZIP ; SVG et HTML refusés). Les images s'affichent dans le message. |
| Rechercher | Le champ au-dessus de la liste des canaux : trouve les messages de tous les canaux et conversations que vous pouvez lire ; un résultat mène au message. |
| Non lus | Noms en gras et compteurs (rouge = on vous a mentionné) ; une ligne « Nouveau » marque l'endroit où vous vous êtes arrêté. L'entrée de menu affiche le total des canaux qui ne sont pas en sourdine. |
| Sourdine / volume | La cloche dans l'en-tête de chaque canal : *Tous les messages*, *Mentions uniquement*, *En sourdine*. |

<a id="channels-direct-messages-and-who-can-read-what"></a>
### Canaux, messages directs et qui peut lire quoi

| Type | Qui peut lire et rejoindre |
| --- | --- |
| **Canal public** | Toute personne ayant le droit `teamchat` dans ce sous-compte peut le lire et le rejoint en écrivant (ou avec le bouton *Rejoindre le canal*). |
| **Canal privé** | Les membres invités uniquement. **Les administrateurs de l'agence ne peuvent pas le lire non plus** : il est invisible pour tous les autres (une requête répond « introuvable »). |
| **Canal pour toute l'agence** (créé par les administrateurs, *Portée : Toute l'agence*) | Apparaît dans chaque sous-compte pour les administrateurs de l'agence (les canaux publics sont lisibles, on les rejoint en écrivant) et pour les membres invités ; personne d'autre ne le voit. |
| **Message direct / groupe** (jusqu'à 8 personnes) | Les participants seulement, pas même les administrateurs de l'agence. Ils appartiennent à la personne, pas à un sous-compte. |

Règles à connaître : le propriétaire d'un canal (la personne qui l'a créé) le renomme, définit le sujet, l'archive, invite dans les canaux
privés et le supprime ; les canaux archivés restent lisibles. Mentionner une personne qui n'est pas dans un canal privé ne fait rien
(le chat ne révèle jamais qui est à l'extérieur). Les personnes qui perdent le droit `teamchat` ou l'accès au sous-compte perdent
le canal immédiatement, y compris leur flux ouvert. Un flux s'arrête aussi avec la connexion qui l'a ouvert : la déconnexion,
« se déconnecter des autres appareils », une session révoquée ou un nouveau mot de passe l'arrêtent aussitôt, une session expirée en 20 secondes au plus
(le navigateur reçoit `bye` et ne réessaie que lorsque l'onglet est de nouveau consulté).

<a id="commands"></a>
### Commandes

| Commande | Ce qui se passe |
| --- | --- |
| `/aufgabe Angebot senden morgen @Anna` | Crée une tâche. L'échéance comprend *heute, morgen, übermorgen, Montag … Sonntag, 15.10., 15.10.2026, 2026-10-15* ; la première `@mention` désigne le responsable. Le canal reçoit « 📌 Tâche créée » avec une carte en direct. Il faut le droit `contacts` (les tâches en relèvent). |
| `/kontakt Müller` | Cherche des contacts ; un seul résultat est publié sous forme de carte, plusieurs proposent un petit sélecteur. |
| `/agent Wie viele Aufgaben sind überfällig?` | Publie votre question et la réponse de l'agent **dans le canal : tous les participants la lisent**. L'agent voit les dix derniers messages de ce canal comme contexte (comme des données, pas comme des instructions) et dispose de vos droits. Il lit librement ; s'il veut **modifier** quelque chose (créer une opportunité, envoyer un message …), le message affiche « L'agent souhaite effectuer une modification » avec les boutons **Exécuter / Refuser** : **seule la personne qui a posé la question peut confirmer**, une fois, pour exactement ces arguments. Le mode « automatique » des réglages de l'agent n'est jamais utilisé ici : il peut au mieux « demander ». |

Les commandes s'exécutent avec les droits de la personne qui les lance, par les routes habituelles : elles apparaissent donc
dans le journal d'audit comme tout le reste. L'agent exige que l'Agent HyperLevel soit activé pour le sous-compte ainsi qu'un modèle
de texte (*Paramètres → Agent IA*, *Fournisseur IA*) ; sinon, la commande répond aussitôt avec ce motif.

<a id="notifications"></a>
## Notifications

| Où | Quand |
| --- | --- |
| Dans l'application | en direct par le flux : nouveaux messages, compteurs de non lus, saisie (« Anna écrit… »), qui est en ligne |
| Web push (type `chat`, activable sous *Paramètres → Mon compte*) | messages directs et groupes : chaque message ; canaux : quand on vous **@mentionne** ou qu'on répond dans un fil auquel vous avez participé, ou chaque message si vous avez choisi *Tous les messages* pour ce canal. Jamais pour les canaux en sourdine, jamais pour vos propres messages, **jamais pendant que vous regardez le chat** (un onglet au premier plan compte pendant 45 secondes après son dernier signal) |
| Application Android (type d'événement du flux `chat`, catégorie *Chat d'équipe*) | les mêmes personnes et règles ; un appui ouvre le canal |

Les messages push contiennent un court aperçu du texte (160 caractères) ; les personnes qui ont perdu l'accès entre-temps sont ignorées.

<a id="slack-copy-optional"></a>
## Copie dans Slack (facultatif)

*Paramètres du canal → « Recopier aussi les nouveaux messages dans Slack »* (visible quand la passerelle Slack du sous-compte est
configurée et activée ; fonctionne avec le jeton du bot et avec un webhook entrant). Chaque nouveau message de ce canal
est publié dans **l'unique canal Slack utilisé par la passerelle**, sous la forme « *Nom* in #canal: texte » : texte brut, aperçu
de 160 caractères, sans fichiers. La copie est **à sens unique** : les réponses Slack ne reviennent pas, et les canaux pour toute
l'agence ne peuvent pas être recopiés. Les canaux privés peuvent l'être par leur propriétaire : réfléchissez avant de le faire,
car les membres du Slack les liront.

<a id="retention"></a>
## Conservation

*Chat d'équipe → + → Paramètres du chat* (nécessite le droit *Paramètres*) : conserver les messages **sans limite** (par défaut), ou
supprimer tout ce qui a plus de **30, 90, 180 ou 365 jours**, avec les fichiers ; les messages épinglés restent ; un fil est supprimé
avec son premier message. Les administrateurs de l'agence règlent séparément la durée des canaux pour toute l'agence. Le nettoyage s'exécute
toutes les 30 minutes dans le traitement d'arrière-plan et n'écrit pas de ligne d'audit par message (le réglage lui-même est journalisé).
Supprimer un canal efface définitivement ses messages et ses fichiers.

<a id="realtime-and-self-hosting"></a>
## Temps réel et auto-hébergement

* Un seul processus HyperLevel sert les flux (un hub en mémoire) ; après un redémarrage, les navigateurs se reconnectent d'eux-mêmes
  (nouvel essai d'`EventSource` après 3 s) et le chat recharge ce qu'il a manqué. Capacité : 600 flux ouverts, 8 par personne ; un serveur
  saturé répond 503 (l'onglet réessaie quand il est de nouveau consulté, sans reconnexion toutes les 3 s) ; un battement toutes les 20 s
  empêche les proxys de fermer les flux inactifs et élimine les flux morts.
* **Proxy inverse :** le flux ne doit pas être mis en mémoire tampon. HyperLevel envoie `X-Accel-Buffering: no` et
  `Cache-Control: no-transform` ; avec nginx, réglez aussi `proxy_read_timeout` largement (le battement est de 20 s) et
  n'activez jamais la mise en tampon des réponses pour `/api/team-chat/stream`. Si le
  flux est bloqué, le chat fonctionne toujours (les messages apparaissent après un envoi ou un rechargement), mais pas en direct.
* Les fichiers sont stockés sous `data/teamchat-files` (noms aléatoires, servis uniquement par la route authentifiée avec
  `nosniff` et une politique de sécurité de contenu verrouillée) ; la sauvegarde couvre ce dossier. Le mode démo le vide à la réinitialisation.
* **Limite de débit :** 20 messages par personne toutes les 10 secondes ; messages de 8 000 caractères au maximum.
* **La recherche** utilise SQLite FTS5, avec repli sur `LIKE`, jointe à la table des messages pour que les règles de sous-compte et
  d'accès s'appliquent toujours.
* Confidentialité : les messages ne sont envoyés nulle part, à l'exception de la copie facultative dans Slack, des aperçus push (par les services
  push du navigateur, texte uniquement) et de l'agent si quelqu'un tape `/agent`. Ils font partie de vos propres sauvegardes (base de données et `data/teamchat-files`) ;
  les messages directs et les canaux privés ne sont pas visibles des administrateurs de l'agence dans l'application.

<a id="mcp-api-and-mobile"></a>
## MCP, API et mobile

* MCP : `ghl_chat_post` et `ghl_chat_history`, **uniquement les canaux publics d'un sous-compte** ; les clés et les connexions
  MCP ne voient jamais les canaux privés ni les messages directs. Les publications apparaissent sous un bot (« Application IA »).
* Mobile (jeton d'appareil) : `/api/mobile/chat/…` pour la liste des canaux, les messages, la publication et la lecture.
* Liste complète : [api.md → Wiki et Chat d'équipe](api.md#wiki--team-chat).
