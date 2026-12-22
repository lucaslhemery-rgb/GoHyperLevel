[English](werkstatt.md) · [Español](werkstatt.es.md) · **Français**

<a id="werkstatt-plugins-and-marktplatz"></a>
# Atelier, plugins et Marketplace

Les suggestions envoyées par les utilisateurs sont construites par des agents IA : d'abord pour la seule personne (ou le seul
sous-compte) qui les a proposées, puis, si le résultat est bon, pour tout le monde.

```
Wunsch ──► Werkstatt ──► private plugin ──► Sub-Account ──► Agentur-weit ──► Marktplatz ──► core feature
 (wish)    plan, consent,   only the author   one sub-account   all sub-accounts  install per      "im Kern
           approval, build  sees it           (team)            (admin)           sub-account     enthalten"
```

- L'**Atelier** (`/app/werkstatt`) est l'endroit où une suggestion est construite : *Faire construire* sur une suggestion (ou sur l'écran de fin de
  « Nouvelle proposition ») amène l'IA à proposer un plan, le demandeur le confirme, et la construction s'exécute avec un journal, un suivi des coûts et
  un budget mensuel par sous-compte.
- Le **Marketplace** (`/app/marktplatz`) est l'endroit où l'on découvre et installe les plugins, avec des catégories, une recherche,
  des captures d'écran, des notes, le nombre d'installations, des écrans de consentement, les mises à jour et la désinstallation.
- Les **plugins** sont de petites applications exécutées dans un bac à sable : une page de menu, un panneau sur la page du contact ou de l'opportunité, un widget de tableau de bord,
  une action de workflow ou une tâche planifiée.

Les deux noms sont définis dans une seule constante, [`server/services/werkstatt/names.ts`](../server/services/werkstatt/names.ts) ; renommez-les
à cet endroit et les messages du serveur ainsi que l'application web suivent. L'interface est écrite en allemand ; cette page est en français.

