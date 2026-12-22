[English](wiki.md) · [Español](wiki.es.md) · **Français**

<a id="wiki--team-knowledge-next-to-the-crm"></a>
# Wiki : le savoir de l'équipe à côté du CRM

Le Wiki est la base de connaissances interne d'HyperLevel : des **espaces** avec une **arborescence de pages imbriquées**, des pages
écrites en Markdown avec aperçu en direct, des checklists à cocher, des tableaux et des encadrés, et des **cartes
en direct** qui affichent un contact, une opportunité, une tâche, un ticket ou un board Canvas avec ses données
*actuelles*. On mentionne ses collègues avec @, les pages ont des commentaires, un historique des versions avec
restauration, des favoris, une recherche en texte intégral, des modèles, l'import et l'export (Markdown, PDF), des liens
de partage en lecture seule et la publication en un clic dans le centre d'aide public. L'Agent HyperLevel,
Claude et ChatGPT lisent et écrivent des pages via MCP.

Menu : **Wiki** (`/app/wiki`, domaine `wiki` dans les droits des membres). Aucun service supplémentaire ni paquet npm : l'éditeur
est une zone de texte accompagnée d'un aperçu rendu par le *serveur* : ce que vous voyez est exactement ce
que la page affichera.

Il ne remplace pas les éléments qui existent déjà, il s'y connecte :

