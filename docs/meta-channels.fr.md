[English](meta-channels.md) · [Deutsch](meta-channels.de.md) · [Español](meta-channels.es.md) · **Français**

<a id="whatsapp-messenger--instagram"></a>
# WhatsApp, Messenger et Instagram

WhatsApp Business (Cloud API), Facebook Messenger et Instagram Direct arrivent directement dans **Conversations**, avec les e-mails, les SMS et le chat en direct. Chaque sous-compte connecte son propre numéro et une ou [plusieurs pages avec leurs comptes Instagram](#multiple-pages-and-instagram-accounts).

- **Boîte de réception :** une icône de canal sur chaque conversation et chaque message, un filtre par canal, les images, messages vocaux, vidéos et documents directement dans le message, les positions sous forme de lien vers une carte, et le statut *envoyé → distribué → lu* (ou *échec* avec le motif).
- **Répondre :** le champ de saisie affiche les onglets *WhatsApp*, *Messenger* ou *Instagram*. Il indique si la fenêtre de 24 heures est ouverte. En dehors de la fenêtre, WhatsApp propose les **modèles** approuvés (aperçu, variables à remplir).
- **Contacts :** les expéditeurs WhatsApp sont reconnus à leur numéro de téléphone (E.164, comme dans le module des contacts) : les contacts existants sont réutilisés et ne sont pas renommés. Les expéditeurs Messenger/Instagram reçoivent une fiche contact portant le nom du profil Meta (dans la mesure où Meta le communique) et le tag `messenger` ou `instagram` ; l'application mémorise la correspondance PSID/IGSID → contact.
- **Automatisations :** le déclencheur « Message reçu » avec le canal *WhatsApp/Messenger/Instagram* ; l'action **« Envoyer un message WhatsApp »** (du texte dans la fenêtre de 24 heures, sinon un modèle, ou toujours l'un des deux ; les variables comme `{{contact.first_name}}` fonctionnent). « STOP » active « Ne pas déranger ».
- **API et MCP :** `POST /api/messages` avec `channel: whatsapp|messenger|instagram`, les modèles via `POST /api/messages/meta` ; les outils MCP `ghl_send_message` (tous les canaux), `ghl_list_whatsapp_templates`, `ghl_send_whatsapp`.

Condition préalable : HyperLevel doit être accessible à une adresse **https** publique (`PGHL_BASE_URL`), sans quoi Meta ne peut pas livrer les messages.

<a id="1-create-the-meta-app"></a>
## 1. Créer l'application Meta

