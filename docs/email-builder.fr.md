[English](email-builder.md) · [Deutsch](email-builder.de.md) · [Español](email-builder.es.md) · **Français**

<a id="email-designer-drag--drop"></a>
# Éditeur d'e-mails (glisser-déposer)

> 60 modèles en allemand prêts à l'emploi se trouvent dans la **Galerie de modèles** ; les tests A/B, les segments et la délivrabilité sont décrits dans [Marketing par e-mail](email-marketing.md).

Concevez vos e-mails comme dans GoHighLevel : faites glisser des blocs sur le canevas à gauche, réglez-les à droite, et c'est fait. L'éditeur est disponible dans

- **Campagnes** → ouvrir une campagne → *Contenu* → **Créer avec l'éditeur d'e-mails**,
- **Campagnes → Modèles** → modèle (e-mail) → **Créer avec l'éditeur d'e-mails**,
- **Automatisations** → étape **Envoyer un e-mail** → **Créer avec l'éditeur d'e-mails**.

En [mode simple](theming.md#einfach-modus), l'alignement, l'espacement, les couleurs et la taille de police d'un bloc (pour un bouton, aussi les couleurs, les coins et la pleine largeur ; pour une image, la largeur), le fond et l'espacement d'une section, ainsi que l'aspect de l'ensemble de l'e-mail se trouvent sous **Apparence**, ouverte dès que quelque chose diffère de la valeur par défaut.

Les e-mails en texte brut ou en HTML continuent de fonctionner comme avant ; *Écrire en texte simple* désactive à nouveau un design. Aucun identifiant n'est nécessaire : les e-mails partent par la méthode d'envoi configurée dans **Paramètres → E-mail et SMS** (sans SMTP, les e-mails sont seulement enregistrés).

<a id="using-the-designer"></a>
## Utiliser l'éditeur

| Zone | Ce que vous y trouvez |
| --- | --- |
| Gauche : blocs | **Mise en page** (une section à 1, 2 ou 3 colonnes), **Contenu** : titre, texte, image, bouton, séparateur, espacement, réseaux sociaux, vidéo, HTML, pied de page. Faites-les glisser (ou appuyez = insérer après la sélection). **Mes sections** : des sections enregistrées et réutilisables. **Modèles** : 6 modèles de départ (Newsletter, Offre, Invitation à un événement, Demande d'avis, Bienvenue, Lettre simple). |
| Centre : canevas | Déplacez les blocs (aussi entre colonnes et sections), faites glisser les sections par leur poignée ; barre d'outils sur un bloc/une section : monter, descendre, dupliquer, supprimer. |
| Droite : réglages | Pour chaque bloc, son contenu et son apparence (espacement, alignement, couleurs, taille de police) ; pour chaque section, la répartition des colonnes (50/50, 33/67, 67/33, 33/33/33), le fond et la marge intérieure. Sans rien de sélectionné : largeur (600 px par défaut), fond, couleur du contenu, police, couleur du texte et des liens, texte d'aperçu (preheader) et la vérification (erreurs/conseils). **Insérer une variable** place `{{contact.first_name}}` et consorts à l'endroit du curseur. |
| Haut | Objet, annuler/rétablir (Ctrl+Z / Ctrl+Y), ordinateur/téléphone, **Aperçu** (avec des données d'exemple « Max Mustermann »), **Texte** (la version texte), **Test** (e-mail de test à une adresse, objet avec `[TEST]`), Enregistrer, ✕ ou Esc pour fermer. Suppr supprime le bloc sélectionné. |

Les blocs de texte acceptent le **gras** (`**bold**`), l'*italique* (`*italic*`), les liens (`[text](https://…)`) et les listes (lignes commençant par `- ` ou `1. `) : la barre d'outils les insère. Les images viennent des fichiers envoyés (ou d'une adresse) ; les blocs vidéo affichent une miniature (automatique pour YouTube) qui renvoie vers la vidéo.

**Pied de page :** nom de l'entreprise, adresse (par défaut `{{location.address}}` issue de *Paramètres → Entreprise*), mention, lien de désabonnement et un **lien de préférences** facultatif (le texte est à votre choix ; sans saisie de votre part, l'envoi ajoute « Einstellungen » (paramètres) à côté de « Abmelden » (se désabonner) tant que le [centre de préférences](consent.md) est lié). Dans les **campagnes, le pied de page est obligatoire** : sans pied de page ou sans adresse, l'envoi ne démarre pas. S'il manque dans des modèles ou des e-mails de workflow, un petit pied de page avec l'entreprise, l'adresse et le lien de désabonnement est ajouté automatiquement.

<a id="what-happens-when-you-save"></a>
## Ce qui se passe à l'enregistrement

Le design est enregistré en JSON (`design`) à côté du texte. Le **serveur** en tire

- le HTML final (`body`, `is_html = 1`) : mise en page en tableaux avec styles en ligne, boutons pour Outlook (VML), colonnes empilées sur téléphone, indications pour le mode sombre, textes alternatifs, texte échappé, uniquement des liens `http(s)`, `mailto:` et `tel:`, blocs HTML sans scripts/formulaires/iframes,
- la version texte (`body_text`), construite à partir du design (les liens sous la forme « texte (adresse) », les boutons sous la forme « libellé : adresse »).

Les variables restent dans le HTML et ne sont remplacées qu'à l'envoi, destinataire par destinataire (les valeurs sont sûres pour le HTML). Le lien de désabonnement personnel est stocké dans le HTML enregistré sous la forme `%%unsubscribe_url%%` et rempli à l'envoi ; dans le texte, vous pouvez l'insérer vous-même avec `{{unsubscribe_url}}`. Le suivi des ouvertures et des clics ainsi que les liens déclencheurs fonctionnent comme pour tous les autres e-mails.

Comme c'est le serveur qui génère le rendu, l'API, MCP et les workflows envoient toujours le HTML final : ils n'ont rien à savoir des designs.

## API

Champs de `POST /api/templates`, `PATCH /api/templates/:id`, `POST /api/campaigns`, `PATCH /api/campaigns/:id` et des étapes de workflow `send_email` (dans `steps`) :

```json
{
  "name": "Herbst-News",
  "subject": "Neuigkeiten von {{location.name}}",
  "design": {
    "settings": { "width": 600, "background": "#f3f4f6", "contentBackground": "#ffffff", "fontFamily": "Arial, Helvetica, sans-serif",
                  "textColor": "#1f2937", "linkColor": "#2563eb", "fontSize": 16, "preheader": "Kurz vorab …" },
    "sections": [
      { "widths": [50, 50], "style": { "background": "", "paddingY": 0, "paddingX": 0 },
        "columns": [
          { "blocks": [ { "type": "heading", "props": { "text": "Hallo {{contact.first_name|du}}", "level": 1 } } ] },
          { "blocks": [ { "type": "button", "props": { "label": "Ansehen", "href": "https://example.com" }, "style": { "align": "center" } } ] }
        ] },
      { "columns": [ { "blocks": [ { "type": "footer" } ] } ] }
    ]
  }
}
```

- Types de bloc : `heading` (`text`, `level` 1–3), `text` (`text`), `image` (`src`, `alt`, `href`, `width`), `button` (`label`, `href`, `background`, `textColor`, `radius`, `fullWidth`), `divider` (`color`, `thickness`, `width` %), `spacer` (`height`), `social` (`variant: icons|text`, `items: [{network, url}]`, réseaux : facebook, instagram, linkedin, x, youtube, tiktok, whatsapp, website, email), `video` (`url`, `thumbnail`, `caption`, `alt`), `html` (`html`), `footer` (`company`, `address`, `text`, `unsubscribeLabel`). `style` par bloc : `paddingY`, `paddingX`, `align`, `color`, `background`, `fontSize`.
- Les valeurs manquantes reçoivent des valeurs par défaut, les couleurs doivent être au format `#rgb`/`#rrggbb`, les nombres sont bornés ; type de bloc inconnu → 400.
- La réponse contient `design` (nettoyé), `body` (HTML) et `body_text`. `design: null` revient à un e-mail ordinaire ; un nouveau `body` sans `design` supprime aussi le design.
- `GET /api/templates/:id` renvoie un modèle avec son design.

Autour de l'éditeur :

| Endpoint | Rôle |
| --- | --- |
| `GET /api/email-builder/starters` | Modèles de départ `[{key, name, description, subject, design}]` |
| `POST /api/email-builder/render` `{design, campaign?}` | HTML, texte et la vérification `issues: [{level: error\|warning, text}]`, sans enregistrer |
| `POST /api/email-builder/test` `{design, subject, to, contact_id?}` | E-mail de test (variables remplies avec des données d'exemple ou du contact, au plus 20 toutes les 10 minutes) |
| `GET/POST /api/email-builder/sections`, `DELETE /api/email-builder/sections/:id` | Sections enregistrées `{name, section}` |

MCP : `ghl_list_email_templates` (modèles + modèles de départ) et `ghl_save_email_template` (`name`, `subject`, `body` ou `design` ou `starter`).

Droits : tout se trouve sous *Campagnes et modèles* ; les modèles de départ et les sections sont lisibles par toutes les connexions du sous-compte (y compris l'éditeur de workflows).