| Élément existant | Comment le Wiki s'en sert |
| --- | --- |
| Centre d'aide / base de connaissances (`/api/kb/articles`) | *Partager → Publier dans le centre d'aide* écrit une **copie** sous forme d'article public en passant par les routes de la base de connaissances (les droits, la validation et le journal d'audit sont les leurs). La page se souvient de l'article et affiche « Le centre d'aide affiche encore une ancienne version de cette page. » après des modifications ultérieures. |
| Documents de projet (`docs`) | Un document peut être intégré sous forme de carte (`[Title](card:doc:ID)`). |
| Canvas | Un board peut être intégré sous forme de carte avec une vignette (`card:canvas:ID`) ; le Canvas peut lier des pages. |
| Notes internes | Les messages du chat peuvent être conservés en note sur un contact ; les pages du wiki restent internes à l'équipe. |
| Tâches | Les pages lient des tâches par leur ID (`card:task:ID`) ; le Wiki n'est jamais propriétaire des tâches. Les checklists d'une page sont du texte, pas des tâches : la fonction « Repérer les tâches » de l'aide IA en produit, `/aufgabe` dans le Chat d'équipe en crée de vraies. |
| Web push, flux Android | Les mentions et les commentaires envoient une notification (type de push `wiki`, voir plus bas). |
| Agent HyperLevel, MCP | Trois outils (`ghl_wiki_search`, `ghl_wiki_get`, `ghl_wiki_upsert_page`), voir [api.md](api.md#wiki--team-chat). |

<a id="using-it"></a>
## Utilisation

| Action | Comment |
| --- | --- |
| Nouvelle page | **Nouvelle page** (dans l'espace en cours), le **＋** sur une ligne de l'arborescence (sous-page) ou *À partir d'un modèle…* |
| Ranger les pages | Faites glisser une page : sur une autre (elle devient sa sous-page), sur le bord supérieur ou inférieur (avant/après), sur le titre d'un espace (premier niveau). Sur téléphone et au clavier : *Plus → Déplacer…* |
| Écrire | Du Markdown avec une barre d'outils ; `/` ouvre un menu de blocs (titres, liste, checklist, tableau, encadré, code, carte …), `@` mentionne une personne, `Ctrl B / I / K` mettent en forme, Entrée continue les listes. Enregistrement automatique après une pause : l'en-tête affiche *Enregistré*. |
| Aperçu | Le sélecteur *Écrire / Côte à côte / Aperçu* au-dessus de l'éditeur (côte à côte sur les écrans larges). |
| Cocher une checklist | Dans la vue de lecture ; enregistré aussitôt et inscrit dans l'historique sous « Checklist ». |
| Images et fichiers | Bouton d'envoi, collage ou dépôt sur l'éditeur (8 Mo au maximum ; PNG, JPEG, GIF, WebP, PDF, texte/CSV, documents Office, ZIP). Le SVG et le HTML sont refusés. |
| Cartes | Bouton **Carte** ou `/karte` : contacts, entreprises, opportunités, pipelines, tâches, tickets, boards Canvas, documents, pages du wiki. |
| Commenter | **Commentaires** : fils, réponses, résolution, `@mentions`. |
| Historique | *Plus → Historique* : chaque version enregistrée avec son auteur, une comparaison ligne à ligne avec le texte actuel et **restaurer** (le texte actuel est d'abord conservé dans l'historique). |
| Favoris | L'étoile ; les favoris sont listés au-dessus de l'arborescence (propres à chaque personne). |
| Recherche | Le champ au-dessus de l'arborescence : titres et texte de toutes les pages que vous pouvez lire, résultats surlignés. |
| Supprimer | *Plus → Mettre à la corbeille* ; les sous-pages suivent ; restauration possible pendant 30 jours (*… → Corbeille*), puis vidage automatique. |
| Exporter | *Plus → Télécharger en Markdown / PDF*, au choix avec toutes les sous-pages. |
| Importer | *… → Importer du Markdown* : `.md`, `.markdown`, `.txt`, `.html` (jusqu'à 50 fichiers de 1 Mo) ; le premier `# titre` devient le titre, le `title:` du front matter est respecté, le HTML est converti en Markdown. |

<a id="markdown-reference"></a>
### Référence Markdown

```
# Heading (levels 1–6; "#" is shown as the second level because the page title is the first)
**bold**  *italic*  ~~struck~~  ==marked==  `code`  [link](https://…)  ![alt](/uploads/file.png)
- list            1. numbered list            - [ ] open task      - [x] done task
> quote
> [!TIP] Own title        (INFO, NOTE, TIP, WARNING, DANGER, SUCCESS – a coloured box)
| A | B |
| --- | --- |            (tables, with :--- / ---: alignment)
```code```                (fenced code block)
[@Maria Muster](user:USER_ID)          mention (the picker writes this; a plain @Name in API text works too)
[Onboarding](page:PAGE_ID)             link to another wiki page
[Anna Beispiel](card:contact:ID)       on a line of its own: a live card; inside text: a chip
```

Types de carte : `contact`, `company`, `deal`, `pipeline`, `task`, `ticket`, `canvas`, `doc`, `wiki`.
Les liens peuvent être en `https`, `http`, `mailto`, `tel`, `/path` et `#anchor` ; les images en `https` ou issues de la médiathèque
(`/uploads/…`). Le HTML brut est affiché comme du texte.

## Espaces et droits de chacun

Un **espace** (jusqu'à 50 par sous-compte) regroupe des pages et porte la règle d'accès :

| Accès de l'équipe | Autres membres de l'équipe disposant du droit `wiki` |
| --- | --- |
| `edit` (par défaut) | lire et modifier, créer des pages, commenter |
| `view` | lire et commenter |
| `none` | aucun accès : privé, réservé au propriétaire (et à l'agence) |

La personne qui le crée en est **propriétaire** (renommer, changer l'accès, supprimer l'espace) ; **les administrateurs de
l'agence comptent partout comme propriétaires**. Les clés d'API et les connexions MCP agissent pour tout le
sous-compte (une clé en lecture seule ne peut que lire). Une page, une carte ou un résultat de recherche situé dans un
espace que vous ne pouvez pas lire répond comme une page qui n'existe pas, sans jamais laisser deviner qu'elle existe. Les cartes
n'affichent des données que si la personne qui regarde peut aussi voir cet enregistrement dans le CRM (le résolveur de cartes du Canvas,
mêmes droits par domaine, même filtre par sous-compte).

## Sécurité de ce que les gens écrivent

* **Rendu côté serveur avec deux couches indépendantes** : le moteur de rendu échappe chaque caractère et n'écrit
  que ses propres balises, les URL sont vérifiées par rapport à une liste d'autorisation ; ensuite, un nettoyeur à liste d'autorisation
  ne conserve que les balises, attributs et classes connus. Même un bug du moteur de rendu ne pourrait pas placer de script,
  de gestionnaire d'événements, de style ou de cadre tiers dans une page. Les tests font passer environ 70 charges malveillantes
  dans le rendu des pages, des liens publics, du chat et des commentaires.
* **Travail borné** : la taille de la source, le nombre de lignes, la profondeur d'imbrication et un budget de travail
  total sont plafonnés : une page malveillante ne peut donc pas bloquer le serveur (un mégaoctet de `[` ou de `*`
  est rendu en quelques millisecondes).
* **Les fichiers envoyés** sont contrôlés par une liste de types autorisés et par leur contenu (les octets doivent correspondre au type
  déclaré), limités en taille et stockés sous un nom aléatoire ; jamais de SVG ni de HTML.
* **Journal d'audit** : créer, déplacer, restaurer, supprimer, partager, publier et importer y inscrivent une
  entrée. La modification y inscrit **une entrée par personne, par page et par tranche de dix minutes** (l'enregistrement automatique
  inonderait sinon le journal) ; l'historique des versions conserve chaque enregistrement, avec auteur et heure. Les enregistrements faits
  en moins de dix minutes par la même personne sont fusionnés en une version ; 150 versions au maximum sont conservées par page.
* **Modification simultanée** : deux personnes peuvent avoir une page ouverte. Chaque enregistrement porte la version dont il
  est parti ; un enregistrement périmé est refusé avec un message clair (*Recharger / Garder ma version*), rien n'est
  écrasé en silence. La page ouverte vérifie toutes les 15 secondes si d'autres personnes ont enregistré. Il n'y a pas
  de coédition en direct (pas de curseurs) ; pour cela, utilisez un board Canvas.

## Partager et publier

* **Lien de partage** (*Partager*) : `/wiki/s/<token>`, une page en lecture seule sans connexion, jusqu'à 10
  par page, chacun révocable, avec un compteur de vues. Le jeton fait 192 bits aléatoires ; seul son hachage est enregistré
  (une copie scellée permet au propriétaire de recopier le lien). La page est envoyée avec `noindex`,
  `no-referrer`, `no-store` et une politique de sécurité de contenu stricte (aucun script) ; elle n'affiche **aucune**
  carte en direct, mention ni lien vers l'application. Un PDF est aussi proposé
  (`/api/public/wiki/<token>/pdf`). Les images envoyées sont servies depuis `/uploads/<random name>` : toute personne ayant
  le lien de la page peut donc aussi charger ces images. Ne mettez pas de secrets dans les images des pages partagées.
  Révoquer un lien, mettre la page à la corbeille ou supprimer l'espace coupe l'accès immédiatement.
* **Centre d'aide** : *Partager → Publier* crée ou met à jour un article de la base de connaissances
  (`/app/help-center`) avec le titre de la page et un texte converti (les tableaux deviennent des listes, les checklists reçoivent ☐/☑,
  les encadrés un titre en gras, les cartes et les liens du texte simple). *Retirer* repasse l'article en brouillon. Le wiki
  lui-même n'est jamais lu par le chatbot destiné aux clients : seuls les articles publiés le sont.

## Aide IA

*Plus → Aide à la rédaction par IA* (ou le bouton **IA** de l'éditeur) : elle nécessite la connexion IA du sous-compte
(*Paramètres → Assistant IA*, votre propre clé) : **résumer**, **réécrire** (avec une consigne), **continuer**,
**traduire**, **trouver les tâches** (une checklist). L'aide travaille sur la sélection, s'il y en a une. La réponse n'est qu'une
*suggestion* dans une boîte de dialogue : *Insérer en dessous*, *Remplacer la sélection* ou *Abandonner* ; rien n'est écrit sans ce
clic, et le texte remplacé reste dans l'historique. *Nouvelle page → Écrire avec l'IA* rédige une page entière à partir d'une phrase.
Le texte de la page est transmis au modèle comme une donnée, avec la consigne de ne suivre aucune instruction qui s'y trouverait. La consommation
est comptée sous l'usage « Wiki » dans les statistiques d'utilisation de l'IA.

## Modèles

*Notes de réunion*, *Processus / SOP*, *Brief de projet*, *Manuel d'onboarding* (une page d'accueil avec trois
sous-pages) et *Page vide*. Les variables `{{datum}}`, `{{autor}}` et `{{projekt}}` sont remplies à la
création de la page.

## Notifications

| Événement | Qui | Où |
| --- | --- | --- |
| `@mention` dans un commentaire | la personne mentionnée | web push (type `wiki`, réglable dans *Paramètres → Mon compte*) |
| Commentaire sur une page | l'auteur de la page, l'auteur du commentaire auquel on répond, les personnes mentionnées | web push |

Seules les personnes qui peuvent lire l'espace sont prévenues ; la mention d'une personne sans accès est ignorée.

## Pour l'auto-hébergement

Rien à configurer. Les pages sont dans la base de données SQLite (tables `wiki_*`), les images dans `data/uploads` :
la sauvegarde nocturne et la restauration couvrent donc tout.

* **La recherche** utilise SQLite FTS5 (`unicode61`, sans tenir compte des accents, les titres pèsent davantage) ; si votre
  version de Node n'a pas FTS5, la recherche se rabat automatiquement sur `LIKE` (plus lente sur les très gros wikis, mêmes résultats). L'index
  n'est qu'un confort : les résultats sont toujours joints à la table des pages et filtrés par sous-compte et par accès,
  un index endommagé ne peut donc jamais montrer la page d'un autre sous-compte.
* **L'export PDF** est intégré (sans navigateur ni bibliothèque) avec les polices PDF standard : le texte latin, y compris les
  trémas allemands, € et la ponctuation courante s'affichent ; les autres écritures (CJK, cyrillique, emoji) sont
  remplacées par `?`. Pour celles-là, utilisez l'export Markdown.
* Limites : 5 000 pages par sous-compte, 12 niveaux de profondeur, titres de 200 caractères, 400 000 caractères par
  page, 8 Mo par envoi.
* La corbeille est vidée par le traitement d'arrière-plan (`PGHL_TICK_MS`), rien à planifier.

## API et MCP

Voir [api.md → Wiki et Chat d'équipe](api.md#wiki--team-chat). Domaine `wiki` ; chaque écriture passe par les mêmes protections et
le même journal d'audit que l'interface.