- [Captures d'écran](#screenshots)
- [Architecture](#architecture)
- [Règles, validation et budget](#policy-approval-and-budget)
- [Contrôle du modèle et niveau de réflexion](#model-gate-and-denkstufe)
- [Filet de sécurité](#filet-de-sécurité)
- [Dans le chat de l'agent](#in-the-agent-chat)
- [Licence : noyau AGPL et Pro](#license-agpl-core-and-pro)
- [Modèle de sécurité](#security-model)
- [Écrire un plugin à la main](#writing-a-plugin-by-hand)
- [Marketplace](#marktplatz)
- [Niveau 3 : fonctionnalités du noyau et feature flags](#stage-3-core-features-and-feature-flags)
- [Outils MCP et agent](#mcp-tools-and-the-agent)
- [Configuration](#configuration)
- [Essai en conditions réelles (smoke test)](#live-smoke-test)
- [Tester l'Atelier](#so-testest-du-die-werkstatt) (guide des testeurs en allemand)

<a id="screenshots"></a>
## Captures d'écran

| | Clair | Sombre | Téléphone |
| --- | --- | --- | --- |
| Le plan de construction (ce qui est créé, autorisations, coût) | [![Plan](assets/werkstatt-plan.png)](assets/werkstatt-plan.png) | [![Plan, sombre](assets/werkstatt-plan-dark.png)](assets/werkstatt-plan-dark.png) | [![Plan, téléphone](assets/werkstatt-plan-phone.png)](assets/werkstatt-plan-phone.png) |
| Un plugin en fonctionnement (Deal-Ampel, iframe en bac à sable) | [![Plugin](assets/werkstatt-plugin.png)](assets/werkstatt-plugin.png) | [![Plugin, sombre](assets/werkstatt-plugin-dark.png)](assets/werkstatt-plugin-dark.png) | [![Plugin, téléphone](assets/werkstatt-plugin-phone.png)](assets/werkstatt-plugin-phone.png) |
| Le Marketplace | [![Marketplace](assets/marktplatz.png)](assets/marktplatz.png) | [![Marketplace, sombre](assets/marktplatz-dark.png)](assets/marktplatz-dark.png) | [![Marketplace, téléphone](assets/marktplatz-phone.png)](assets/marktplatz-phone.png) |

Le filet de sécurité et le chat de l'agent (réalisés avec `scripts/werkstatt-safety-screenshots.ts`, IA scénarisée, données de démonstration fictives) :

| | Clair | Sombre | Téléphone |
| --- | --- | --- | --- |
| Chat de l'agent : le plan sous forme de carte, confirmé avec le bouton de la personne elle-même | [![Plan dans le chat](assets/werkstatt-chat-plan.png)](assets/werkstatt-chat-plan.png) | [![Plan dans le chat, sombre](assets/werkstatt-chat-plan-dark.png)](assets/werkstatt-chat-plan-dark.png) | [![Plan dans le chat, téléphone](assets/werkstatt-chat-plan-phone.png)](assets/werkstatt-chat-plan-phone.png) |
| Chat de l'agent : terminé, avec l'aperçu en bac à sable, Ouvrir / Faire modifier / Abandonner | [![Chat terminé](assets/werkstatt-chat-done.png)](assets/werkstatt-chat-done.png) | [![Chat terminé, sombre](assets/werkstatt-chat-done-dark.png)](assets/werkstatt-chat-done-dark.png) | [![Chat terminé, téléphone](assets/werkstatt-chat-done-phone.png)](assets/werkstatt-chat-done-phone.png) |
| Chat de l'agent : « rendez les cartes plus marquées » → version 2 avec le résumé des différences | [![Modification dans le chat](assets/werkstatt-chat-change.png)](assets/werkstatt-chat-change.png) | [![Modification dans le chat, sombre](assets/werkstatt-chat-change-dark.png)](assets/werkstatt-chat-change-dark.png) | [![Modification dans le chat, téléphone](assets/werkstatt-chat-change-phone.png)](assets/werkstatt-chat-change-phone.png) |
| Boîte de publication : vérification et second avis, côte à côte | [![Publier](assets/werkstatt-publish.png)](assets/werkstatt-publish.png) | [![Publier, sombre](assets/werkstatt-publish-dark.png)](assets/werkstatt-publish-dark.png) | [![Publier, téléphone](assets/werkstatt-publish-phone.png)](assets/werkstatt-publish-phone.png) |
| Versions avec leurs sceaux et le diff | [![Versions](assets/werkstatt-versions.png)](assets/werkstatt-versions.png) | [![Versions, sombre](assets/werkstatt-versions-dark.png)](assets/werkstatt-versions-dark.png) | [![Versions, téléphone](assets/werkstatt-versions-phone.png)](assets/werkstatt-versions-phone.png) |
| Le contrôle du modèle dit non (un modèle d'usage courant est connecté) | [![Contrôle du modèle](assets/werkstatt-model-gate.png)](assets/werkstatt-model-gate.png) | [![Contrôle du modèle, sombre](assets/werkstatt-model-gate-dark.png)](assets/werkstatt-model-gate-dark.png) | [![Contrôle du modèle, téléphone](assets/werkstatt-model-gate-phone.png)](assets/werkstatt-model-gate-phone.png) |
| Règles : modèle minimal | [![Règles sur les modèles](assets/werkstatt-model-policy.png)](assets/werkstatt-model-policy.png) | [![Règles sur les modèles, sombre](assets/werkstatt-model-policy-dark.png)](assets/werkstatt-model-policy-dark.png) | [![Règles sur les modèles, téléphone](assets/werkstatt-model-policy-phone.png)](assets/werkstatt-model-policy-phone.png) |
| Fournisseurs IA → Niveau de réflexion | [![Niveau de réflexion](assets/ai-effort.png)](assets/ai-effort.png) | [![Niveau de réflexion, sombre](assets/ai-effort-dark.png)](assets/ai-effort-dark.png) | [![Niveau de réflexion, téléphone](assets/ai-effort-phone.png)](assets/ai-effort-phone.png) |

La page de détail d'un plugin avec l'aperçu en direct ([image](assets/marktplatz-detail.png)), une demande terminée avec son journal
([image](assets/werkstatt-build-done.png)) et l'écran des règles ([image](assets/werkstatt-policy.png)). Ces images sont produites
à partir d'une instance de démonstration fictive par `scripts/werkstatt-screenshots.ts` (IA scénarisée, sans clés ; voir
[Configuration](#configuration)).

<a id="architecture"></a>
## Architecture

Tout forme un ensemble de modules à part ; rien n'a été ajouté aux modules de fonctionnalités existants, hormis de petits hooks
(`app.services`, une liste de gardes, le registre des actions de workflow).

| Module | Rôle |
| --- | --- |
| `modules/werkstatt.ts` | Constructions : analyse → plan → consentement → (validation) → construction, journal, progression, coût, notes dans l'application, règles, essai à blanc |
| `modules/plugins.ts` | Magasin de plugins (versions, installations, portées de déploiement), la route du pont, les routes d'interface isolée, l'action de workflow `plugin_action`, le planificateur de tâches, export/import |
| `modules/marktplatz.ts` | Catalogue, installation avec consentement, mises à jour, avis, captures d'écran, vérification de sécurité par IA et publication |
| `modules/werkstatt-core.ts` | Niveau 3 : spécification + issue GitHub pour un agent de code, suivi de l'état, « intégré au produit » |
| `modules/werkstatt-tools.ts` | Outils MCP et indication pour l'agent |
| `modules/flags.ts` | `app.services.flags.enabled(name, { locationId, userId })` et l'écran d'administration |
| `modules/ai-effort.ts` | Réglages du niveau de réflexion (défaut de l'agence, par capacité, par sous-compte) pour `aiRun` et le chat de l'agent |
| `modules/license.ts` | `app.services.license.has('pro')` : un bouchon qui répond oui tant qu'il n'existe pas de système de licences |
| `services/werkstatt/*` | Logique pure : manifeste, contrôles statiques, pont, exécuteur du bac à sable, étapes déclaratives, prompts de génération, règles, santé, contrôle du modèle (`modelgate.ts`, `models.ts`), signature (`signing.ts`, `trust.ts`), second avis, diff de versions et badges |
| `services/ai-effort.ts` | Quel niveau de réflexion un modèle accepte et ce que reçoit chaque fournisseur |
| `web/src/werkstatt/ChatCards.tsx` | Les cartes du chat de l'agent (plan, progression en direct, aperçu, diff) : un chunk chargé à la demande |

**Deux niveaux de construction.** L'IA (via `app.services.aiRun`, elle fonctionne donc avec Anthropic, OpenAI et toute
connexion compatible OpenAI, comme OpenRouter ; sortie structurée) décide pour chaque suggestion :

1. **Niveau 1 « Configuration »** : aucun code. Un plan de briques existantes, créées par l'API normale au nom de
   l'utilisateur demandeur, uniquement dans son sous-compte : workflows (en brouillon), champs personnalisés, objets personnalisés, propriétés,
   rapports, tableaux de bord, agents IA personnalisés (privés), modèles, formulaires, pipelines, tags. Tout peut être annulé.
2. **Niveau 2 « Mini-app »** : un plugin : manifeste + interface + logique serveur facultative. L'IA est traitée comme un auteur non fiable :
   sa sortie est analysée, validée, contrôlée statiquement et testée automatiquement dans le bac à sable ; les problèmes repartent vers le modèle
   (dans la limite des *Tours de correction* des règles, 2 par défaut) avant que la construction abandonne avec un message lisible. Le journal est conservé.

**La vie d'une demande :** `planning` → `planned` (le plan : ce qui est créé, autorisations, coût estimé) →
`awaiting_approval` (seulement si les règles l'exigent) → `building` → `done` | `failed` ; `cancelled`, `rejected` et `undone`
sont les autres issues. Pendant le travail, la construction affiche une ligne de progression avec les noms des étapes (« Étape 2 sur 3 : … »,
« Le plugin est retravaillé (essai 2 sur 3) ») ; la page interroge le serveur toutes les 1,5 s.

**Notifications.** Plan prêt, validation requise, validée/refusée, terminée/échouée : une entrée dans l'application (bandeau sur la
page Atelier, pastille sous l'élément de menu), une notification push et, pour les décisions que quelqu'un attend, un e-mail.
La demande de validation parvient à tous les administrateurs avec deux boutons push *Valider* / *Refuser* et deux liens dans l'e-mail
(`/app/werkstatt/<id>?loc=<sub-account>&action=approve|reject`). Les liens **ouvrent** seulement la demande avec son plan et
une boîte de confirmation : rien n'est jamais décidé par un lien ni par un appui sur un bouton de la notification elle-même.
Le type de push `werkstatt` peut être désactivé par utilisateur comme les autres types ; les e-mails respectent l'interrupteur « E-mail pour les réponses »
de *Bugs et suggestions*. Les demandes et les alarmes qui appartiennent à un sous-compte arrivent aussi dans le flux de notifications de
l'application mobile (`/api/mobile/feed`, type d'événement `werkstatt`) ; les versions de l'application qui ne connaissent pas ce type l'ignorent.

**Cycle de vie d'un plugin.** Un plugin a des versions (`1.0.0`, `1.0.1`, …) avec un journal des modifications ; la première est d'abord **privée**
(visible de son seul auteur). *Faire modifier* écrit une nouvelle version à partir des retours donnés dans le chat (l'estimation est affichée avant) ; les anciennes versions sont conservées
et peuvent être restaurées. Une version qui demande plus d'autorisations que la version active exige un nouveau consentement avant de
devenir active. Portées de déploiement : `private` → `location` (le sous-compte) → `agency` (tous les sous-comptes, administrateurs uniquement) →
`marketplace` (administrateurs uniquement, après la vérification de sécurité).

<a id="policy-approval-and-budget"></a>
## Règles, validation et budget

*Atelier → Règles* (administrateurs ; pour toute l'agence, stockées dans `agency_settings`). Les valeurs par défaut sont prudentes :

| Réglage | Par défaut | Signification |
| --- | --- | --- |
| Qui peut faire construire (`who`) | `admins` | `admins`, `team` (personnes ayant le droit « Paramètres ») ou `everyone` d'un sous-compte |
| Personnes / sous-comptes autorisés en plus (`allow_users`, `allow_locations`) | vide | Accorde seulement : ces personnes (ou tout le monde dans ces sous-comptes) peuvent construire même si `who` vaut `admins`. Ne restreint jamais un `who` plus large. |
| Validation (`approval`) | activée | Les constructions des personnes non administratrices attendent la validation d'un administrateur |
| Budget (`budget_usd`, `budgets`) | 5 $ par sous-compte et par mois | Tout le coût IA de l'Atelier (plans, constructions, modifications, vérifications, spécifications) compte ; une fois épuisé, rien de nouveau ne démarre. Un montant propre par sous-compte est possible. |
| Tours de correction (`repair_rounds`) | 2 | Nombre de fois où le modèle peut réparer une réponse inexploitable ou un contrôle en échec (0–4) |
| Logique serveur (`server_logic`) | `script` | `script` (bac à sable), `declarative` (étapes seulement) ou `off` |
| Hôtes externes (`allowed_hosts`) | aucun | Hôtes qu'un plugin peut déclarer pour les images/polices/scripts/connexions |
| Arrêt d'urgence (`kill`) | 10 erreurs en 10 min et ≥ 50 %, ou une moyenne de 8000 ms sur ≥ 10 appels | Voir [Arrêt d'urgence](#kill-switch) |
| Modèle minimal (`model_gate`) | activé, les quatre familles, versions plus récentes, niveau 1 avec le modèle normal | Voir [Contrôle du modèle](#model-gate-mindest-modell) |
| Second avis (`second_opinion`) | activé | Pro ; la publication attend un second avis quand un second modèle est connecté |
| Plugins signés (`trusted_keys`) | aucune | Clés publiques Ed25519 dont les paquets signés comptent comme « signés » (les clés HyperLevel sont intégrées) |
| Fonctionnalités du noyau (`core`) | - | Dépôt GitHub, agent (`@codex` / `@claude`), sous-compte qui détient le jeton GitHub |

Coûts : le plan affiche le modèle et une estimation (cas typique et pire cas avec les tours de correction) avant que le demandeur
confirme ; le coût réel de la construction (d'après la consommation déclarée par le fournisseur) est ajouté à la demande et au total du mois. La connexion IA
utilisée est celle que `aiRun` résout pour le sous-compte : le routage BYOK pour « Texte » (celui du sous-compte ou celui
de l'agence), sinon la clé Anthropic/OpenAI propre à l'assistant. **L'assistant IA doit être activé dans le
sous-compte** (Paramètres → Assistant IA) : quand il ne l'est pas, l'Atelier l'indique exactement.

<a id="model-gate-and-denkstufe"></a>
## Contrôle du modèle et niveau de réflexion

<a id="model-gate-mindest-modell"></a>
### Contrôle du modèle (modèle minimal)

Écrire du code et le juger ne vaut que ce que vaut le modèle derrière. L'Atelier ne travaille donc qu'avec un **modèle de pointe** :
*Atelier → Règles → Modèle minimal*. Quatre familles sont intégrées, comparées sans tenir compte de la casse, y compris derrière
un préfixe de fournisseur OpenRouter (`anthropic/claude-opus-5.5`) :

| Famille | Motifs |
| --- | --- |
| GPT-6 Sol | `gpt-6*sol*` |
| Astra | `*astra*` |
| Claude Opus 5.5 | `*opus-5-5*`, `*opus-5.5*` |
| Claude Fable 5.5 | `*fable-5-5*`, `*fable-5.5*` |

- **Les versions plus récentes de ces familles** (GPT-7 Sol, Claude Opus 5.6, Fable 6 …) comptent aussi (interrupteur, activé par défaut). Les versions
  sont comparées, pas devinées : `claude-opus-4-20250514` n'est pas plus récent.
- Les administrateurs peuvent désactiver les familles une à une et ajouter leurs **propres motifs** (`*my-model*` ; des globs avec au moins trois caractères
  fixes, donc pas de `*` passe-partout).
- **Le niveau 1 peut utiliser le modèle normal** (interrupteur, activé par défaut) : planifier et construire une configuration à partir de briques existantes
  (sans code) fonctionne avec ce qui est connecté. Un plan de mini-app établi avec un modèle plus faible est affiché avec le refus ; *Recréer
  le plan* le planifie de nouveau une fois un modèle de pointe connecté.
- Ce qui est contrôlé : l'écriture des plugins (`werkstatt_build`, aussi « Faire modifier »), la vérification de sécurité et le second avis,
  les spécifications du noyau et, avec le niveau 1 désactivé, le plan également. Le contrôle a lieu avant qu'un seul jeton ne soit dépensé,
  puis de nouveau au démarrage de la construction.
- Le refus est un message en clair avec un lien : « Pour l'Atelier, il vous faut un modèle de pointe (par ex. GPT-6 Sol, Astra,
  Claude Opus 5.5 ou Fable 5.5) ; le modèle réglé actuellement est « … ». Choisissez dans Paramètres → Fournisseurs IA, sous « Atelier »,
  un modèle adapté (`/app/settings/ai-providers`). » (les membres sont invités à s'adresser à un administrateur).

**Le modèle qui sert l'Atelier** correspond à une capacité de routage propre, dans *Paramètres → Fournisseurs IA → Quel modèle pour quel usage ?* :
**Atelier** (constructions, modifications, plans, spécifications ; à défaut **Texte**) et **Atelier : second avis** (le
second vérificateur, voir [Filet de sécurité](#filet-de-sécurité)). Dans les deux cas, un identifiant de modèle peut être saisi.

<a id="denkstufe-reasoning-effort"></a>
### Niveau de réflexion (effort de raisonnement)

*Paramètres → Fournisseurs IA → Niveau de réflexion* : l'effort de réflexion demandé aux modèles. Un **Niveau de réflexion (par défaut)**, intégré :
**maximal (`xhigh`)**, et un niveau facultatif par capacité : agent IA, Atelier (construction, modification, spécifications), Atelier
(vérification, second avis), textes IA rapides, résumés, agent téléphonique. Il se règle pour toute l'agence et, en option,
par sous-compte (la valeur propre du sous-compte l'emporte). Un niveau plus élevé coûte plus de jetons et prend plus de temps ; l'agent téléphonique et
les textes rapides se contentent généralement d'un niveau plus bas. **L'Atelier ne descend jamais sous « élevé »** : un réglage plus bas est relevé.

Ce que reçoit un fournisseur :

| Wire | Paramètre |
| --- | --- |
| Anthropic Messages | `output_config.effort` (famille Claude 5 ; Haiku n'en a pas) |
| OpenAI Responses | `reasoning.effort` (gpt-5, série o, gpt-6) |
| OpenAI-compatible Chat Completions (OpenAI, Azure, la couche de Gemini, Groq …) | `reasoning_effort` |
| OpenRouter | `reasoning: { effort }` |

Un modèle qui ne gère pas le niveau demandé reçoit **le plus élevé qu'il prend en charge**, et le journal de construction l'indique : *« IA : claude-sonnet-5-5
· niveau de réflexion élevé (xhigh → high, non pris en charge par le modèle) »*. Un modèle sans aucun réglage de raisonnement ne reçoit rien
dans les appels courants. Si un fournisseur refuse le niveau, un appel courant est répété une fois sans lui ; l'Atelier (qui
ne doit pas réfléchir moins en silence) échoue avec un message clair. Le modèle et le niveau de réflexion sont affichés sur chaque construction, sur chaque
version de plugin (rangée de badges) et dans l'essai à blanc. Voir `services/ai-effort.ts` pour le tableau des modèles.

## Filet de sécurité

Le filet de sécurité autour de ce que construisent les agents IA, de la première ligne jusqu'au Marketplace :

- **Avant l'exécution :** contrôles statiques, autotest dans le bac à sable avec **un essai par point d'entrée** (page, chaque panneau avec
  le contexte de son contact ou de son opportunité, chaque widget, chaque action et tâche) : un panneau qui plante fait échouer la version même si
  la page fonctionne.
- **Rangée de badges sur chaque version** (page du plugin → *Versions*) : statique ✓ · tests ✓ (avec « 3/3 points d'entrée ») ·
  vérification de sécurité réussie · second avis · signé / « non vérifié » · modèle et niveau de réflexion. Sous le journal des modifications, un
  résumé des différences indique ce qui a changé (nouvelles autorisations, points d'entrée, lignes de code d'interface et de serveur).
- **Avant le Marketplace :** la vérification de sécurité par IA (liste de contrôle, uniquement avec un modèle de pointe), puis, avec **Pro**, un **second avis**
  d'un modèle de pointe autorisé et *différent*. Il doit différer du modèle qui a écrit la version et de celui qui a fait la
  première vérification ; il répond à la même liste de contrôle de manière indépendante, et la boîte de publication montre les deux verdicts côte à côte
  avec leurs divergences. Un second avis négatif bloque la publication ; les remarques exigent la même confirmation explicite « lu ». Quand un second
  modèle est connecté (routage *Atelier : second avis*) et que les règles le demandent (par défaut), la publication attend cet avis.
- **Pendant l'exécution :** santé de chaque plugin (erreurs, **temps de réponse moyen**, utilisation), l'[arrêt d'urgence](#kill-switch) avec
  notification et retour en arrière en un clic.
- **Les propositions pour le noyau ne sont jamais déployées d'elles-mêmes.** *Proposer comme fonction native* se contente d'écrire une spécification et d'ouvrir une issue ; la pull
  request exige une CI au vert (typecheck, tests, build) et une relecture humaine, et la fonctionnalité démarre derrière un feature flag
  (`core.<slug>`, désactivé). L'issue le précise.

<a id="in-the-agent-chat"></a>
## Dans le chat de l'agent

L'agent HyperLevel mène tout le cycle de vie dans la conversation (*Realtime Feature Lifecycle*) :

1. **Une suggestion** (« J'aimerais avoir un feu tricolore qui montre quelles opportunités traînent depuis longtemps ») : l'agent consulte d'abord le Marketplace
   (`ghl_list_plugins`), puis appelle `ghl_build_from_wish` (planification seule : quelques centimes, rien n'est construit).
2. **Le plan sous forme de carte** dans le chat : ce qui est construit, les autorisations avec leur risque, le coût estimé, le modèle et le niveau de réflexion, ainsi que le
   message du contrôle du modèle si le modèle connecté est trop faible. La personne confirme avec le **bouton de la carte** (même
   route que dans l'Atelier, même consentement : la confirmation doit lister exactement les autorisations du plan). L'agent lui-même ne
   confirme jamais un plan, sauf si la personne dit « oui, construisez » dans le chat ; même alors, la confirmation par l'agent demande d'abord (classe
   *sensible*, aussi en « Autonome »).
3. **Progression en direct :** la même carte affiche les noms des étapes pendant la construction (interrogation périodique), « En attente de validation » quand les
   règles exigent l'accord d'un administrateur.
4. **Une carte d'aperçu :** le plugin terminé apparaît directement dans un cadre en bac à sable (`sandbox="allow-scripts"`, sans
   `allow-same-origin` ; panneaux en mode données d'exemple) avec ses sceaux et les boutons **Ouvrir**, **Faire modifier** (un champ
   de texte avec l'estimation du coût), **Version précédente** et **Abandonner**.
5. **Modifications dans la conversation :** « Assombrissez les cartes » → `ghl_change_plugin` → version 2 avec le résumé des différences sur la
   carte et dans la réponse de l'agent ; l'ancienne version est conservée, le retour en arrière se fait en un clic.
6. **Les administrateurs** gèrent le cycle de vie depuis le chat : `ghl_plugin_overview` (validations en attente, plugins avec leur santé, état de la vérification et
   du Marketplace) et `ghl_plugin_admin` (valider ou refuser une demande, vérification, second avis, publier, dépublier,
   revenir en arrière, désactiver, activer, portée de déploiement, proposition pour le noyau). Chaque action demande confirmation ; publier exige l'identifiant de la vérification
   et l'accord explicite de l'administrateur, exactement comme dans la boîte de dialogue.

Seule la carte la plus récente d'une demande est interactive ; les plus anciennes se réduisent à une ligne. Les cartes forment un chunk chargé à la demande,
lorsqu'un résultat de ces outils est à l'écran.

<a id="license-agpl-core-and-pro"></a>
## Licence : noyau AGPL et Pro

Le runtime des plugins et les **constructions locales avec votre propre clé IA** restent dans le noyau AGPL et ne demandent jamais de licence : la construction,
le bac à sable, le déploiement privé/par sous-compte/pour toute l'agence, l'export/import de paquets non signés, la vérification de sécurité
par une seule IA, l'arrêt d'urgence, le retour en arrière et le chat de l'agent. Quelques éléments autour sont **Pro** et se trouvent derrière un contrôle de licence
(`app.services.license.has('pro')`, `services/werkstatt/license.ts`) :

| Fonction Pro | Où |
| --- | --- |
| Publier sur le **Marketplace** et installer depuis celui-ci (par sous-compte, avec écrans de consentement) | routes de publication, d'installation, de mise à jour |
| Installer des **plugins signés par HyperLevel** (Ed25519) | importation d'un paquet dont la signature est valide pour une clé de confiance |
| Le **second avis** d'un autre modèle de pointe | boîte de publication |
| Le **déploiement avancé** : un pourcentage des sous-comptes | étape « Pourcentage » du feature flag |

Parcourir le Marketplace, exécuter les plugins installés et tout ce qui précède restent possibles sans licence ; une licence absente donne lieu à un
message en clair (« … est une fonction Pro : une licence HyperLevel Pro est nécessaire. Construire et
utiliser des plugins fonctionne toujours sans licence. »), et les écrans signalent ces endroits par un petit **Pro**.

**Il n'existe pas encore de système de licences.** `modules/license.ts` enregistre un bouchon dont `has()` vaut toujours `true` : rien n'est
donc bloqué aujourd'hui et les personnes qui auto-hébergent n'ont rien à changer. Un futur module de licences n'aura qu'à affecter son propre
`app.services.license = { has(feature) }` ; `hasPro()` considère un service absent comme licencié.

**Plugins signés.** Un paquet (`*.gohigh-plugin.json`) peut porter une signature Ed25519 sur son contenu (JSON canonique de
`format, bundle_version, plugin, version, integrity`). À l'importation, l'application la vérifie avec les clés auxquelles elle fait confiance :

| Résultat | Signification | Installation |
| --- | --- | --- |
| **signé** | signature valide d'une clé de confiance (« signé par HyperLevel » pour les clés intégrées) | Pro |
| **non vérifié** (aucune signature, ou clé inconnue de cette installation) | avertissement avec le motif | seulement si la personne qui importe coche « Je sais que ce paquet n'est pas vérifié » (`accept_unverified`) |
| **non valide** | la signature ne correspond pas au contenu : modifié après signature ou falsifié | refusé, sans contournement possible |

Clés de confiance : les clés HyperLevel intégrées (`services/werkstatt/trusted-keys.ts`, clés publiques uniquement ; l'identifiant intégré
l'emporte toujours, personne ne peut se l'attribuer par les réglages), `PGHL_PLUGIN_TRUSTED_KEYS` (JSON) et *Atelier → Règles →
Plugins signés*. Une installation qui définit `PGHL_PLUGIN_SIGNING_KEY` signe ses propres exports. `scripts/werkstatt-sign.mjs`
crée les clés et signe/vérifie les paquets pour les éditeurs :

```bash
node scripts/werkstatt-sign.mjs keygen --id gohigh-2026 --out ./keys      # private key stays with the publisher
node scripts/werkstatt-sign.mjs sign my-plugin.json --key ./keys/gohigh-2026.private.pem --id gohigh-2026
node scripts/werkstatt-sign.mjs verify my-plugin.signed.json --public "$(cat ./keys/gohigh-2026.public.txt)"
```

> **Mainteneurs :** la paire de clés d'éditeur d'HyperLevel doit être générée par HyperLevel (ne versez jamais la moitié privée dans le dépôt) ; sa moitié
> publique va dans `GOHIGH_PUBLIC_KEYS`. Tant qu'aucune clé n'y figure, aucun paquet ne compte comme signé par HyperLevel.

<a id="security-model"></a>
## Modèle de sécurité

Un plugin est du code écrit par une IA (ou par un inconnu, s'il est importé). La conception part du principe qu'il est hostile et superpose les
défenses ; aucune ne repose sur la bonne conduite du plugin.

**Isolation de l'interface (navigateur).** L'interface d'un plugin est un document servi par une route dédiée (`/plugin-frame/<version>`) et
intégré sous la forme `<iframe sandbox="allow-scripts">`, **sans** `allow-same-origin` : elle a donc une origine opaque, sans
cookies, sans localStorage, sans accès à l'application. Sa CSP (en-tête de réponse *et* directive `sandbox` de l'iframe) :
`default-src 'none'` ; scripts/styles uniquement en ligne (plus les hôtes déclarés et autorisés par l'administrateur) ; `connect-src 'none'` ;
ni cadres, ni workers, ni objets. Elle ne parle à l'application que par `postMessage` avec une **page hôte**
(`/plugin-host/<id>`, CSP à nonce, `frame-ancestors 'self'`). La page hôte vérifie chaque requête par rapport à un
catalogue fixe d'opérations et au manifeste, puis la relaie à `POST /api/plugins/<id>/call`. Le cookie de session et
l'en-tête CSRF appartiennent au cadre de l'application, jamais au plugin. Une navigation du cadre est détectée et le plugin est
arrêté.

**Le pont** (`services/werkstatt/bridge.ts`) est le seul endroit où les requêtes d'un plugin deviennent des appels à l'API. Pour chaque
appel, il vérifie : (1) que l'opération figure au catalogue ; (2) que la **portée du manifeste** du plugin l'autorise (une
portée non déclarée est refusée et comptée comme un événement) ; (3) la **zone de droits propre à l'utilisateur** (`contacts`, `conversations`, …) : un
membre sans accès aux conversations ne peut pas les lire à travers un plugin ; (4) que l'appel soit fait **au nom de cet utilisateur,
épinglé au sous-compte courant** par l'appelant de routes interne (jamais un emplacement tiré du corps de la requête) ;
les gardes refusent tout ce qui sort d'une liste de routes autorisées pour `via=plugin` ; (5) des limites : 600 appels par minute par
plugin et par utilisateur, IA 30 appels par heure par plugin et par sous-compte, stockage 100 clés / 64 Ko par valeur / 512 Ko par
plugin et par sous-compte. Les enregistrements créés par un plugin sont suivis afin que *Désinstaller → nettoyer* puisse les supprimer. Il
n'existe délibérément **aucune portée pour envoyer des messages, supprimer des enregistrements ou effectuer des paiements**.

**Logique serveur dans un processus enfant** (tâches, actions de workflow en `server_mode: "script"`) : le modèle de permissions
de Node 22 (`node --permission` sans aucun `--allow-*` : pas de système de fichiers, pas de processus enfants, pas de workers, pas d'addons, pas de WASI),
`--max-old-space-size=96`, `--disallow-code-generation-from-strings`, un délai strict avec `SIGKILL`, une limite d'appels
(200 par exécution) et l'IPC vers le pont comme seule sortie. Dans l'enfant, le code s'exécute dans un contexte `vm` sans
autorité ambiante (pas de `process`, de `require`, de minuteries ni de tableaux typés ; génération de code à partir de chaînes désactivée) et seules
des chaînes JSON franchissent la frontière, jamais des objets de l'hôte.

**Contrôles statiques avant qu'une version puisse être active** (`services/werkstatt/checks.ts`) : limites de taille (interface 200 Ko, serveur
100 Ko, étapes 40 Ko, total 320 Ko), API interdites (réseau, stockage, eval/Function, `window.open`, navigation,
workers, import dynamique, indices d'obfuscation …), balises/attributs interdits (`iframe`, `object`, `embed`, `base`, `meta`,
`link`, gestionnaires d'événements en ligne avec des URL, `javascript:`), URL et hôtes externes seulement s'ils sont déclarés dans le manifeste
**et** présents sur la liste autorisée par l'administrateur, opérations utilisées face aux portées déclarées, points d'entrée face au code. Ensuite, l'**autotest**
exécute chaque gestionnaire et les scripts d'interface dans le bac à sable avec des données d'exemple (rien de réel n'est lu ni écrit).

**Limites à connaître.**

- Le modèle de permissions de Node ne restreint **pas** le réseau. L'exécuteur corrige chaque fonction qui ouvre une
  connexion (net/tls/http/https/http2/dgram/dns) et la sonde du bac à sable le vérifie, mais la garantie la plus forte est
  un espace de noms réseau distinct : là où `unshare -rn` fonctionne (Linux avec espaces de noms utilisateur), l'enfant s'exécute dans l'un d'eux et n'a
  aucun périphérique réseau. L'écran d'état (*Règles → Sandbox*) indique laquelle des deux protections s'applique à ce serveur.
  Définissez `PGHL_PLUGIN_NETNS=off` pour désactiver l'espace de noms.
- `vm` n'est pas à lui seul une frontière de sécurité ; c'est une couche sous le modèle de permissions, le plafond de mémoire, le
  délai et l'espace de noms.
- Les contrôles statiques reposent sur des expressions régulières ; du code obfusqué peut passer au travers. L'isolation à l'exécution est la vraie protection :
  c'est pourquoi les deux existent et pourquoi un plugin publié fait aussi l'objet d'une vérification par IA.
- Un bogue du moteur du navigateur pourrait percer le bac à sable d'un iframe ; gardez le navigateur à jour. WebRTC est neutralisé au
  démarrage du cadre et interdit statiquement ; la prérésolution DNS est coupée par un en-tête.
- L'IA qui écrit un plugin peut subir une injection de prompt via le texte de la suggestion. La suggestion est traitée comme une donnée, la sortie est
  analysée strictement, et rien de ce que dit le modèle n'est exécuté avant les contrôles, l'autotest et, pour le partage, la
  vérification et un administrateur.

<a id="why-two-kinds-of-server-logic"></a>
### Pourquoi deux sortes de logique serveur

Certains serveurs ne peuvent pas exécuter le processus enfant à permissions restreintes (un ancien Node, un bac à sable qui l'interdit, un conteneur
sans `unshare`). L'Atelier connaît donc des **étapes déclaratives** : une liste d'appels aux mêmes opérations avec
`{{templates}}`, `foreach` et `if`, interprétée par le serveur lui-même. Aucun code ne s'exécute, il n'y a donc rien dont
s'échapper. Les règles peuvent l'imposer (`server_logic: declarative`), et l'Atelier s'y rabat automatiquement quand la
sonde du bac à sable échoue, en le signalant à l'utilisateur dans le plan. Les plugins à script sont l'option souple ; les plugins déclaratifs sont ceux
dont on peut toujours être sûr qu'ils fonctionneront partout.

<a id="kill-switch"></a>
### Arrêt d'urgence

Chaque erreur d'un plugin (rapports d'erreur de l'interface, exécutions en échec, appels refusés) est un événement. Quand un plugin compte `errors` événements
en `window_min` minutes et qu'ils représentent au moins `ratio` de ses événements, il est désactivé dans tous les sous-comptes, les administrateurs sont
prévenus et une anomalie automatique est déposée dans *Bugs et suggestions* (la capture d'erreurs existante). Un administrateur peut le
réactiver (*Plugin → Réactiver*) ou le couper à la main.

**La lenteur compte aussi.** Quand le temps de réponse moyen des appels, tâches et actions d'un plugin sur la fenêtre atteint
`latency_ms` (8000 ms par défaut, 0 = désactivé) et qu'il y en a eu au moins `min_calls`, le plugin est désactivé de la même
manière (« Trop lent : 900 ms en moyenne sur 10 minutes … »). La page Atelier et la carte de santé du plugin affichent la
moyenne des dernières 24 heures et le taux d'erreur.

**Qui est prévenu.** Les administrateurs et l'auteur du plugin reçoivent une note dans l'application (type `alarm`), une notification push avec le
bouton *Revenir en arrière* et un e-mail avec le même lien. Le lien (`/app/werkstatt/plugins/<id>?action=rollback`) **ouvre** seulement
la confirmation du retour en arrière : rien n'est annulé par un lien ni par un bouton de la notification elle-même.

**Retour en arrière en un clic** (`POST /api/plugins/:id/rollback {version_id?}`) : la version qui précède la version active (ou celle
indiquée) reprend du service, pour l'auteur, pour chaque installation épinglée à la mauvaise version et, si le Marketplace la
proposait, pour la fiche (quand l'ancienne version n'a jamais été vérifiée, la fiche est retirée à la place). Un plugin coupé est
réactivé avec un compteur remis à zéro ; la mauvaise version reste dans la liste. Un retour en arrière ne demande jamais de nouvelles autorisations :
l'ancienne version s'est déjà exécutée, ce dont elle a besoin a donc été accepté.

<a id="writing-a-plugin-by-hand"></a>
## Écrire un plugin à la main

Vous n'avez pas besoin de l'IA. Un plugin est un seul paquet JSON (`*.gohigh-plugin.json`) ; *Atelier → Mes plugins → Importer un plugin* le prend,
affiche la liste de consentement et lance les mêmes contrôles et le même autotest que pour un plugin écrit par l'IA. *Exporter*
en crée un à partir de n'importe quel plugin que vous pouvez voir : c'est aussi ainsi que les personnes qui auto-hébergent partagent des plugins.

```json
{
  "format": "gohigh-plugin",
  "bundle_version": 1,
  "exported_at": "2026-01-01T00:00:00.000Z",
  "plugin": { "name": "Hallo", "slug": "hallo", "description": "Zeigt eine Begrüßung.", "category": "sonstiges", "icon": "sparkles" },
  "version": {
    "version": "1.0.0",
    "manifest": {
      "name": "Hallo", "slug": "hallo", "icon": "sparkles", "version": "1.0.0",
      "description": "Zeigt eine Begrüßung.", "category": "sonstiges",
      "scopes": ["contacts:read"],
      "entries": { "page": { "title": "Hallo" } }
    },
    "ui_html": "<div id=\"out\"></div><script>gohigh.ready(async function (ctx) { var r = await gohigh.contacts.list({ limit: 1 }); document.getElementById('out').textContent = 'Kontakte: ' + r.total; });</script>",
    "server_js": "",
    "steps": null,
    "changelog": "Erste Version"
  },
  "integrity": "<sha256 over manifest, ui_html, server_js, steps – a hand-written bundle may leave it wrong; the importer is told>"
}
```

L'importateur revalide tout, ne fait jamais confiance aux identifiants ni aux indicateurs, et démarre le plugin **privé et non vérifié**.

<a id="manifest-reference"></a>
### Référence du manifeste

| Champ | Type | Notes |
| --- | --- | --- |
| `name` | chaîne, 2–60 | |
| `slug` | `a-z0-9-`, 2–40 | Rendu unique par installation (suffixe) |
| `icon` | nom de style Lucide, par ex. `gift`, `sparkles`, `traffic-cone`, `star` | Un nom inconnu affiche une pièce de puzzle |
| `version` | `x.y.z` | Le serveur la fixe pour les nouvelles versions |
| `description` | chaîne, 5–400 | |
| `category` | `vertrieb`, `kontakte`, `kommunikation`, `berichte`, `ki`, `service`, `marketing`, `sonstiges` | |
| `scopes` | liste de clés de portée (20 au maximum) | Uniquement ce que le code utilise ; la vérification signale celles qui sont inutilisées |
| `entries.page` | `{ title, icon? }` | Une page dans le menu sous *Marketplace* |
| `entries.panels` | `[{ id, on: "contact"\|"deal", title, height? }]` (3 au maximum) | `height` 80–600 px |
| `entries.widgets` | `[{ id, title, size?: "s"\|"m"\|"l" }]` (3 au maximum) | Tableau de bord |
| `entries.actions` | `[{ id, label, fields?: [{ key, label, type?: "text"\|"textarea"\|"number" }] }]` (5 au maximum) | Étape de workflow *Action de plugin* ; les champs sont des modèles de champs de fusion |
| `entries.jobs` | `[{ id, label, every: "hourly"\|"daily"\|"weekly", at?: "HH:MM", weekday?: 0-6 }]` (3 au maximum) | `at` est l'heure locale du sous-compte |
| `server` | `{ mode: "script"\|"declarative" }` | Obligatoire pour les actions et les tâches |
| `externalHosts` | liste de noms d'hôtes (5 au maximum) | Effectif seulement si un administrateur les a autorisés ; par défaut : aucun |
| `author` | chaîne | facultatif |

Au moins un point d'entrée est requis. Les clés inconnues sont rejetées. Les `id` sont en `a-z0-9_` et commencent par une lettre.

**Portées** (`services/werkstatt/manifest.ts` ; l'écran de consentement affiche le libellé, l'indication et le risque) :

| Portée | Autorise | Risque |
| --- | --- | --- |
| `contacts:read` / `contacts:write` | lire les contacts, notes, tâches / créer, mettre à jour, ajouter des tags | moyen / élevé |
| `notes:write` | ajouter des notes aux contacts | moyen |
| `tasks:read` / `tasks:write` | vos tâches / créer, mettre à jour, terminer | faible / moyen |
| `conversations:read` | les messages avec les contacts | élevé |
| `opportunities:read` / `opportunities:write` | opportunités et pipelines / déplacer, changer le statut et la valeur | faible / élevé |
| `calendars:read` | les rendez-vous | faible |
| `companies:read` / `companies:write` | les entreprises | faible / moyen |
| `tickets:read`, `invoices:read` | tickets, factures et devis | moyen |
| `objects:read` / `objects:write` | les enregistrements d'objets personnalisés | faible / moyen |
| `reports:read` | exécuter des requêtes de rapport | moyen |
| `ai:run` | du texte avec le fournisseur IA du sous-compte (coûte des jetons, 30 par heure) | moyen |

Chaque opération exige en plus la zone de droits propre à l'utilisateur. `storage.*` (stockage du plugin) est toujours autorisé.

**API d'interface** (dans `ui_html`, un fragment de corps avec `<style>`/`<script>` en ligne ; pas de `<html>`, `<head>`, `<iframe>` …) :

```js
gohigh.ready(async function (ctx) {          // ctx: { entry, entity, today, location, plugin, demo }
  const { contacts } = await gohigh.contacts.list({ limit: 20 });
  gohigh.toast('Fertig');                     // gohigh.toast(text, 'error')
  gohigh.navigate('contacts/' + contacts[0].id);   // internal pages only (also <a href="contacts/<id>">)
  gohigh.resize(240);                         // pages/widgets can ask for a height
});
```

Les opérations sont `gohigh.<area>.<name>(args)` et renvoient des promesses : `contacts.list/get/create/update/tag`, `notes.add`,
`tasks.list/create/update`, `conversations.list/messages`, `opportunities.list/update`, `pipelines.list`,
`appointments.list`, `companies.list/create`, `tickets.list`, `invoices.list`, `objects.types/list/create`,
`reports.run`, `ai.complete`, `storage.get/set/remove/list`. Arguments et résultats exacts : le bloc *Funktionen* du
guide de rédaction dans [`generate.ts`](../server/services/werkstatt/generate.ts) (`AUTHORING_GUIDE`) et
[`ops.ts`](../server/services/werkstatt/ops.ts). Le cadre fournit des variables CSS prêtes à l'emploi (`--bg --panel --text --muted --line --brand …`,
clair/sombre) et des classes (`gh-card`, `gh-row`, `gh-btn`, `gh-table`, `gh-badge` …). Non disponibles :
`fetch`, `XMLHttpRequest`, le stockage, les cookies, `eval`, `window.open`, `parent`, `postMessage`.

**Script serveur** (`server_js`, `server.mode: "script"`) : du JavaScript simple, sans `import`/`require`/`process`/minuteries.

```js
gohigh.action('notify_owner', async function (input) {   // input: the manifest fields + contact { id, name, email }
  await gohigh.notes.add({ contact_id: input.contact.id, body: input.text });
  return { ok: true };
});
gohigh.job('daily_check', async function () {
  const today = gohigh.context.today;                      // { today, today_md, now, location, input }
  gohigh.log('Heute ist ' + today);
});
```

Les tâches et actions s'exécutent au nom de l'utilisateur qui a installé le plugin (installation privée : cette personne ; pour le sous-compte ou toute l'agence :
l'administrateur qui l'a libéré), avec au maximum 200 appels et 10 secondes par exécution.

**Étapes déclaratives** (`steps`, `server.mode: "declarative"`) :

```json
{ "actions": { "followup": [
  { "op": "tasks.create", "args": { "title": "{{input.text}} – {{contact.name}}", "contact_id": "{{contact.id}}" } }
] }, "jobs": { "daily": [
  { "op": "contacts.list", "args": { "limit": 100 }, "as": "res" },
  { "foreach": "res.contacts", "as": "c", "do": [
    { "if": { "path": "c.date_of_birth", "op": "endswith", "value": "{{today_md}}" }, "then": [
      { "op": "tasks.create", "args": { "title": "Gratulieren: {{c.first_name}}", "contact_id": "{{c.id}}" } } ] } ] }
] } }
```

Étapes : `{op, args?, as?}`, `{foreach, as, do, limit?}`, `{if:{path, op: eq|ne|gt|lt|contains|endswith|empty|notempty, value?}, then, else?}`,
`{set, value}`, `{result}`. Au maximum 50 étapes, 3 niveaux, 200 itérations. Modèles : `{{input.field}}`, `{{contact.id}}`,
`{{today}}`, `{{today_md}}`, `{{name.path|fallback}}`.

**Exemples** pour démarrer (et à installer depuis *Atelier → Mes plugins → Exemples*) : `geburtstags-erinnerungen`
(tâche quotidienne qui crée des tâches, plus une page), `deal-ampel` (widget de tableau de bord et page montrant les opportunités comme des feux tricolores),
`notizen-zusammenfassung` (panneau de contact, résumé par IA), `followup-aufgabe` (action de workflow déclarative). Code source :
[`examples.ts`](../server/services/werkstatt/examples.ts).

<a id="marktplatz"></a>
## Marketplace

- **Installer.** Par sous-compte (droit d'équipe « Paramètres ») ou seulement pour soi. L'écran de consentement liste exactement
  les autorisations du manifeste avec leur risque ; le serveur n'accepte l'installation que si le consentement correspond à cette liste.
  Les plugins dont la logique serveur ou les hôtes externes ne sont pas permis par les règles ne peuvent pas être installés.
- Les **mises à jour** affichent le journal des modifications depuis la version installée ; de nouvelles autorisations exigent un nouveau consentement, les mises à jour sans changement
  d'autorisations se font sans question.
- **Désinstaller** retire le plugin du sous-compte ; en option aussi les données qu'il a stockées et les enregistrements qu'il
  y a créés.
- **Notes et avis.** Toute personne qui a le plugin (même tant qu'il reste privé : la note aide l'administrateur à
  décider) peut noter de 1 à 5 et écrire un commentaire ; le Marketplace affiche la moyenne, le nombre de notes et les installations.
- **Captures d'écran** : les auteurs/administrateurs en envoient jusqu'à quatre ; les administrateurs peuvent en capturer une automatiquement (sur activation, voir
  [Configuration](#configuration)). La page de détail propose aussi un **aperçu en direct avec des données d'exemple**, exécuté dans le même
  bac à sable, sans aucune donnée réelle.
- **Sélection.** Seuls les administrateurs publient, en deux temps : une **vérification de sécurité par IA** (une liste de contrôle : portées minimales, aucune
  exfiltration, aucune ressource externe, aucune API dangereuse, traitement des données, écritures justifiées, injection dans l'IA, conformité à la
  description, robustesse), fusionnée avec les constats du programme lui-même (qui ne peuvent qu'aggraver le verdict), puis
  la validation de l'administrateur. `fail` bloque, `warn` exige un « J'ai lu les remarques » explicite. Une vérification porte sur
  la version exacte. Seul un modèle de pointe vérifie ([Contrôle du modèle](#model-gate-mindest-modell)) ; avec **Pro**, un **second avis**
  d'un autre modèle de pointe s'intercale ([Filet de sécurité](#filet-de-sécurité)). Publier, installer et mettre à jour
  via le Marketplace sont des fonctions Pro ([Licence](#license-agpl-core-and-pro)) ; la consultation est gratuite.
- **Santé** de chaque plugin : installations, utilisation, erreurs (24 h / 7 j), votes de la suggestion, note, et l'arrêt d'urgence.
- **Export / import** sous forme de paquet JSON (voir plus haut).

<a id="stage-3-core-features-and-feature-flags"></a>
## Niveau 3 : fonctionnalités du noyau et feature flags

Pour un plugin populaire, les administrateurs choisissent *Proposer comme fonction native* : l'IA rédige une spécification à partir de la suggestion, du
code du plugin et de ses données d'utilisation ; le module **github-codex** ouvre une issue dans le dépôt configuré avec une
instruction `@codex` ou `@claude` (le jeton GitHub est le jeton chiffré de *Paramètres → Outils IA → GitHub pour
Codex* ; le dépôt et l'agent sont dans les règles ou saisis dans la boîte de dialogue). Sans jeton ni dépôt, la boîte le
signale et la spécification est conservée : l'issue pourra être ouverte plus tard sous *Atelier → Fonctions natives*. La proposition est suivie :
issue → pull request → fusionnée. Quand la version du noyau est livrée (saisie à la main, ou automatiquement lorsque l'application atteint la
version visée d'une proposition fusionnée), le plugin est marqué **« intégré au produit »** et ses installations **migrent**
(désactivées, données conservées) ou **sont retirées** (supprimées) ; toutes les personnes qui l'avaient sont prévenues.

Les **feature flags** permettent de déployer les fonctionnalités du noyau par étapes : `Désactivé → Privé (utilisateurs choisis) → Sous-comptes (choisis) → Pourcentage
(une part stable des sous-comptes) → Tous`, chaque étape incluant les précédentes. L'étape par pourcentage est le
déploiement avancé et une fonction **Pro** (les autres étapes sont gratuites).

```ts
// in a module of its own
app.services.flags.define('core.deal-ampel', { description: 'Deal-Ampel im Dashboard' });   // once; starts switched off
if (app.services.flags.enabled('core.deal-ampel', { locationId, userId })) { … }
```

L'application web peut demander à `GET /api/flags/me` les flags actifs pour l'utilisateur connecté. Écran d'administration :
*Atelier → Fonctionnalités*.

<a id="mcp-tools-and-the-agent"></a>
## Outils MCP et agent

| Outil | Rôle |
| --- | --- |
| `ghl_list_plugins` | Plugins visibles dans le sous-compte (et sur le Marketplace), avec état et santé |
| `ghl_install_plugin` | Installe un plugin du Marketplace. Le premier appel montre seulement les autorisations ; avec `accept_permissions: true` (après que l'utilisateur les a vues), il installe (Pro) |
| `ghl_build_from_wish` | Lance une construction à partir d'une suggestion ou d'un texte, avec les mêmes règles, contrôle du modèle, validation et budget que dans l'application ; **planifie seulement** (le chat montre le plan sous forme de carte) ; avec `build_id`, `confirm` et `accept_permissions`, confirme le plan. `wait: false` répond aussitôt |
| `ghl_plugin_status` | Version, état, santé, sceaux par version, constructions d'un plugin ; l'état en direct et le diff d'une construction |
| `ghl_change_plugin` | « Faire modifier » : une nouvelle version à partir d'une conversation, renvoie le résumé des différences |
| `ghl_discard_plugin` | Supprime un plugin de l'utilisateur (destructif : demande toujours) |
| `ghl_plugin_overview` | Administrateurs : demandes en attente de validation, plugins avec leur santé, état de la vérification et du Marketplace |
| `ghl_plugin_admin` | Administrateurs : `approve_build`, `reject_build`, `review`, `second_opinion`, `publish`, `unpublish`, `rollback`, `disable`, `enable`, `scope`, `core_proposal` |

Ils ont besoin d'une identité d'utilisateur (une clé d'agence ou une session), car installer et construire se font toujours *au nom de quelqu'un*. La classe
d'agent d'un appel suit le risque : planifier est une écriture ordinaire (quelques centimes) ; confirmer une construction, modifier, abandonner et
l'outil d'administration sont *sensibles* (une carte de confirmation même en « Autonome »). L'agent HyperLevel en est informé dans son prompt
(`app.services.agentPromptExtras`), voir [Dans le chat de l'agent](#in-the-agent-chat).

<a id="configuration"></a>
## Configuration

| Réglage | Où | Notes |
| --- | --- | --- |
| Règles | Atelier → Règles | voir plus haut |
| Connexion IA | Paramètres → Fournisseurs IA / Agence → Outils IA | Anthropic, OpenAI ou tout préréglage compatible OpenAI ; le routage « Texte » décide qui sert `aiRun` |
| Assistant IA activé | Paramètres → Assistant IA | par sous-compte |
| Niveau de réflexion | Paramètres → Fournisseurs IA → Niveau de réflexion | `xhigh` par défaut ; par capacité ; l'Atelier jamais sous `high` |
| Routage « Atelier », « Atelier : second avis » | Paramètres → Fournisseurs IA → Quel modèle pour quoi ? | quel modèle construit / donne le second avis |
| Modèle minimal, plugins signés, second avis | Atelier → Règles | voir [Contrôle du modèle](#model-gate-mindest-modell) |
| `PGHL_PLUGIN_TRUSTED_KEYS` | environnement | JSON `[{"id","label","public_key"}]` : d'autres éditeurs dont les paquets signés comptent comme « signés » |
| `PGHL_PLUGIN_SIGNING_KEY`, `PGHL_PLUGIN_SIGNING_KEY_ID` | environnement | PEM PKCS#8 (`\n` accepté) + identifiant : cette installation signe ses exports avec et lui fait confiance |
| `PGHL_PLUGIN_NETNS=off` | environnement | Ne pas utiliser `unshare -rn` pour le processus enfant |
| `PGHL_PLUGIN_SCREENSHOTS=1`, `PGHL_CHROMIUM=/path/to/chromium` | environnement | Capture automatiquement les images du Marketplace avec un Chromium headless sur le serveur (désactivé par défaut : cela exécute un navigateur sur du code de plugin) |
| `PGHL_CHROMIUM_NO_SANDBOX=1` | environnement | Nécessaire dans les conteneurs sans espaces de noms utilisateur ; supprime le bac à sable propre à Chromium : uniquement dans un conteneur jetable |

Les captures d'écran de la documentation et du README sont produites avec `npm run build && node --import tsx scripts/werkstatt-screenshots.ts`
(une IA scénarisée, sans clés).

<a id="live-smoke-test"></a>
## Essai en conditions réelles (smoke test)

`scripts/werkstatt-smoke.mjs` vérifie une instance en fonctionnement **sans rien construire ni dépenser** : il liste les règles
(qui peut construire, validation, budget), les connexions IA et le routage, fait un *essai à blanc* sur une suggestion d'exemple (règles, disponibilité
de l'IA, budget, estimation du coût, taille du prompt : aucun appel au modèle, rien n'est enregistré) et vérifie la configuration GitHub pour les propositions
destinées au noyau.

```bash
PGHL_BASE_URL=https://crm.example.com PGHL_AGENCY_KEY=pghla_… \
  node scripts/werkstatt-smoke.mjs --location "Praxis Sonnenweg" --user mia@example.com
```

Une clé d'agence en lecture seule suffit. Le code de sortie 0 signifie que tout le nécessaire est en place, 1 que quelque chose bloque la construction
(les lignes marquées `FAIL`). `--live-plan` (sur option, dépense quelques centimes) demande réellement un plan à l'IA puis annule la
demande ; `--json` imprime le résultat dans un format lisible par une machine.

<a id="so-testest-du-die-werkstatt"></a>
## Tester l'Atelier

Pour toutes les personnes qui essaient l'Atelier pour la première fois : comme membre d'un sous-compte propre (par ex. Mia) et
comme administrateur de l'agence.

<a id="vorbereitung-admin-einmalig-ca-5-minuten"></a>
### Préparation (administrateur, une seule fois, env. 5 minutes)

1. **Connecter l'IA.** *Agence → Outils IA* (ou *Paramètres → Fournisseurs IA*) : créez une connexion
   (Anthropic, OpenAI ou un service compatible OpenAI comme **OpenRouter** ; saisissez la clé, choisissez le modèle), puis
   sélectionnez-la sous *Routing* pour **Texte**. Conseil : prenez un modèle puissant ; les mini-apps sont de longues réponses JSON.
   **Important :** les mini-apps ne sont écrites et vérifiées que par un **modèle de pointe** (GPT-6 Sol, Astra, Claude Opus 5.5 ou
   Fable 5.5 ; via OpenRouter, par ex. `anthropic/claude-opus-5.5`). Choisissez ce modèle dans le même routage pour
   **Atelier** ; sinon, l'Atelier planifie bien des configurations mais refuse les mini-apps avec un message clair et
   un lien vers cet endroit. *Atelier → Règles → Modèle minimal* montre et modifie la règle.
   *Facultatif :* pour **Atelier : second avis**, choisissez un **autre** modèle de pointe (Pro) ; ainsi, avant la
   publication, un second modèle vérifie indépendamment du premier.
2. **Activer l'assistant IA** dans chaque sous-compte où l'on construit (*Paramètres → Assistant IA*, interrupteur activé).
   Aussi dans le sous-compte où vous faites, en tant qu'administrateur, la vérification de sécurité.
3. **Ouvrir l'Atelier.** *Atelier → Règles* : « Qui peut faire construire ? » reste sur *Admins uniquement (par défaut)* ; sous **Personnes
   autorisées en plus**, cochez la personne qui teste (par ex. Mia) ou son sous-compte. Laissez la **validation par un administrateur** activée,
   vérifiez le **Budget** (5 $ par sous-compte et par mois par défaut). Enregistrez.
4. *Facultatif pour l'étape 9 :* dans *Paramètres → Outils IA → GitHub pour Codex*, saisissez un jeton GitHub et, dans
   les règles, sous *Fonctions natives*, fixez le dépôt (`propriétaire/nom`).
5. **Regarder le niveau de réflexion :** *Paramètres → Fournisseurs IA → Niveau de réflexion*. La valeur par défaut est « maximal (xhigh) » ; l'Atelier n'interroge jamais
   sous « élevé ». Pour l'agent téléphonique et les textes rapides, vous pouvez régler plus bas (cela économise de l'argent et du temps).
6. **Vérifier :** `node scripts/werkstatt-smoke.mjs` (voir [Essai en conditions réelles](#live-smoke-test)) indique si tout est
   prêt, sans coût, et affiche le modèle, le niveau de réflexion, le modèle minimal et l'état Pro.

<a id="der-ablauf-schritt-für-schritt-als-mitglied"></a>
### Le déroulé, étape par étape (comme membre)

1. **Proposer une suggestion.** En haut à droite, *Vos retours → Proposer une idée*, par ex. « Je voudrais voir d'un coup d'œil quelles
   opportunités n'ont pas été touchées depuis un moment : vert, orange, rouge. »
2. **Faire construire.** Dans la fenêtre « Merci ! » (ou plus tard sur la page de la suggestion), cliquez sur **Faire construire**, puis sur *Créer
   le plan*. Vous voyez en direct ce que fait l'IA (« L'IA analyse la demande… »). Cela prend généralement une demi-
   minute ; vous pouvez fermer la fenêtre : la demande se trouve ensuite sous *Atelier → Demandes*.
3. **Examiner le plan.** Le plan montre le niveau (*Configuration* ou *Mini-application*), **ce qui sera construit**, **les
   autorisations** nécessaires (lire/modifier, risque) et le **coût IA estimé**. Cochez la case, puis *Envoyer pour
   validation* (ou *Construire maintenant* si aucune validation n'est nécessaire). En dessous figure **avec quel modèle et quel niveau
   de réflexion** la construction sera faite. Si le modèle est trop faible, le message « Pour l'Atelier, il vous faut un
   modèle de pointe … » s'affiche avec le bouton *Ouvrir les fournisseurs IA* ; après correction, *Refaire le plan* établit le plan
   de nouveau.
4. **Validation (administrateur).** L'administrateur reçoit une note dans l'application (menu *Atelier*, bandeau « Nouveau pour vous »), une
   notification push avec **Valider / Refuser** et un e-mail avec les mêmes liens. Les liens ouvrent la demande avec
   le plan et les coûts ; la décision ne se prend que dans la boîte de dialogue. D'ici là, le membre voit **« En attente de validation »** et il est
   informé de la décision.
5. **Construction.** Après la validation, la construction s'exécute ; la progression s'affiche en direct dans le journal (« L'IA écrit le plugin »,
   « La vérification de sécurité et l'autotest sont en cours », pour les configurations « Étape 2 sur 3 … »). Si la réponse de l'IA
   est inexploitable, elle dispose d'essais supplémentaires dans la limite des *Tours de correction* ; ensuite, un message d'erreur lisible
   apparaît dans la demande et le journal est conservé.
6. **Le plugin privé.** Le plugin terminé n'est actif **que pour le membre** (il apparaît sous l'élément de menu
   *Marketplace* ou sous forme de panneau/widget). Les autres, même dans le même sous-compte, ne le voient pas. Sous *Atelier → Mes
   plugins*, on voit les autorisations, la santé et les versions.
7. **Tester et noter.** Essayez le plugin puis, sur sa page, *Tester et noter* (1 à 5 étoiles + commentaire).
   Si quelque chose ne convient pas : **Faire modifier** (affiche le coût estimé) → nouvelle version après validation (le cas échéant) ;
   l'ancienne est conservée et peut être réactivée sous *Versions*. Chaque version porte des **sceaux** (statique ✓, tests ✓,
   vérification, second avis, signature, modèle · niveau de réflexion) et un résumé de ce qui a changé. **Revenir en arrière**
   (dans *Santé*) rétablit en un clic la version précédente comme version courante.
8. **Publier (administrateur).** Sur le plugin, *Publier sur le Marketplace* : d'abord la **vérification de sécurité par IA** (liste de contrôle
   avec résultat), puis, avec Pro et un second modèle, le **second avis** (les deux verdicts sont affichés côte à côte, avec, en cas
   de divergence, le point sur lequel ils diffèrent), puis votre propre confirmation. Le plugin apparaît ensuite sur le
   *Marketplace* pour tous les sous-comptes.
9. **Installer dans un autre sous-compte.** Un membre de l'équipe d'un autre sous-compte ouvre le
   *Marketplace*, regarde l'**aperçu en direct avec des données d'exemple**, lit les autorisations et installe.
10. **Fonctionnalité du noyau (administrateur).** Sur le plugin, *Proposer comme fonction native* : l'IA rédige une spécification et crée
    une issue GitHub (`@codex` ou `@claude`). S'il manque le jeton GitHub, la boîte de dialogue indique exactement quoi faire ; la
    spécification reste enregistrée. L'état (issue → PR → fusionnée) se trouve sous *Atelier → Fonctions natives*. Rien de
    tout cela n'est livré automatiquement : la CI, la relecture par une personne et un feature flag passent avant.
11. **Arrêt d'urgence et retour en arrière (administrateur, facultatif).** Sous *Règles → Arrêt d'urgence*, vous pouvez fixer un seuil bas
    (par ex. un temps de réponse de 300 ms) et appeler le plugin plusieurs fois : il se désactive, les administrateurs et
    l'auteur reçoivent une note, une notification push et un e-mail avec **Revenir en arrière** ; un clic et la version précédente fonctionne de nouveau.

<a id="im-agent-chat-testen"></a>
### Tester dans le chat de l'agent

1. *Paramètres → Fournisseurs IA* : une connexion pour l'agent (routage **Agent IA**). L'agent a besoin d'un modèle qui
   prend en charge les outils ; l'Atelier lui-même utilise le routage « Atelier ».
2. Dans le chat (Ctrl/⌘ + J), formulez une suggestion : « J'aimerais avoir un feu tricolore qui montre quelles opportunités traînent depuis longtemps. » L'agent
   planifie et montre le **plan sous forme de carte**. C'est *vous* qui cliquez sur *Construire maintenant* : l'agent ne confirme jamais de lui-même.
3. La carte montre **en direct** les étapes, puis un **aperçu** dans le bac à sable avec *Ouvrir*, *Faire modifier*,
   *Version précédente* et *Abandonner*.
4. « Donnez aux cartes une bordure plus marquée » : l'agent demande brièvement confirmation, construit la **version 2** et résume le changement ; la
   carte montre les différences.
5. En tant qu'administrateur : « Y a-t-il des validations en attente ? » ; l'agent montre les demandes en attente ; « Validez la demande », « Vérifiez le plugin »,
   « Publiez-le », « Revenez en arrière » : chaque action demande d'abord confirmation.

<a id="wenn-etwas-nicht-klappt"></a>
### Si quelque chose ne marche pas

| Message | Signification / solution |
| --- | --- |
| « Dans l'Atelier, seuls les administrateurs peuvent faire construire … » | La personne qui teste n'est pas autorisée : Règles → *Autres personnes autorisées* |
| « L'assistant IA est désactivé. » | Activez Paramètres → Assistant IA (dans le sous-compte de la personne qui teste) |
| « Aucune clé d'API … enregistrée » | La connexion manque ou est désactivée : vérifiez les fournisseurs IA, réglez le routage pour *Texte* |
| « Le budget mensuel de l'Atelier est épuisé » | Règles → augmentez le budget (possible par sous-compte) |
| « Même après … essais, l'IA n'a pas fourni de plan/plugin exploitable » | Le modèle ne sait pas produire de réponses structurées (JSON) : choisissez un modèle plus puissant, décrivez la suggestion plus précisément ou augmentez les tours de correction |
| « Le plugin n'a pas réussi la vérification automatique » | Les contrôles (accès interdits, autotest) sont listés dans le journal ; un nouvel essai ou *Faire modifier* suffit le plus souvent |
| « Le bac à sable des scripts n'est pas disponible sur ce serveur » | Seuls les plugins déclaratifs fonctionnent (voir [Pourquoi deux sortes de logique serveur](#why-two-kinds-of-server-logic)) |
| « Aucun jeton GitHub n'est encore enregistré » | Paramètres → Outils IA → GitHub pour Codex ; dépôt dans les règles |
| « Pour l'Atelier, il vous faut un modèle de pointe (par ex. GPT-6 Sol, Astra, Claude Opus 5.5 ou Fable 5.5) … » | Paramètres → Fournisseurs IA → choisissez un modèle de pointe sous **Atelier** ; ou ajoutez vos propres motifs sous *Règles → Modèle minimal*. Les configurations (niveau 1) fonctionnent aussi sans |
| « … n'accepte pas le niveau de réflexion « xhigh » » | Le modèle du fournisseur refuse le paramètre : choisissez un autre modèle ou, seulement pour les appels courants, baissez le niveau de réflexion (l'Atelier ne descend jamais sous « élevé ») |
| « … est une fonction Pro » | La publication sur le Marketplace, les plugins signés, le second avis et le déploiement par pourcentage exigent la licence Pro ; construire et utiliser, non |
| « Non vérifié : ce paquet n'est pas signé … » | Un paquet sans signature valide : n'installez qu'après avoir coché explicitement la case, et vérifiez la provenance |
| « Le second avis doit venir d'un autre modèle … » | Pour *Atelier : second avis*, choisissez un autre modèle de pointe que celui qui a construit et vérifié en premier |

Tout ce qui est créé pendant les tests peut être annulé : les configurations avec *Tout annuler* dans la demande,
les plugins avec *Désinstaller* (avec nettoyage en option) ou *Supprimer*.
