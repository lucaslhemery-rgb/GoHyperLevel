[English](canvas.md) · [Español](canvas.es.md) · **Français**

<a id="canvas--infinite-boards-for-drawing-planning-and-design"></a>
# Canvas : des boards infinis pour dessiner, planifier et concevoir

Le Canvas est le tableau blanc et la surface de création d'HyperLevel : un board infini par sous-compte, où les personnes
**et les agents IA** dessinent ensemble (cartes mentales, logigrammes, parcours client, wireframes, mises en page de
publications sociales), à côté de **cartes CRM en direct** (contacts, opportunités, tickets, rapports, pipelines entiers).
Pensez à Excalidraw ou à Miro, mais relié au reste d'HyperLevel : une note adhésive devient une tâche, un workflow
devient un diagramme, un cadre devient une page de funnel, et Claude, ChatGPT ou l'Agent HyperLevel peuvent dessiner
sur le même board pendant que vous regardez.

Menu : **Canvas** (`/app/canvas`, domaine `canvas` dans les droits des membres). Aucun service supplémentaire ni paquet npm :
l'éditeur est en React + SVG, la scène est du JSON tout simple et les exports sont rendus par HyperLevel lui-même.

<a id="using-the-editor"></a>
## Utiliser l'éditeur

| Ce que vous voulez faire | Comment |
| --- | --- |
| Vous déplacer | La molette ou deux doigts font défiler, `Ctrl` + molette ou pincement pour zoomer, `Space` + glisser (ou l'outil main) attrape le board, la minicarte permet de sauter, `⇧1` affiche tout, `⇧2` la sélection |
| Dessiner | Rectangle `R`, ellipse `O`, losange `D`, ligne `L`, flèche `A`, crayon `P` (lissé, sensible à la pression), texte `T` (ou double clic), note adhésive `S`, cadre `F`, gomme `X` |
| Flèches | Commencez ou terminez une flèche sur une forme et elle **s'y accroche** : elle suit quand la forme bouge. Droites, coudées ou courbes, avec des pointes et un libellé (double clic) |
| Cadres / artboards | Formats prédéfinis Desktop 1440, Tablet 834, Mobile 390, Social 1080×1080 / 1080×1350 / 1200×675, Story, A4, Slide 16:9. Ce que l'on dépose à l'intérieur appartient au cadre et se déplace avec lui |
| Insérer | Images (envoi, glisser-déposer, collage avec `Ctrl V`, médiathèque, **Studio IA**), icônes du jeu d'icônes de l'application, tableaux (collage depuis Excel), graphiques (barres, lignes, aires, secteurs, anneau), modèles, texte Mermaid, **cartes CRM en direct** |
| Style | Couleurs, remplissage, contour, opacité, coins, police, taille et **Dessiné à la main** : les mêmes formes avec un rendu de croquis |
| Sélectionner | Clic, `⇧` clic, rectangle de sélection, lasso (`Q` ou `Ctrl` + glisser), `Ctrl A` ; les groupes se sélectionnent d'un bloc |
| Organiser | Repères intelligents et magnétisme à la grille, alignement et répartition, ordre z (`[` `]`), grouper `Ctrl G`, verrouiller `Ctrl L`, masquer, panneau des calques |
| Modifier | Annuler/rétablir `Ctrl Z` / `Ctrl ⇧ Z`, copier/coller (aussi d'un board à l'autre), dupliquer `Ctrl D` ou `Alt` + glisser, les touches fléchées déplacent |
| Commenter | `C` épingle un commentaire sur un élément ou un point ; `@Nom` mentionne un membre de l'équipe (notification push et dans l'application) ; résoudre les fils |
| Aide | `?` affiche tous les raccourcis. Les modes sombre et clair suivent l'application ; l'éditeur fonctionne au doigt et au stylet (téléphones, tablettes, application Android) |

<a id="templates"></a>
### Modèles

Carte mentale, logigramme, parcours client, plan de funnel, processus de vente, organigramme, SWOT, kanban, kit de
wireframes et mises en page de publications sociales ; disponibles à la création d'un board, dans la barre d'outils et comme `template` dans
l'API / MCP. Ce sont des éléments ordinaires : modifiez-les comme tout ce que vous dessinez.