1. Disposez d'un portefeuille d'entreprise sur [business.facebook.com](https://business.facebook.com) (faites-le vérifier plus tard pour obtenir des limites plus élevées).
2. Sur [developers.facebook.com](https://developers.facebook.com/apps) → **Créer une application** → cas d'utilisation *Autre* → type **Entreprise** → reliez-la au portefeuille d'entreprise.
3. **Paramètres de l'application → Général :** copiez la **clé secrète de l'application**. Elle se saisit dans HyperLevel sous **Paramètres → Canaux → Clé secrète de l'application**. Sans elle, HyperLevel n'accepte aucun message : chaque livraison est vérifiée à l'aide de la signature `X-Hub-Signature-256`.

## 2. WhatsApp Business

1. Dans l'application, **Ajouter un produit → WhatsApp**. Sous **WhatsApp → Configuration de l'API**, ajoutez un numéro à vous (ou utilisez le numéro de test pour essayer). Ce numéro ne doit pas être utilisé en même temps dans l'application WhatsApp ordinaire.
2. Au même endroit, copiez l'**identifiant du numéro de téléphone** (*Phone number ID*, pas le numéro lui-même) et l'**identifiant du compte WhatsApp Business** (*WhatsApp Business Account ID*).
3. Créez un **jeton permanent** (le jeton affiché sur la page de l'API expire au bout de 24 heures) :
   - Paramètres de l'entreprise → **Utilisateurs → Utilisateurs système** → *Ajouter* (rôle Admin).
   - *Attribuer des actifs* : l'application et le compte WhatsApp (contrôle total).
   - *Générer un nouveau jeton* : choisissez l'application, l'expiration **Jamais**, les autorisations `whatsapp_business_messaging` et `whatsapp_business_management`.
4. Dans HyperLevel, **Paramètres → Canaux** : saisissez l'identifiant du numéro de téléphone, l'identifiant du compte et le jeton → **Enregistrer** → **Tester la connexion** (affiche le nom d'affichage, le numéro et l'évaluation de qualité).
5. **Webhook :** dans l'application, sous **WhatsApp → Configuration → Modifier le webhook**, saisissez l'**URL de rappel** (`https://<domain>/hooks/meta/<locationId>`) et le **verify token** fournis par HyperLevel → *Vérifier et enregistrer*. Abonnez-vous ensuite au champ de webhook **`messages`**.
   Sinon, **« S'abonner aux webhooks chez Meta »** dans HyperLevel définit l'URL de rappel pour ce seul compte WhatsApp (webhook override) et abonne l'application au compte ; l'abonnement au champ `messages` reste à faire dans l'application.
6. Passez l'application en mode **En ligne**. En mode développement, les messages ne partent que vers les numéros de test enregistrés (erreur « not allowed to send to this number »).
7. Dans le **WhatsApp Manager**, ajoutez un moyen de paiement et créez des **modèles** (catégorie Marketing, Utilitaire ou Authentification). Les modèles approuvés apparaissent dans HyperLevel au bout de quelques minutes (la liste est mise en cache pendant 5 minutes). Sont pris en charge les en-têtes de texte, les en-têtes image/vidéo/document (par lien https), les variables `{{1}}` ou nommées `{{vorname}}`, ainsi que les boutons de réponse, d'appel et de lien.

<a id="3-facebook-messenger-and-instagram-direct"></a>
## 3. Facebook Messenger et Instagram Direct

1. La page Facebook appartient au portefeuille d'entreprise ; le compte professionnel Instagram est lié à la page. Dans l'application Instagram : **Paramètres → Messages et réponses aux stories → Outils connectés → Autoriser l'accès aux messages**.
2. Dans l'application Meta, **Ajouter un produit → Messenger** (pour Instagram, ajoutez aussi **Instagram** avec *Facebook Login*).
3. **Jeton de page :** attribuez la page comme actif à l'utilisateur système et générez un jeton (expiration *Jamais*) avec `pages_messaging`, `pages_manage_metadata`, `pages_show_list` et, pour Instagram, `instagram_basic` et `instagram_manage_messages`.
4. Saisissez dans HyperLevel l'**identifiant de la page** (page → À propos → Transparence de la Page) et l'**identifiant du compte Instagram** (dans l'explorateur de l'API Graph : `GET /<page-id>?fields=instagram_business_account`), ainsi que le jeton → Enregistrer → Tester la connexion.
5. **Webhooks :** sous **Messenger → Paramètres → Webhooks** (objet *Page*) et pour l'objet **Instagram**, saisissez la même URL de rappel et le même verify token. Champs : `messages`, `messaging_postbacks`, `message_deliveries`, `message_reads` (et, en option, `message_reactions`).
6. La page doit abonner l'application : **« S'abonner aux webhooks chez Meta »** dans HyperLevel s'en charge (`POST /<page-id>/subscribed_apps`) ; sinon, utilisez « Ajouter une page » dans les paramètres Messenger de l'application.
7. Pour recevoir les messages de n'importe quelle personne, l'application doit passer le **contrôle app** (accès avancé) pour `pages_messaging` et `instagram_manage_messages`. D'ici là, elle ne fonctionne qu'avec les personnes qui ont un rôle dans l'application.

Les noms proviennent du profil Meta (`first_name/last_name` ou `name/username`). Si l'autorisation manque, le contact s'appelle « Contact Messenger » ou « Contact Instagram » et peut être renommé.

<a id="multiple-pages-and-instagram-accounts"></a>
## Plusieurs pages et comptes Instagram

Un sous-compte peut connecter **plusieurs pages Facebook** (chacune avec un compte Instagram lié), par exemple une page par agence locale ou par marque. Sous **Paramètres → Canaux → Pages et comptes Instagram** → *+ Autre page* : saisissez l'identifiant de la page, au besoin celui du compte Instagram, et le jeton de **cette** page ; *Tester la connexion* lit les noms et noms d'utilisateur de toutes les pages, et *S'abonner aux webhooks chez Meta* abonne chacune d'elles.

- **Messages entrants :** chaque message est attribué à la bonne page grâce à l'identifiant de la page ou du compte Instagram (`entry.id` du webhook), y compris entre sous-comptes partageant le même secret d'application.
- **Boîte de réception :** dès qu'il y a plusieurs pages, la page apparaît comme sous-canal sur le message (« Messenger · Boutique Nord », « Instagram · @marque »), et le champ de saisie indique par quelle page partira la réponse.
- **Répondre :** Facebook attribue à chaque personne un identifiant différent (PSID/IGSID) pour chaque page. HyperLevel retient à quelle page chacun a écrit et répond avec le **jeton de cette page**. Si une page est retirée, il n'est plus possible de répondre à ses contacts (erreur « … is no longer connected »).
- **Migration :** l'ancienne page unique est devenue automatiquement la première page de la liste lors de la mise à jour (migration `002-pages`), et ses contacts y restent rattachés. Les champs `page_id`, `page_token`, `ig_account_id` de `PUT /api/settings/meta` modifient toujours cette première page.
- [Les avis Facebook](reputation.md) utilisent l'une des pages, au choix ; [les commentaires dans la boîte de réception](social-comments.md) reçoivent une réponse avec le jeton de la page dont la publication a été commentée. [Commentaire vers DM](comment-to-dm.md) fonctionne avec la première page.

<a id="comments-under-posts-comment-to-dm"></a>
## Commentaires sous les publications (commentaire vers DM)

La même connexion sert aussi à [Commentaire vers DM](comment-to-dm.md) : quand un mot-clé apparaît dans un commentaire sous une publication Instagram, un Reel ou une publication Facebook, HyperLevel répond publiquement et envoie en privé un message contenant un lien. Il faut pour cela vous abonner en plus, dans le webhook, à : Instagram `comments`, page `feed` (le bouton *S'abonner aux commentaires* de la page *Commentaire vers DM* le fait par l'API), et ajouter les autorisations `instagram_manage_comments`, `pages_manage_engagement`, `pages_read_engagement`, `pages_manage_metadata` ; pour les comptes d'autres personnes, l'application a besoin de l'accès avancé (contrôle app). Les détails figurent dans le guide.

<a id="one-meta-app-for-several-sub-accounts"></a>
## Une application Meta pour plusieurs sous-comptes

Une application Meta n'a qu'**une seule** URL de rappel par produit. Deux solutions :

- **Une application par client :** chacun saisit sa propre `…/hooks/meta/<locationId>`.
- **Une application d'agence :** saisissez **le même secret d'application** dans tous les sous-comptes et indiquez dans l'application l'URL de rappel de n'importe lequel d'entre eux. HyperLevel attribue chaque message au bon sous-compte grâce à l'identifiant du numéro de téléphone, de la page ou du compte Instagram (uniquement entre sous-comptes partageant le même secret d'application). Pour WhatsApp, « S'abonner aux webhooks chez Meta » définit de toute façon une adresse propre à chaque compte WhatsApp.

Les messages destinés à des identifiants qui n'appartiennent à aucun sous-compte sont ignorés ; la remarque s'affiche sous **Paramètres → Canaux**.

<a id="24-hour-window-and-costs"></a>
## Fenêtre de 24 heures et coûts

- **Fenêtre :** le texte libre ne peut être envoyé que dans les 24 heures qui suivent le dernier message du contact. Sur WhatsApp, en dehors de la fenêtre (et pour le tout premier message), seul un **modèle approuvé** fonctionne ; Messenger et Instagram n'autorisent rien en dehors de la fenêtre (les message tags ne sont pas pris en charge ici). HyperLevel le vérifie avant l'envoi et affiche l'état dans le champ de saisie.
- **WhatsApp est payant :** Meta facture les modèles selon leur catégorie (Marketing, Utilitaire, Authentification) et le pays du destinataire, auparavant par conversation de 24 heures, désormais par message modèle. Les réponses à l'intérieur de la fenêtre sont gratuites pour le moment. Tarifs actuels : [WhatsApp Business Platform Pricing](https://developers.facebook.com/docs/whatsapp/pricing). Messenger et Instagram sont gratuits.

<a id="what-the-app-stores"></a>
## Ce que l'application enregistre

- Les identifiants en clair, **les jetons et le secret d'application chiffrés** (AES-256-GCM avec la clé serveur du dossier de données) ; ils ne sont jamais renvoyés au navigateur. Si la clé serveur change, les jetons doivent être saisis à nouveau.
- Les messages dans la table de messages habituelle (`channel` = `whatsapp`/`messenger`/`instagram`), chaque message Meta une seule fois (Meta livre plusieurs fois en cas d'erreur).
- Les médias uniquement sous forme de référence : HyperLevel ne récupère les fichiers WhatsApp qu'au moment où vous les consultez, via l'API Graph (Meta les conserve 30 jours), et les pièces jointes Messenger/Instagram via le lien CDN de Meta. Le jeton n'est alors transmis qu'aux serveurs de Meta.
- Les messages écrits directement dans l'application WhatsApp Business, Meta Business Suite ou Instagram n'apparaissent pas (Meta ne les envoie pas, ou seulement sous forme d'« écho », qui est ignoré).

<a id="troubleshooting"></a>
## Dépannage

| Message | Cause |
| --- | --- |
| Meta : « Callback URL could not be verified » | Verify token mal copié, adresse inaccessible en https, ou proxy qui bloque `/hooks/` |
| Aucun message entrant, « Rien reçu pour l'instant » | Champ `messages` non abonné, page non abonnée, application en mode développement |
| 401 « Invalid signature » dans le journal du serveur | Le secret d'application saisi dans HyperLevel ne correspond pas à l'application |
| « Access token invalid or expired » | Un jeton à courte durée de vie a été utilisé : saisissez un jeton permanent d'utilisateur système |
| « Outside the 24-hour window » | Envoyez un modèle ou attendez que le contact écrive |
| « Recipient is not allowed as a test number » | Application encore en mode développement |
| « …to unknown ID … ignored » | Vérifiez dans les paramètres l'identifiant du numéro de téléphone, de la page ou du compte Instagram |

## API

```bash
# Text (only inside the 24-hour window)
curl -X POST https://crm.example.com/api/messages -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","body":"Passt Dienstag 10 Uhr?"}'

# Approved templates with their placeholders (slots)
curl https://crm.example.com/api/messages/meta/templates -H "Authorization: Bearer $KEY"

# Send a template (also works outside the window)
curl -X POST https://crm.example.com/api/messages/meta -H "Authorization: Bearer $KEY" -H 'content-type: application/json' \
  -d '{"contact_id":"…","channel":"whatsapp","template":{"name":"termin_erinnerung","language":"de","values":{"body.1":"Anna","body.2":"Dienstag"}}}'
```

Autres points d'accès : `GET /api/messages/meta/status?contact_id=` (canaux, destinataires, état de la fenêtre, `via` = page de la réponse), `GET /api/messages/meta/media/:messageId` (fichier d'un message entrant), `GET/PUT/DELETE /api/settings/meta` (avec `pages`), `GET/POST /api/settings/meta/pages` (`{page_id, ig_account_id, page_token}`), `PATCH/DELETE /api/settings/meta/pages/:id`, `POST /api/settings/meta/test`, `POST /api/settings/meta/subscribe`, `GET /api/conversations?channel=whatsapp`. Publics : `GET/POST /hooks/meta/:locationId` (webhook Meta).
