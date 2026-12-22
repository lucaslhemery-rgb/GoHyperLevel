[English](email-marketing.md) · [Deutsch](email-marketing.de.md) · [Español](email-marketing.es.md) · **Français**

<a id="e-mail-marketing-tests-segments-templates-and-deliverability"></a>
# E-mail marketing : tests, segments, modèles et délivrabilité

Des campagnes aussi poussées que chez Klaviyo, ActiveCampaign ou Brevo, sans services supplémentaires. Tout se trouve sous **Campagnes** : l'onglet *Campagnes* (avec test A/B, rappel et heure d'envoi dans le brouillon), *Segments*, *Galerie de modèles*, *Modèles*, *Délivrabilité* et *Liens déclencheurs*. Les pages se chargent séparément, le reste de l'application ne s'alourdit donc pas.

- [Mode simple](#simple-mode)
- [Tests A/B](#ab-tests)
- [Rappel aux non-ouvreurs](#reminder-to-non-openers)
- [Envoyer à la meilleure heure](#send-at-the-best-time)
- [Segments par comportement](#segments-by-behavior)
- [Campagnes WhatsApp avec des modèles](#whatsapp-campaigns-with-templates)
- [Panier abandonné](#abandoned-cart)
- [Galerie de modèles](#template-gallery)
- [Délivrabilité](#deliverability)
- [Centre de préférences dans le pied de page](#preference-center-in-the-footer)
- [API REST et MCP](#rest-api-and-mcp)
- [Pour les développeurs](#for-developers)

<a id="simple-mode"></a>
## Mode simple

En [mode simple](theming.md#einfach-modus), le brouillon de campagne n'affiche que le nom, le canal, l'objet, le contenu, la liste intelligente, les tags, le test et l'envoi. Derrière **Plus de champs** se trouvent : le nom de l'expéditeur et *Le texte est en HTML*, le segment ainsi que « Avec l'un de ces tags » / « Sans les tags », **Test A/B et rappel aux non-ouvreurs** et **Heure d'envoi par contact et vitesse**. Chaque zone s'ouvre d'elle-même dès qu'un réglage y est fait. Dans l'éditeur d'e-mails, les couleurs, les espacements, l'alignement et l'aspect des boutons d'un bloc, d'une section et de l'e-mail entier se trouvent sous **Apparence** (ouverte dès que quelque chose diffère de la valeur par défaut). Le mode pro affiche tout comme avant.

<a id="ab-tests"></a>
## Tests A/B

Dans le brouillon d'une **campagne e-mail** → carte **Test A/B** → *Tester l'objet ou le contenu*.

| Réglage | Signification |
| --- | --- |
| Variantes | A (l'original) et 1 à 3 autres. Chaque variante a un **objet**, éventuellement un **nom d'expéditeur** (l'adresse reste la même) et éventuellement **son propre contenu** (dans l'éditeur d'e-mails ; *Créer un contenu propre à cette variante* part d'une copie de l'original). Une variante doit différer de l'original sur au moins un point. |
| Groupe de test | 5 à 50 % des destinataires (20 % par défaut), répartis à parts égales entre les variantes. Les groupes sont aléatoires mais reproductibles (le même brouillon donne la même répartition). Chaque variante a besoin d'au moins 2 destinataires, sinon la campagne part à tout le monde sans test (la raison est indiquée dans le résultat). |
| Gagnante selon | Les **ouvertures** (personnes), les **clics** ou le **chiffre d'affaires** (factures payées du contact dans les 14 jours suivant l'e-mail). La comparaison se fait par destinataire, pas sur le nombre brut. Les ouvertures automatiques (Apple Mail, proxy d'images de Gmail, scanners) ne comptent jamais. |
| Temps d'attente | De 1 heure à 14 jours (24 heures par défaut). |

**Déroulement :** à l'envoi, les e-mails de test partent au groupe de test et tous les autres destinataires attendent (statut *attend la variante gagnante*, la campagne affiche *Test A/B en cours*). Une fois le temps d'attente écoulé, le serveur détermine la gagnante et l'envoie à tous ceux qui attendaient. En cas d'égalité, la mesure suivante départage (les clics, puis les ouvertures), puis la première lettre dans l'ordre alphabétique ; sans le moindre événement, c'est l'original qui part.

**Résultat :** dans la campagne, la carte *Test A/B : résultat* indique pour chaque variante les envois, les ouvertures, les clics, les acheteurs, le chiffre d'affaires et une appréciation face à l'original (« nettement meilleure », « aucune différence nette », « trop tôt », probabilité d'être meilleure). Tant que le test attend, vous pouvez **désigner la gagnante tout de suite** (automatiquement, ou en fixant une variante avec « Envoyer B »). Ensuite, la décision est définitive. Dans le brouillon, *Tester* envoie une variante précise à un contact de test si vous le souhaitez.

<a id="reminder-to-non-openers"></a>
## Rappel aux non-ouvreurs

Carte **Rappel aux non-ouvreurs** dans le brouillon (ou plus tard sur une campagne en cours ou envoyée) : nouvel **objet**, délai (de 1 heure à 30 jours, par défaut 72 heures après la fin de l'envoi), éventuellement un autre nom d'expéditeur.

- Le rappel s'adresse aux personnes qui ont reçu l'e-mail et **n'ont eux-mêmes ni ouvert l'e-mail ni cliqué**. Un logiciel de messagerie qui charge des images en arrière-plan ne compte pas comme une ouverture : ces lecteurs ne sont donc pas écartés par erreur.
- Le rappel devient une campagne à part entière (marquée *Rappel* dans la liste). Il ne part qu'une fois et ne relance pas de nouveau. Toute personne qui s'est désabonnée entre-temps, a activé « Ne pas déranger » ou retiré son consentement est ignorée, comme pour toute campagne.
- Sur une campagne dont l'envoi est terminé, il y a aussi **Envoyer maintenant aux non-ouvreurs**. Sans non-ouvreurs, aucun rappel n'est créé (la raison est indiquée dans la carte).

<a id="send-at-the-best-time"></a>
## Envoyer à la meilleure heure

Sous *Envoi* → **Heure d'envoi** → *Au meilleur moment pour chaque contact*. Dans les 24 heures, chaque contact reçoit l'e-mail à l'heure à laquelle il ouvre habituellement ses e-mails.

- La base, ce sont les **ouvertures par des personnes** (table `email_events`, sans ouvertures automatiques) des derniers mois : pour chaque contact, une répartition horaire dans le fuseau du projet, lissée sur les heures voisines (une seule ouverture à 3 h du matin ne fait pas une meilleure heure).
- **Solution de repli :** les contacts sans données propres reçoivent l'heure la plus populaire de tout le projet et, sans aucune donnée, l'*heure d'envoi par défaut* (*Délivrabilité → Paramètres*, 10 h par défaut).
- L'envoi est étalé avec un décalage fixe en minutes, différent pour chaque contact (pas de rafale à l'heure pile). Toute personne déjà dans son heure reçoit l'e-mail immédiatement ; les autres à la prochaine heure qui correspond, au plus tard après 24 heures. L'heure est calculée une fois au lancement (pour les tests A/B, au moment de l'envoi de la gagnante).
- *Afficher la répartition* montre à l'avance combien de destinataires tombent sur chaque heure et de combien de données on dispose. Les changements d'heure sont pris en compte par mois ; au milieu d'un mois, une heure peut être décalée.
- Peut se combiner avec la programmation (*Programmé pour*) et avec le plan de montée en charge.

<a id="segments-by-behavior"></a>
## Segments par comportement

**Campagnes → Segments** (REST : `/api/segments`). Un segment est une audience enregistrée faite de **conditions**, combinées avec *toutes* (ET) ou *au moins une* (OU) ; les groupes peuvent s'imbriquer jusqu'à 4 niveaux (60 conditions au plus), et chaque condition comme chaque groupe peut être inversé avec *non*. En bas, le segment montre **en direct** combien de contacts correspondent, avec des exemples.

| Condition | Exemple |
| --- | --- |
| Comportement face aux e-mails | a ouvert / cliqué / pas ouvert / reçu : n'importe quelle campagne ou une campagne précise, au cours des N derniers jours |
| Achat | a acheté (un produit précis) / n'a pas acheté, au cours des N derniers jours |
| Page visitée | la page d'entrée d'une visite contient `/preise`, au cours des N derniers jours (d'après le suivi des visiteurs de l'[attribution](growth.md) : funnels, sites web, liens avec UTM) |
| Formulaire | a envoyé / n'a pas envoyé un formulaire précis |
| Tag, champ de contact | tag présent ; le champ est / contient / commence par / est vide / est supérieur à / est antérieur à une date …, champs personnalisés compris |
| Consentement | le consentement pour l'e-mail, le SMS ou WhatsApp existe / manque (le verdict du contrôle avant envoi) |
| Dernière activité, création | au cours des N derniers jours / il y a plus de N jours ; jamais actif |
| Intérêt pour les e-mails | actif au cours des N derniers jours / n'ouvre jamais alors qu'au moins X e-mails sont arrivés |
| Vérification d'adresse, Ne pas déranger | l'adresse est correcte / risquée / non valide / non vérifiée ; porte « Ne pas déranger » |
| Autre segment | est membre d'un autre segment enregistré |

**Démarrages rapides** dans la boîte de dialogue : *A cliqué, mais n'a pas acheté*, *Sans ouverture depuis longtemps*, *Nouveaux dans la liste*, *A visité la page des prix, sans acheter*, *Lecteurs actifs*.

**Comment les utiliser :**
- **Dans les campagnes :** carte *Destinataires* → *Segment (comportement)*. Le segment se combine avec les tags et la liste intelligente (tout doit être vrai). Le contrôle avant envoi s'applique comme toujours : le consentement, « Ne pas déranger » et la vérification d'adresse passent encore en premier.
- **Dans les workflows :** déclencheurs **Un contact entre dans un segment** et **… quitte un segment** (`segment.entered`, `segment.left`). Pour cela, activez *Suivre les entrées et les sorties* sur le segment ; l'appartenance est recalculée toutes les 5 minutes. À l'activation (et après un changement de définition), les membres du jour sont seulement notés et ne déclenchent rien.
- *Lancer une campagne* crée tout de suite un brouillon à partir du segment ; *Voir les contacts* liste les membres.

Un segment ne peut pas être supprimé tant qu'il est utilisé par un brouillon, une campagne programmée ou en cours, un workflow actif ou un autre segment. S'il est tout de même supprimé, une campagne qui l'utilise n'atteint personne (jamais tout le monde).

<a id="whatsapp-campaigns-with-templates"></a>
## Campagnes WhatsApp avec des modèles

Canal **WhatsApp** dans la campagne. Ce qui est envoyé est un **modèle approuvé** par Meta (la connexion et les modèles viennent de *Paramètres → Canaux*, voir [meta-channels.md](meta-channels.md)). Les valeurs des variables du modèle peuvent contenir des champs de fusion (`{{contact.first_name|du}}`).

- Le serveur lit la **catégorie** auprès de Meta ; elle ne vient jamais du navigateur. Les modèles **marketing** sont de la publicité : seuls les contacts avec un **consentement WhatsApp** valide reçoivent le message (le [contrôle avant envoi](consent.md)). Les **modèles de service (Utility)** n'exigent aucun consentement publicitaire ; « Ne pas déranger » et les numéros manquants restent toutefois exclus. Les **modèles de code à usage unique (Authentication)** ne peuvent pas être envoyés en campagne.
- Les modèles absents ou non approuvés, les variables non remplies et l'absence de connexion sont refusés avant l'envoi avec un message clair. Le décompte des destinataires indique combien sont ignorés faute de consentement.
- La vitesse, la programmation et les segments s'appliquent comme pour l'e-mail ; le test A/B, le rappel et l'heure d'envoi n'existent que pour l'e-mail.

<a id="abandoned-cart"></a>
## Panier abandonné

Déclencheur **Paiement abandonné (panier abandonné)** (`checkout.abandoned`) et modèle de workflow **Série panier abandonné** (*Automatisations → Nouveau workflow*).

- Stripe signale `checkout.session.expired` quand une page de paiement non réglée expire au bout de 24 heures. **Activez cet événement dans le webhook Stripe** (voir [stripe.md](stripe.md)). Seuls les achats de produits de ce projet sont pris en compte, pas les liens de facture.
- Le contact est reconnu à son adresse e-mail (venue du paiement ou du lien d'achat). Une adresse inconnue ne crée un contact que si *Délivrabilité → Paramètres → Panier abandonné* l'autorise ; par défaut : non. Toute personne qui a acheté le produit entre-temps ne reçoit rien.
- La **boutique en ligne** ([store.md](store.md#abandoned-carts)) signale aussi `checkout.abandoned` : un panier avec une adresse e-mail et sans commande payée après le délai défini (60 minutes par défaut). `{{event.recovery_url}}` mène alors au paiement avec le panier, `{{event.source}}` vaut `store`.
- Le contact reçoit le tag `warenkorbabbruch` (l'achat le retire). L'événement contient `{{event.product_name}}`, `{{event.recovery_url}}` (lien vers la page d'achat), `{{event.amount_cents}}` et `{{event.currency}}`.
- Le modèle envoie trois e-mails de la galerie de modèles (E-commerce : *Warenkorb: du hast etwas vergessen* (« Panier : vous avez oublié quelque chose »), *noch unsicher?* (« encore une hésitation ? »), *letzte Erinnerung* (« dernier rappel »)) après 0, 2 et 5 jours. Après chaque attente, un objectif vérifie si le tag est toujours là ; toute personne qui a acheté entre-temps quitte la série. Les e-mails publicitaires exigent ici aussi un consentement valide.

<a id="template-gallery"></a>
## Galerie de modèles

**Campagnes → Galerie de modèles** : 60 modèles allemands prêts à l'emploi et responsives, répartis en 13 catégories : Newsletter, Offre et remise, Bienvenue, Événement et invitation, Webinaire, Formation, Facture et paiement, Fêtes et saisons, B2B et vente, Coach et conseil, Artisanat et services, E-commerce, Avis et réactivation.

- **Recherche** dans le nom, la description et les mots-clés (tolérante aux trémas : « gruesse » trouve « Grüße ») ; les nombres affichés sur les catégories suivent la recherche.
- Un clic ouvre l'**aperçu** (ordinateur et smartphone, avec des données d'exemple). *Créer une campagne avec ce modèle* ou *Enregistrer parmi mes modèles* (apparaît sous *Modèles*). Dans le brouillon de campagne, *Choisir dans la galerie* place le modèle dans la campagne en cours (avec, au choix, l'objet du modèle).
- Les modèles sont des mises en page tout à fait ordinaires de l'[éditeur d'e-mails](email-builder.md) : vous pouvez tout modifier ensuite. Ils ont un texte d'aperçu, un pied de page avec adresse et lien de désabonnement, un contraste suffisant et de grandes zones tactiles. *Sie* / *du* (vouvoiement ou tutoiement en allemand) et *Service* (facture, commande : pas de publicité) sont indiqués sur le modèle.

<a id="deliverability"></a>
## Délivrabilité

**Campagnes → Délivrabilité** (la vérification SPF, DKIM et DMARC du domaine d'envoi est décrite dans [deliverability.md](deliverability.md)).

**Réputation.** Taux de rebonds, de plaintes et de désabonnements des e-mails de campagne : au global, **par campagne, par domaine destinataire et par semaine** (de 30 jours à 1 an) :

| Valeur | Alerte à partir de | Critique à partir de |
| --- | --- | --- |
| Rebonds | 2 % | 5 % |
| Plaintes pour spam | 0,1 % | 0,3 % |
| Désabonnements | 0,5 % | 1 % |

Sous 100 e-mails envoyés, les taux ne disent pas grand-chose (« trop peu de données ») ; seules plusieurs plaintes alertent tôt. Chaque alerte dit quoi faire. Les désabonnements sont attribués au dernier e-mail de campagne que le contact a reçu dans les 7 jours précédents. L'alerte apparaît aussi dans la campagne et dans la fenêtre d'envoi.

**Plan de montée en charge.** Les nouveaux domaines d'envoi ont besoin de temps. Le plan (*Doux*, environ 6 semaines à partir de 20 e-mails par jour ; *Standard*, environ 4 semaines à partir de 50 ; *Rapide*, environ 2,5 semaines à partir de 100) limite les **e-mails de campagne par jour** et relève la limite chaque jour jusqu'au fonctionnement normal. Les campagnes s'y tiennent à l'envoi ; ce qui ne rentre plus part le lendemain, et les contacts qui ont ouvert des e-mails le plus récemment passent en premier. Si les valeurs deviennent critiques, **la limite est divisée par deux**. *Mettre en pause* lève la limite jusqu'à la reprise.

**Hygiène de la liste.**
- **Soft bounces répétés:** à partir de 3 échecs de distribution consécutifs (réglable de 2 à 10, sur 90 jours), l'adresse passe en « Ne pas déranger » : automatiquement chaque heure ou d'un clic (*Tout exclure*).
- **Segment sunset :** les contacts qui reçoivent des e-mails depuis N mois (6 par défaut) sans jamais ouvrir ni cliquer, réunis dans un segment créé automatiquement, *Sunset : pas ouvert depuis longtemps*, avec au choix le tag `inaktiv`. Envoyez d'abord un e-mail de réactivation, puis faites le ménage.

**Vérification des adresses.** Elle contrôle l'orthographe, la capacité du domaine à recevoir des e-mails (**MX**, avec un enregistrement A en repli ; « null MX » = non valide), les **domaines jetables**, les **adresses de fonction** (`info@`, `support@` …) et propose une correction pour les fautes de frappe dans les domaines connus (`gmial.com`). Résultat : *Correcte*, *risquée* (l'e-mail arrive, mais l'adresse est douteuse) ou *non valide* (rebond). Les nouveaux contacts sont vérifiés en arrière-plan ; les campagnes écartent les adresses non valides (réglable aussi pour les jetables et les adresses de fonction). Une panne DNS ne rend jamais une adresse non valide. *Marquer les non valides* leur ajoute le tag *E-Mail prüfen* (« vérifier l'e-mail ») ; *Vérifier des adresses à la main* teste jusqu'à 200 adresses immédiatement. Les requêtes DNS ne s'exécutent que sur le serveur en service (les tests et les exécutions hors ligne contrôlent l'orthographe et les listes de mots).

**Paramètres :** limite de rebonds temporaires, exclusion automatique, nombre de mois avant « inactif », règles de la vérification des adresses, heure d'envoi par défaut, panier abandonné pour les adresses inconnues.

<a id="preference-center-in-the-footer"></a>
## Centre de préférences dans le pied de page

Le [centre de préférences](consent.md) (choisir des sujets et des canaux au lieu de se désabonner complètement) est lié automatiquement dans les e-mails de campagne **à côté de « Se désabonner »** tant que l'option *Paramètres → Consentement → Les e-mails publicitaires renvoient vers la page de préférences* est activée. Dans l'éditeur, le texte du lien se modifie dans le bloc de pied de page (*Lien de préférences*) ; si vous placez votre propre lien avec `{{preferences_url}}`, vous n'en recevez pas un second. Le lien de désabonnement reste dans tous les cas ; le suivi ne redirige aucun des deux liens.

<a id="conditional-content"></a>
## Contenu conditionnel

Dans chaque e-mail, SMS, message de workflow et document avec des variables, vous pouvez lier des passages à des conditions ; dans l'éditeur d'e-mails, il suffit de l'écrire dans un bloc de texte :

```
{{#if contact.tags has "VIP"}}Dein VIP-Rabatt: 20 %{{else}}Jetzt 10 % sichern{{/if}}
{{#if contact.city == "Köln"}}Besuch uns in der Ehrenstraße!{{/if}}
{{#if contact.custom.budget >= 5000}}…{{/if}}   {{#unless contact.phone}}Bitte Telefonnummer nachtragen.{{/unless}}
```

- **Opérateurs :** `==`, `!=`, `contains`/`enthält` (le texte contient), `has`/`hat` (la liste contient, par ex. des tags), `>`, `>=`, `<`, `<=` (nombres) ; sans opérateur, le champ doit seulement être rempli, `not`/`!` placé devant inverse la condition. La casse ne compte pas. Un opérateur en toutes lettres est précédé d'une espace (`contact.tags has "VIP"`, pas `contact.tagshas "VIP"`).
- Les blocs peuvent être imbriqués et comporter un `{{else}}` ; un bloc incomplet reste tel quel (le message ne casse jamais). Les modèles de plus de 2 millions de caractères ne sont pas évalués et partent sans changement.
- Sur les sites web, la même chose existe avec les paramètres du lien : `{{#if url.quelle == "facebook"}}…{{/if}}` ([sites.md](sites.md#seo--access)).
- Côté technique : `services/template-conditions.ts` (analyseur, pur, linéaire : un lecteur de balises écrit à la main au lieu d'une expression régulière avec retour arrière, pour qu'un modèle piégé ne puisse pas bloquer le serveur), branché via `templatePass` dans `core/template.ts` par `modules/template-conditions.ts` ; tests dans `tests/gaps-sites-marketing.test.ts` et `tests/sec-w10b-template.test.ts`.

<a id="rest-api-and-mcp"></a>
## API REST et MCP

| Endpoint | Rôle |
| --- | --- |
| `GET /api/campaigns/:id/ab` | Résultats du test A/B (variantes, taux, appréciation, statut) |
| `POST /api/campaigns/:id/ab/winner` `{key?}` | Désigner la gagnante maintenant (automatiquement sans `key`), tant que le test attend |
| `POST/DELETE /api/campaigns/:id/resend` | Mettre en place le rappel aux non-ouvreurs (`{subject, after_hours, sender_name?, now?}`) ou le retirer |
| `GET /api/campaigns/:id/sto` | Répartition des heures d'envoi pour la sélection actuelle de destinataires |
| `PATCH /api/campaigns/:id` | en plus : `ab`, `resend`, `send_mode` (`now`/`sto`), `sender_name`, `wa_template` `{name, language, values}` ; `filter.segment_id` |
| `GET/POST /api/segments`, `GET/PATCH/DELETE /api/segments/:id`, `GET /api/segments/meta`, `POST /api/segments/count`, `GET /api/segments/:id/contacts`, `POST /api/segments/:id/count` | Segments ; `count` compte une définition non enregistrée `{definition}` |
| `GET /api/email-gallery?q=&category=`, `GET /api/email-gallery/:key`, `POST /api/email-gallery/:key/use` `{target: 'template'\|'campaign', campaign_id?, name?}` | Galerie de modèles |
| `GET/POST/PUT/DELETE /api/deliverability/warmup` | Plan de montée en charge (`{plan: conservative\|standard\|fast, domain?}`, `{paused}`) |
| `GET /api/deliverability/reputation?days=` | Taux par campagne, domaine et semaine, avec seuils et alertes |
| `GET/PUT /api/deliverability/settings` | Réglages d'hygiène, de vérification des adresses, d'heure d'envoi et de panier abandonné |
| `GET /api/deliverability/hygiene`, `POST …/hygiene/suppress`, `POST …/hygiene/sunset` | Rebonds temporaires et sunset |
| `POST /api/email-validation/check` `{emails}`, `GET …/summary`, `POST …/scan`, `GET …/issues?verdict=`, `POST …/tag` | Vérification des adresses |

Outils MCP : `ghl_campaign_ab_results` (résultat A/B et rappel), `ghl_list_segments`, `ghl_segment_count`, `ghl_save_segment`, `ghl_email_gallery` (lister, chercher, reprendre un modèle), `ghl_deliverability_report`. Permissions : domaine *Campagnes* ; les segments et la galerie sont visibles par toute personne ayant un accès en lecture.

<a id="for-developers"></a>
## Pour les développeurs

La logique et la base de données sont séparées, chaque fonction a son propre module : aucune fonction ne vit dans `server.ts` ni dans l'état.

| Fichier | Contenu |
| --- | --- |
| `server/services/mk-ab.ts`, `mk-resend.ts` | Configuration, répartition, gagnante (pur) et les chiffres issus de la base de données |
| `server/services/mk-sto.ts` | Répartition horaire, lissage, meilleure heure, heure d'envoi par contact |
| `server/services/mk-segments.ts`, `modules/mk-segments.ts` | Valider la définition, la traduire en **une** condition SQL, compter, surveiller |
| `server/services/campaign-run.ts` | Boucle d'envoi : audience, répartition, limite de montée en charge, heure d'envoi, WhatsApp, gagnante, rappel |
| `server/services/mk-warmup.ts`, `mk-reputation.ts`, `mk-hygiene.ts`, `mk-validate.ts`, `modules/mk-deliverability.ts` | Délivrabilité |
| `server/services/mk-whatsapp.ts` | Vérification du modèle WhatsApp d'une campagne |
| `server/services/mk-gallery*.ts`, `modules/mk-gallery.ts` | Modèles (briques, thèmes, 60 mises en page), recherche, aperçu |
| `server/modules/mk-abandoned.ts` | Déclencheur `checkout.abandoned` via `app.services.stripeTaps` et le modèle de workflow |
| `web/src/pages/Segments.tsx`, `EmailGallery.tsx`, `Deliverability*.tsx`, `CampaignAb.tsx`, `CampaignExtras.tsx` | Interface (les segments, la galerie et la délivrabilité ne sont chargés qu'à l'ouverture de l'onglet) |

**Chaque destinataire exactement une fois :** avant l'envoi, le destinataire est réservé (statut *envoi en cours*) ; une seconde exécution d'envoi au même moment (« Envoyer » et le planificateur) l'ignore. Une campagne n'est terminée que lorsque plus rien n'attend ni n'est en vol. Un message qui était en vol au moment d'un redémarrage du serveur n'est pas renvoyé (le fournisseur l'a peut-être déjà accepté) : au bout de 30 minutes, il apparaît dans la liste en *Erreur* avec « Versand unterbrochen » (« envoi interrompu »).

Tests : `tests/mk-*.test.ts` (gagnante A/B, rappel, heure d'envoi, segments et décompte, panier abandonné, limites de montée en charge, seuils, vérification des adresses, WhatsApp, galerie, lien de préférences) et le cloisonnement entre locataires dans `tests/tenant-isolation.test.ts` (jeux de données dans `tests/security-fixtures.ts`).