<a id="boards-access-and-sharing"></a>
### Boards, accès et partage

* Un board appartient à un sous-compte. La personne qui le crée en est **responsable** ; les administrateurs de l'agence comptent partout comme responsables.
* L'**accès de l'équipe** détermine ce que peut faire toute personne disposant du droit `canvas` dans ce sous-compte :
  `edit`, `view` (voir et commenter) ou `none` (privé). Le responsable peut donner à certaines personnes un autre rôle
  (*Partager → Équipe*).
* **Lien public** (*Partager → Lien public*) : une page en lecture seule avec zoom et défilement, sans connexion, qui s'actualise
  toute seule. Les cartes CRM n'y affichent aucune donnée en direct. Jusqu'à 10 liens par board, chacun révocable, avec un compteur de vues.
* **Les clés d'API et les connexions MCP** agissent pour tout le sous-compte (comme partout ailleurs dans l'API). Une clé en lecture seule
  ne peut pas dessiner.
* **Versions :** le board s'enregistre tout seul toutes les 30 minutes pendant qu'on y travaille (les 30 dernières sont conservées) ; vous pouvez
  enregistrer des versions nommées et en restaurer une : l'état actuel est d'abord sauvegardé, rien n'est perdu.

<a id="crm-on-the-board"></a>
## Le CRM sur le board

* **Cartes en direct :** `contact`, `company`, `deal`, `task`, `ticket`, `appointment`, `project`, `report`
  (un rapport enregistré, en graphique ou en chiffres) et `pipeline` (le pipeline entier avec ses étapes et ses opportunités). Elles affichent
  l'enregistrement **actuel**, s'actualisent chaque minute et l'ouvrent par un double clic. Chaque carte est lue avec les
  droits de la personne qui la regarde : un membre sans le domaine `helpdesk` voit une carte d'erreur à la place d'un ticket, et les enregistrements
  d'autres sous-comptes ne sont jamais affichés. Les liens publics et les exports de pages partagées ne contiennent jamais de données en direct.
* **Vers Canvas:** les pages de contact, d'entreprise, de ticket, de pipeline et de workflow ont un bouton *Vers Canvas* qui place
  l'enregistrement sous forme de carte en direct (un workflow, sous forme de diagramme) sur un board existant ou nouveau, puis ouvre le board à cet endroit.
