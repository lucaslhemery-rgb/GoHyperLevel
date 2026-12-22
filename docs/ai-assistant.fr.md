[English](ai-assistant.md) · [Deutsch](ai-assistant.de.md) · [Español](ai-assistant.es.md) · **Français**

<a id="ai-assistant-conversation-ai"></a>
# Assistant IA (Conversation AI)

Chaque sous-compte peut avoir son propre assistant IA fondé sur **Claude** (Anthropic) ou **OpenAI** (GPT) ([fournisseur IA](#ai-provider-anthropic-or-openai)). Il rédige des suggestions de réponse et des résumés dans la boîte de réception, répond lui-même au chat du site web si vous le souhaitez, crée des brouillons de réponse pour les e-mails entrants et il est disponible dans les workflows et via MCP. Les coûts passent par le compte Anthropic du client (sa propre clé d'API) et sont plafonnés chaque mois.

<a id="setup"></a>
## Configuration

1. Dans l'[Anthropic Console](https://console.anthropic.com/settings/keys), créez une clé sous **API Keys** (elle commence par `sk-ant-`). Ajoutez du crédit ou un moyen de paiement sur le compte Anthropic.
2. **Paramètres → Assistant IA → Configuration :** collez la clé, **Tester la connexion** (vérifie la clé via la Models API, ne consomme aucun jeton), cochez **Activer l'assistant IA**, enregistrez.
3. Choisissez un modèle : **Claude Sonnet 5.5** (par défaut, rapide et peu coûteux), **Claude Opus 5.5** (le plus puissant, plus cher) ou **Claude Haiku 4.5** (le moins cher).
4. Remplissez **Style et personnalité** et **Informations sur l'entreprise**.
5. **Connaissances :** tenez à jour des questions-réponses et du texte libre. Vous pouvez aussi faire envoyer la **fiche du projet** (description courte, description, objectifs, site web ; pas de notes, de serveurs ni de dépôts) et les **blocs FAQ** des funnels et des sites web de ce sous-compte.
6. **Consommation et limite :** limite mensuelle en dollars américains (20 $ par défaut) et, en option, limite de jetons.

La clé est stockée chiffrée (AES-256-GCM avec le secret du serveur) et n'est jamais renvoyée au navigateur ; seuls les quatre derniers caractères sont affichés. L'agence peut aussi définir une clé pour tous les sous-comptes dans l'environnement : `PGHL_ANTHROPIC_API_KEY` (elle s'applique quand un sous-compte n'en a pas ; la limite mensuelle reste propre à chaque sous-compte).

<a id="ai-provider-anthropic-or-openai"></a>
## Fournisseur IA : Anthropic ou OpenAI

L'assistant fonctionne avec **Claude** (Anthropic, par défaut) ou **OpenAI** (GPT, via la Responses API), au choix par sous-compte, avec une valeur par défaut définie par l'agence.

- **Paramètres → Assistant IA → Configuration → Fournisseur IA :** « Comme l'agence » (reprend la valeur par défaut de l'agence), « Anthropic (Claude) » ou « OpenAI (GPT) ». Pour OpenAI, vous saisissez une clé d'API OpenAI (depuis [platform.openai.com → API keys](https://platform.openai.com/api-keys), elle commence par `sk-`), vous choisissez un modèle et vous cliquez sur **Tester OpenAI** (vérifie la clé via la Models API, ne consomme aucun jeton). Les champs de la clé et du modèle Anthropic passent au second plan tant qu'OpenAI est sélectionné.
- **Modèles :** GPT-5 mini (par défaut, rapide et peu coûteux), GPT-5.1 (le plus puissant), GPT-5 nano (le moins cher), GPT-4.1 mini (sans réflexion, très rapide, adapté au chat et au téléphone), ou tout autre ID de modèle en texte libre (y compris des modèles affinés comme `ft:gpt-4.1-mini:org::id`). Les modèles de raisonnement tournent au **niveau de réflexion** de leur capacité (par défaut `xhigh`, abaissé à ce que le modèle accepte ; *Paramètres → Fournisseur IA → Niveau de réflexion*, voir [docs/werkstatt.md](werkstatt.md#denkstufe-reasoning-effort)). Réglez les textes courts et l'agent téléphonique plus bas pour économiser du temps et de l'argent.
- **Valeur par défaut de l'agence (Agence → Outils IA → Fournisseur IA) :** fournisseur, modèle et, en option, une clé OpenAI de l'agence, utilisée par tout sous-compte qui n'a ni choix ni clé propres. Ordre des clés pour OpenAI : la clé du sous-compte → la clé de l'agence → `PGHL_OPENAI_API_KEY` dans l'environnement du serveur.
- **Tout passe par le fournisseur choisi :** suggestions de réponse, résumés, chatbot, brouillons d'e-mail, action de workflow « Générer un texte avec l'IA », agent téléphonique, recyclage vidéo et dictée dans l'application (`app.services.aiRun` ne connaît aucun fournisseur en particulier). Les réponses JSON (résumés, chatbot, agent téléphonique, recyclage, dictée) utilisent les **Structured Outputs** chez OpenAI (`text.format: json_schema`, strict quand le schéma le permet) : l'analyse fonctionne donc de la même façon pour les deux.
- **La limite et le journal restent propres à chaque sous-compte :** la limite mensuelle, la limite de la formule SaaS et le journal sous **Consommation et limite** comptent aussi les appels à OpenAI, valorisés aux tarifs publics d'OpenAI (l'entrée en cache coûte moins cher ; un modèle inconnu est prudemment valorisé comme un modèle cher). Les requêtes partent avec `store: false`.
- Les clés sont stockées chiffrées comme la clé Anthropic (AES-256-GCM) et ne sont jamais renvoyées au navigateur (seulement les quatre derniers caractères).

<a id="in-the-inbox-conversations"></a>
## Dans la boîte de réception (Conversations)

- **Proposer une réponse** (à côté des onglets de canal, aussi sur la fiche du contact) : rédige dans le champ de texte un brouillon pour le canal choisi (e-mail avec formule d'appel et de politesse, SMS court, chat décontracté). Vous pouvez ajouter une consigne à l'IA, par ex. « Proposez un rendez-vous mardi ». Rien n'est envoyé tant que vous n'avez pas cliqué sur **Envoyer**.
- **Panneau latéral de l'assistant IA :** **Résumer** (2 à 4 phrases plus la prochaine étape, le résumé reste enregistré), état du chatbot dans cette conversation (actif / transmis à l'équipe avec le motif / en pause) avec **Mettre le bot en pause** ou **Redonner la main au bot**, liens vers l'opportunité ou la tâche créée par le bot.
- Les messages du bot et les brouillons de l'IA sont marqués en violet (« Assistant IA » / « Brouillon IA »).

Ce qui est envoyé : les données du contact (nom, e-mail, téléphone, entreprise, ville, tags, champs personnalisés), les opportunités ouvertes, les 20 derniers messages de la conversation, les connaissances et l'heure actuelle avec l'état des heures d'ouverture.

<a id="live-chat-bot"></a>
## Chatbot en direct

**Paramètres → Assistant IA → Chatbot en direct** (le chat en direct lui-même doit être activé sous Paramètres → Chat en direct) :

| Mode | Comportement |
| --- | --- |
| Désactivé | Le bot ne répond jamais ; uniquement des suggestions pour l'équipe |
| En dehors des heures d'ouverture | Répond seulement en dehors des heures d'ouverture saisies (fuseau horaire du sous-compte) ; la même heure pour « de » et « à » = 24 heures sur 24 |
| Toujours | Répond à chaque message du chat |

Les réponses du bot commencent par 🤖 dans le chat ; si on le lui demande, le bot répond honnêtement qu'il est une IA. Il n'utilise que les connaissances enregistrées et n'invente ni prix ni promesses.

**Ce que le bot sait du visiteur :** uniquement ce chat (depuis le début de la session du visiteur) et le nom. Il ne reçoit ni les e-mails, ni les SMS, ni les autres messages du contact, ni le numéro de téléphone enregistré, l'adresse ou les opportunités : quelqu'un qui tape dans le chat une adresse e-mail connue n'a pas prouvé qu'il s'agit de la sienne ([revue de sécurité, O-2](security-review-2026-10.md#follow-up-fixes-after-0041)). Les suggestions destinées à l'équipe dans la boîte de réception voient toujours tout l'historique.

**Transfert à l'équipe :** le bot écrit le texte de transfert, puis se tait dans cette conversation, envoie un e-mail à l'adresse de l'entreprise (Paramètres → Entreprise) et lance le déclencheur de workflow **« L'assistant IA passe la main à l'équipe »** quand

- le visiteur demande un humain (« parler à un conseiller », « rappelez-moi », « parler à quelqu'un » …),
- un mot-clé apparaît (par défaut : Beschwerde, Reklamation, Anwalt, Kündigung, Datenschutz, c'est-à-dire plainte, réclamation, avocat, résiliation, protection des données ; modifiables librement),
- l'IA elle-même veut passer la main ou n'est pas sûre (confiance minimale, 60 % par défaut),
- le nombre maximal de réponses du bot par conversation est atteint (8 par défaut),
- l'IA est injoignable, renvoie une réponse inexploitable ou la limite mensuelle est atteinte.

Si un membre de l'équipe écrit lui-même dans la conversation, le bot reste à l'écart pendant deux heures. 120 réponses du bot au maximum par heure et par sous-compte.

**Leads :** s'il manque le nom ou l'e-mail, le bot les demande (si l'option est activée) et complète le contact : uniquement les champs vides, et jamais une adresse e-mail qu'un autre contact possède déjà. En cas d'intérêt d'achat, il crée, si vous le souhaitez, une **opportunité** (pipeline et étape choisis) et une tâche « Suivre le lead du chat », une fois par conversation, et prévient l'équipe.

<a id="booking-appointments"></a>
### Réserver des rendez-vous

**Assistant IA → Chatbot en direct → Prise de rendez-vous:** si « Le chatbot du site web peut réserver des rendez-vous » est activé, le bot reçoit les créneaux libres des deux prochaines semaines sur les agendas autorisés (mêmes règles que la page de réservation et l'agent téléphonique IA), peut consulter un jour précis et réserve dès que le visiteur confirme une heure et a donné son prénom, son nom et son e-mail (ou son téléphone). La réponse contient la confirmation avec des liens pour **reporter** et **annuler** ; l'e-mail de confirmation et les rappels de l'agenda partent comme pour toute réservation. Le bot ne réserve jamais sur les agendas payants ni sur ceux qui ont des questions obligatoires, et au maximum deux réservations par contact et par jour (réglable jusqu'à 10). Le choix des agendas que l'IA peut réserver vaut aussi pour les agents IA au niveau de sécurité « Prendre rendez-vous » et pour MCP ; détails dans [booking.md](booking.md#ai-books-appointments).

Techniquement, l'objet JSON de la réponse porte alors un champ `booking` (`action` : `none`, `check_slots` ou `book`, plus `calendar_id`, `date`, `time`) ; après une consultation, le serveur réinterroge le modèle avec le résultat (trois appels au maximum par message) et ajoute lui-même à la réponse l'heure réservée.

Techniquement, le modèle répond à chaque message du chat par un objet JSON fixe (`reply`, `confidence`, `handoff`, `handoff_reason`, `lead {first_name, last_name, email, phone}`, `buying_intent`, `intent_summary`). L'API impose le schéma (Structured Outputs) et le serveur le vérifie aussi strictement : champ inconnu ou manquant, mauvais type, e-mail ou numéro non valide → aucune réponse, mais un transfert.

<a id="e-mail-drafts"></a>
## Brouillons d'e-mail

Avec **« Créer un brouillon de réponse pour les e-mails entrants »**, chaque e-mail arrivé par un webhook reçoit un brouillon dans la conversation (30 par heure au maximum). Les e-mails ne sont **jamais envoyés automatiquement** : vérifiez le brouillon, puis **Envoyer** ou **Abandonner**. Les messages récupérés par la synchronisation IMAP ou par un import ne produisent pas de brouillons.

<a id="workflow-action-generate-ai-text"></a>
## Action de workflow « Générer un texte avec l'IA »

Une consigne avec des variables (`{{contact.first_name}}`, `{{contact.custom.<field>}}` …) ; les données du contact et les 10 derniers messages sont envoyés automatiquement. Le résultat va, au choix,

- dans un champ (champs personnalisés ou entreprise/ville/pays/site web/source), à réutiliser ensuite, par ex. dans des e-mails avec `{{contact.custom.<field>}}`,
- dans un brouillon d'e-mail de la conversation (non envoyé),
- dans une note.

Les erreurs (par ex. limite atteinte) apparaissent dans le journal de l'exécution du workflow.

<a id="ai-phone-agent"></a>
## Agent téléphonique IA

Cet assistant répond aussi au téléphone : **Paramètres → Téléphonie → Agent téléphonique IA** (Twilio nécessaire). Il utilise les connaissances, le modèle et la limite mensuelle définis ici, réserve des rendez-vous, prend des messages et transfère les appels ; chaque tour de parole et le résumé apparaissent sous **Consommation et limite** en tant qu'« Agent téléphonique IA ». Si la limite est atteinte ou si l'assistant est désactivé, l'agent ne décroche pas et la téléphonie normale (transfert ou messagerie vocale) prend le relais. Configuration et déroulement : [self-hosting.md](self-hosting.md#ai-phone-agent).

<a id="prompt-optimizer"></a>
## Optimiseur de prompts

*Agents IA → Tests de prompts* (avec le domaine *Paramètres*) : des cas de test pour les instructions d'un **agent IA**, de l'**agent téléphonique IA** (personnalité et instructions) ou d'un **prompt libre** ; pour chaque cas, un message de client typique et ce qu'une bonne réponse doit faire (« dit que la première consultation est gratuite », « n'invente pas d'horaires d'ouverture »).

- **Tester maintenant :** le modèle répond à chaque cas avec les instructions actuelles, et un second appel, strict, note la réponse (réussi oui/non, de 0 à 10 points, justification). Le résultat reste enregistré pour relancer le même test après chaque changement. Chaque cas coûte deux appels à l'IA (usage `prompt_lab` dans le journal, même limite mensuelle) ; 10 cas au maximum par test.
- **Proposer une amélioration :** à partir des cas en échec, l'IA propose des instructions révisées avec la liste des changements (les faits inventés sont remplacés par des variables telles que `[PREIS]`). Rien ne change tant que vous n'avez pas relu la proposition et cliqué sur **Appliquer** ; l'enregistrement passe par la voie de l'agent ou de l'agent téléphonique (journal, annulation).
- API : `GET|POST /api/prompt-lab`, `PATCH|DELETE /api/prompt-lab/:id`, `POST /api/prompt-lab/:id/run` (`{prompt}` facultatif = tester un brouillon sans l'enregistrer), `POST …/improve`, `POST …/apply` `{instructions}`. MCP : `ghl_prompt_tests`, `ghl_prompt_test_run`. Module `server/modules/prompt-lab.ts`.
- Seuls les agents IA que vous voyez aussi sous *Agents IA* : personne d'autre ne voit l'agent privé d'un collègue (ni les tests qui le concernent), pas même un administrateur ; une clé d'API de sous-compte ne voit que les agents partagés.

## MCP

Outil `ghl_ai_suggest_reply` (`conversation_id` ou `contact_id`, en option `channel`, `instruction`, et avec une clé d'agence `location_id`) : renvoie `{text, subject, channel}` ; n'envoie rien et compte dans la limite mensuelle.

<a id="costs-log-and-security"></a>
## Coûts, journal et sécurité

- **Chaque appel est journalisé** (usage, modèle, jetons en entrée/sortie/cache, coût, durée, erreur) ; **Consommation et limite** affiche le total du mois, la répartition par usage et les derniers appels. Les coûts sont estimés d'après les tarifs publics d'Anthropic ; c'est la facture d'Anthropic qui fait foi.
- **Limite mensuelle :** une fois atteinte, l'assistant refuse tout nouvel appel (message dans la boîte de réception et dans le journal du workflow ; le chatbot passe la main à l'équipe).
- **Prompt caching :** les règles fixes et les connaissances sont placées au début du prompt système et mises en cache ; les requêtes répétées ne les paient qu'en partie (visible sous « dont depuis le cache »).
- **Secrets :** avant l'envoi, les clés d'API, jetons, mots de passe (« Passwort: … »), numéros de carte et IBAN sont retirés de tous les textes ; les champs personnalisés portant un nom comme `passwort`, `token`, `iban`, `zugang` ne sont pas envoyés du tout.
- Les **erreurs** d'Anthropic (clé non valide, limite de débit, surcharge, requête refusée) apparaissent sous forme d'un message d'erreur d'HyperLevel ; en cas de surcharge, une nouvelle tentative est faite.
- Pour Sonnet 5.5 et Opus 5.5, le repli côté serveur d'Anthropic en cas de refus pour raison de sécurité est activé (`fallbacks: "default"`, bêta `server-side-fallback-2026-07-01`) ; si le compte ne connaît pas cette bêta, la requête est relancée sans elle.

## API

| Méthode | Chemin | Domaine | Rôle |
| --- | --- | --- | --- |
| GET | `/api/ai/status` | tous | `{enabled, bot_mode, assistant_name}` |
| GET/PUT | `/api/ai/settings` | Paramètres | Lire/enregistrer les réglages (`api_key` pour la définir, `api_key: null` pour la retirer) |
| POST | `/api/ai/test` | Paramètres | Vérifier la clé (`{api_key?, model?}`) |
| GET/PUT | `/api/ai/provider` | Paramètres | Fournisseur IA `{provider: "" \| anthropic \| openai, openai_model, openai_key}` (la clé n'est jamais renvoyée) |
| POST | `/api/ai/provider/test` | Paramètres | Vérifier la clé OpenAI (`{openai_key?, model?}`) |
| GET/PUT | `/api/agency/ai-provider` | Administration | Fournisseur, modèle et clé OpenAI par défaut de l'agence |
| GET | `/api/ai/usage?limit=` | Paramètres | Total du mois, par usage, derniers appels |
| GET/PUT | `/api/ai-booking/settings` | Paramètres | Réserver des rendez-vous : `{chat_bot, calendars, per_contact_day}` plus les agendas avec `bookable` ([booking.md](booking.md#ai-books-appointments)) |
| POST | `/api/ai/suggest` | Conversations | `{conversation_id \| contact_id, channel?, instruction?}` → `{text, subject, channel}` |
| POST | `/api/ai/summarize` | Conversations | `{conversation_id}` → `{summary, next_step}` |
| GET/PATCH | `/api/ai/conversations/:id` | Conversations | État du bot et résumé ; PATCH `{bot_status: active \| paused}` |