* **Note adhésive → tâche ou opportunité :** sélectionnez des notes (ou toute forme contenant du texte) → *En tâche* / *En opportunité*. La
  première ligne devient le titre et un montant comme « 5 000 € » la valeur de l'opportunité. La note est remplacée par une carte en direct
  du nouvel enregistrement. Chaque écriture passe par le chemin habituel (mêmes droits, validation et journal d'audit).
* **Workflow → diagramme :** *⋯ → Workflow en schéma* dessine le déclencheur, les étapes et les embranchements d'une automatisation
  sous forme de logigramme ; le cadre renvoie vers le workflow.
* **Logigramme → brouillon de workflow :** *⋯ → Organigramme → brouillon de workflow* transforme un logigramme en **brouillon** de
  workflow (départ → déclencheur, formes → étapes telles qu'e-mail, SMS, attente, tag, tâche, losanges → si/sinon). Rien ne
  s'exécute tant que vous ne l'avez pas vérifié et activé.
* **Cadres → pages de funnel :** *⋯ → Cadres → pages de funnel* (ou *En pages de funnel* dans l'inspecteur) crée
  une page par cadre, de gauche à droite : le texte grand ou en gras devient des titres, le reste du texte des paragraphes, les formes
  colorées contenant du texte des boutons, et les images restent des images.

<a id="output"></a>
## Sorties

*Exporter* rend le board entier, la sélection ou un cadre en **PNG** (1–4×, au choix transparent ou
sombre), **SVG** (le texte reste du texte) ou **PDF** (vectoriel ; une page par cadre si vous le souhaitez). Ensuite :

* *Médiathèque / utiliser…* enregistre l'image dans la médiathèque et la propose en **brouillon de publication**
  (Social Planner), en **brouillon de campagne e-mail**, en image de **page de funnel** ou simplement sous forme de lien.
* Les mêmes exports sont disponibles pour les agents (`ghl_canvas_export`) et sous forme de liens
  (`GET /api/canvas/:id/export?format=png&frame_id=…`).

<a id="ai"></a>
## IA

* **Faire dessiner l'IA** (`K` sur le board, ou depuis la liste des boards) : décrivez en une phrase un logigramme, une carte mentale, un organigramme,
  un diagramme ou un wireframe. Le résultat est un dessin normal et modifiable (nœuds, flèches liées,
  groupes en cadres), placé dans une zone libre. Avec une sélection, son texte sert de contexte.
* **Expliquer la sélection :** rédige un court résumé de la sélection dans une note à côté.
* **Transformer en tâches :** déduit des tâches de la sélection et les dispose en cartes de tâche en direct.
* **Remettre en ordre:** organise les formes reliées (arbre, flux ou grille) sans aucun appel à l'IA.

Ces fonctions utilisent la connexion IA du sous-compte (*Paramètres → IA*, usage « Canvas ») et comptent dans la
limite mensuelle d'IA. Sans connexion, les boutons renvoient une erreur claire ; tout le reste fonctionne.

<a id="agents-and-mcp"></a>
## Agents et MCP

Chaque board est une API : les agents travaillent donc sur les mêmes objets que ceux que voient les personnes. Les modifications apparaissent **en direct** chez
toutes les personnes qui regardent, avec un **curseur d'agent étiqueté** (le nom de la clé ou « Agent IA (pour le compte de …) »).
Cliquer sur une personne (ou un agent) dans l'en-tête permet de la **suivre** : votre vue reste centrée sur son curseur jusqu'à ce que vous fassiez défiler,
zoomiez ou appuyiez sur ✕. *Équipe en ligne → Afficher les curseurs des autres : désactivé* masque les curseurs des autres et cesse d'envoyer le vôtre
([Collaboration en direct](collaboration.md)).

| Outil | Ce qu'il fait |
| --- | --- |
| `ghl_canvas_list` | Les boards d'un sous-compte, avec le nombre d'éléments, la dernière modification et qui regarde |
| `ghl_canvas_create` | Nouveau board : vide, à partir d'un modèle, de Mermaid ou avec des éléments |
| `ghl_canvas_get` | Les éléments en JSON, un **plan textuel** (cadres, contenus, flèches de → vers) et/ou une image SVG |
| `ghl_canvas_add_elements` | Beaucoup d'éléments à la fois ; les flèches relient avec `from`/`to` ; `ref` donne des noms, `at` place à côté de quelque chose, `in` met dans un cadre, `layout` organise |
| `ghl_canvas_update_elements` | Modifie des champs ; `base_version` signale les conflits, `strict` refuse les écritures périmées |
| `ghl_canvas_delete_elements` | Supprime (les cadres emportent leur contenu) |
| `ghl_canvas_layout` | Disposition automatique : arbre, flux, carte mentale, radiale, grille ; pour des éléments existants ou un nouveau graphe |
| `ghl_canvas_from_mermaid` | Logigramme, carte mentale ou diagramme de séquence Mermaid en éléments modifiables |
| `ghl_canvas_export` | PNG / SVG / PDF vers la médiathèque, renvoie l'URL |
| `ghl_canvas_comment` | Commente un élément ou un point ; `@Nom` envoie une notification |

L'**Agent HyperLevel** (Ctrl/⌘ + J) propose ces outils automatiquement (groupe « Canvas ») ; quand un board est ouvert,
il sait lequel. Essayez : *« Dessine sur ce board le parcours client de notre formation en ligne »*, *« Crée une tâche pour chaque
note ici »*, *« Exporte le cadre ‘Mobile’ en PNG et crée avec lui un brouillon de publication »*.
Claude, ChatGPT et Codex utilisent les mêmes outils via `/mcp`. Les résultats des outils contiennent un `link` vers le board
(`/app/canvas/<id>?focus=<ids>` l'ouvre en zoomant sur ce qui vient d'être dessiné).

<a id="the-scene-model"></a>
## Le modèle de scène

Un board est une liste à plat d'éléments aux identifiants stables ; les coordonnées sont des unités de board (1 unité = 1 px à 100 %),
`x`/`y` désigne le coin supérieur gauche, `y` augmente vers le bas. Du JSON pur : c'est ce que l'API enregistre et ce que les agents lisent.

```json
{ "id": "a1", "type": "rect", "x": 0, "y": 0, "w": 160, "h": 90, "text": "Prüfen", "fill": "#a5d8ff", "sketch": true }
{ "id": "a2", "type": "arrow", "start": { "id": "a1" }, "end": { "id": "b7" }, "route": "elbow", "text": "ok" }
```

Types : `rect`, `ellipse`, `diamond`, `line`, `arrow`, `draw` (crayon), `text`, `sticky`, `frame`, `image`,
`icon`, `table`, `chart`, `card`. Champs communs : `x y w h angle z`, `stroke fill strokeWidth strokeStyle
(solid|dashed|dotted) fillStyle opacity radius sketch`, texte (`text fontSize font bold italic align valign
color`), structure (`groupIds frameId locked hidden name link meta`). Champs propres à un type : `points`, `start`/`end`
(liaisons), `route`, `startHead`/`endHead` (lignes), `preset` (cadres), `src` (images : uniquement des fichiers de la médiathèque), `icon`, `cells`/`header` (tableaux), `chart`, `card {kind,id}`. Chaque champ est validé et borné à
l'écriture ; les champs inconnus sont ignorés et `null` retire un champ facultatif. Le serveur attribue `version` et `seed`.

Limites : 5 000 éléments par board, 1 000 opérations par requête, 10 000 caractères de texte, 4 000 points par
trait, 400 cellules de tableau, 200 valeurs de graphique, 8 Mo par image.

## API

Toutes les routes relèvent du domaine `canvas` ; `X-Location-Id` (ou `?locationId=`) choisit le sous-compte, comme
partout ailleurs. Détail des accès : responsable > modification > lecture ; voir plus haut.

| Méthode | Chemin | |
| --- | --- | --- |
| GET / POST | `/api/canvas` | Lister les boards (+ @mentions non lues) / créer (`name`, `template`, `mermaid`, `elements`, `team_access`, `settings`) |
| GET | `/api/canvas/templates` · `/mentions` · `/media` | Liste des modèles · commentaires ouverts qui me mentionnent · images de la médiathèque |
| GET / PATCH / DELETE | `/api/canvas/:id` | Lire (`?outline=1&svg=1`) / renommer, réglages, `team_access` / supprimer |
| POST | `/api/canvas/:id/duplicate` | Copier un board |
| POST | `/api/canvas/:id/ops` | `{clientId?, strict?, ops: [{op: add\|update\|delete, …}]}` : versions par élément, fusion par champ, résultats par opération (`ok`, `conflict`, `rejected`, `locked`, `deleted`, `missing`, `error`) |
| POST | `/api/canvas/:id/elements` | Création pensée pour les agents : `refs`, `at`, `in`, `from`/`to`, `layout`, `origin` |
| GET | `/api/canvas/:id/changes?since=<seq>` | Rattraper le retard après une reconnexion |
| GET | `/api/canvas/:id/stream?clientId=` | **SSE** : `hello`, `ops`, `presence`, `leave`, `comment`, `board`, `reload`, `deleted`, `bye` (le flux d'une personne se termine avec sa session (fermée, révoquée, expirée) ou avec son accès au board ; le flux d'une clé ou d'une connexion MCP se termine quand la clé est supprimée ou la connexion coupée). Board complet (200 spectateurs) : 503 à la place d'un flux |
| POST | `/api/canvas/:id/presence` | Curseur/sélection (`clientId`, `x`, `y`, `sel`) |
| POST | `/api/canvas/:id/template` · `/mermaid` · `/layout` | Insérer un modèle / du texte Mermaid / disposition automatique |
| POST | `/api/canvas/:id/cards` | Résoudre des cartes en direct (`refs: [{kind,id}]`) avec les droits de l'appelant |
| GET | `/api/canvas/:id/svg` · `/export?format=png\|svg\|pdf` | Rendu (`frame_id`, `ids`, `scale`, `theme`, `transparent`, `pages=frames`) |
| POST | `/api/canvas/:id/export` | La même chose, enregistrée dans la médiathèque (renvoie `src`, `url`, `id`) |
| POST | `/api/canvas/:id/media` | Envoyer une image (URL `data:`, PNG/JPEG/GIF/WebP, ≤ 8 Mo, contenu vérifié) |
| GET / PUT | `/api/canvas/:id/people` · `/members` | Qui peut voir le board / définir le rôle d'une personne (responsable) |
| GET / POST / DELETE | `/api/canvas/:id/shares[/:sid]` | Liens publics (responsable) |
| GET / POST | `/api/canvas/:id/snapshots[/:sid/restore\|svg]` · DELETE `…/:sid` | Versions |
| GET / POST / PATCH / DELETE | `/api/canvas/:id/comments[/:cid]` | Commentaires avec `element_id`, `x`/`y`, `parent_id`, `mentions` |
| POST | `/api/canvas/:id/convert` | Notes → tâches/opportunités (`element_ids`, `to`, …) |
| POST | `/api/canvas/:id/workflow-diagram` · `/workflow-draft` · `/funnel-pages` | Workflow → diagramme, logigramme → brouillon de workflow, cadres → pages de funnel |
| POST | `/api/canvas/:id/ai` | `{mode: draw\|explain\|tasks\|tidy, prompt, kind, ids}` |
| GET | `/canvas/s/<token>` · `/api/public/canvas/<token>` | Page publique en lecture seule et son JSON (sans connexion) |
| GET | `/api/mobile/canvases` · `/api/mobile/canvases/:id/svg` | Pour l'application Android : les boards de tous les sous-comptes visibles, rendus en SVG |

**Accès simultanés :** chaque élément a une `version`. Les modifications sont fusionnées champ par champ (la dernière écriture de chaque champ l'emporte),
`baseVersion` transforme une course perdue en un résultat `conflict` avec l'élément fusionné, et `strict: true` fait que le
serveur refuse les écritures périmées. Les éléments supprimés laissent une pierre tombale, de sorte qu'une mise à jour tardive ne les ressuscite pas ;
seul un `add` (annulation) le fait.

<a id="security"></a>
## Sécurité

* Le texte n'est **jamais** émis comme du balisage : le SVG et le PDF sont construits uniquement à partir de valeurs échappées ; les liens sont limités
  à `http(s)://` et `/app/…` ; les images, à la seule médiathèque (`/uploads/<file>`), et les points d'accès SVG
  envoient une `Content-Security-Policy` stricte.
* Chaque route filtre par sous-compte ; les boards, commentaires, liens et versions des autres sous-comptes sont
  invisibles (cela fait partie des tests d'isolation des clients). Les cartes en direct utilisent les droits de l'appelant sur chaque domaine.
* Les liens publics sont des jetons impossibles à deviner (seul le SHA-256 est enregistré), révocables, en lecture seule, et masquent les
  données CRM en direct ; la page ne charge aucune ressource tierce et porte une `Content-Security-Policy` stricte.
* Les agents sont limités au sous-compte et aux droits de la clé ou de l'utilisateur ; les modifications apparaissent dans le journal d'audit
  (`canvas.edit`, au plus une ligne par personne et par board toutes les 10 minutes pendant la modification).

<a id="phones-tablets-and-the-android-app"></a>
## Téléphones, tablettes et application Android

L'éditeur est conçu pour le doigt et le stylet : un doigt dessine (avec un outil) ou fait défiler (avec l'outil de sélection), deux
doigts font défiler et zoomer, un appui long ouvre le menu contextuel, les panneaux deviennent des feuilles en bas d'écran et la barre d'outils une
barre défilante. Dans l'application Android, il s'exécute dans la WebView de l'application comme le reste de l'application web (`/app/canvas`
s'y ouvre). Pour des listes et des aperçus natifs, l'API de l'application propose `GET /api/mobile/canvases` (tous les boards des
sous-comptes visibles, avec `access`, `web_url`, `svg_url`) et `GET /api/mobile/canvases/:id/svg` (une image
rendue du board, `?theme=dark`, `?max=<px>`), avec le jeton de l'appareil et les droits de l'utilisateur.
