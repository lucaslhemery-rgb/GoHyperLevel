[English](genmedia.md) · [Español](genmedia.es.md) · **Français**

<a id="ai-media-generation-ki-studio"></a>
# Génération de médias par IA (Studio IA)

Créez des **images, des vidéos, de la musique, de la synthèse vocale et des transcriptions** avec votre propre fournisseur IA, avec n'importe quel modèle qu'il propose. HyperLevel ne revend jamais d'IA : vous connectez votre propre clé (BYOK, *bring your own key*) et vous payez directement le fournisseur. Les résultats sont téléchargés et conservés dans HyperLevel : les liens du fournisseur peuvent donc expirer sans casser vos e-mails, vos funnels ou vos publications.

Où : **Marketing → Studio IA** (onglets *Image*, *Vidéo*, *Audio*, *Voix*, *Fournisseurs personnalisés*), le bouton **Générer une image IA** dans l'éditeur d'e-mail, l'éditeur de funnel, le rédacteur du Social Planner et les champs d'image du blog, des formations et de la communauté, trois actions de workflow, cinq outils MCP et l'API mobile.

<a id="connect-a-provider-byok"></a>
## Connecter un fournisseur (BYOK)

Les clés se trouvent dans le registre commun des connexions IA : **Paramètres → Fournisseurs IA (BYOK)** (un seul endroit pour toutes les fonctions IA d'un sous-compte). Le Studio IA demande une connexion au registre à chaque appel à un fournisseur (`app.services.aiConnections.resolve(locationId, capability, connectionId?)`) et ne stocke jamais de clé dans les jobs, les journaux ou le navigateur. Sans connexion, chaque écran, outil et action affiche : *« Connectez d'abord un fournisseur sous Paramètres → Fournisseurs IA (BYOK) »*.

Capacités : `image`, `video`, `audio_tts` (synthèse vocale), `audio_music` (musique et son) et `stt` (transcription de la parole). Une connexion peut en couvrir plusieurs ; le champ du modèle accepte toujours du texte libre, les nouveaux modèles fonctionnent donc dès leur sortie.

<a id="providers"></a>
## Fournisseurs

| Fournisseur (id du préréglage) | Possibilités | Authentification (par défaut) | Points d'accès utilisés | Exemples d'ID de modèle |
| --- | --- | --- | --- | --- |
| **fal.ai** (`fal`) | image, vidéo, TTS, musique, STT | `Authorization: Key …` | `POST https://queue.fal.run/{model_id}` (+ `?fal_webhook=`), `GET …/requests/{id}/status`, `GET …/requests/{id}`, `PUT …/cancel` | `fal-ai/flux/dev`, `fal-ai/flux-pro/v1.1-ultra`, `fal-ai/nano-banana-2`, `fal-ai/flux-pro/kontext`, `fal-ai/veo3.1`, `fal-ai/kling-video/v2.5-turbo/pro/image-to-video`, `fal-ai/sora-2/text-to-video`, `fal-ai/minimax/speech-02-hd`, `fal-ai/elevenlabs/tts/multilingual-v2`, `fal-ai/wizper` |
| **kie.ai** (`kie`) | image, vidéo, TTS, musique, STT | `Bearer` | Market : `POST /api/v1/jobs/createTask` `{model, callBackUrl, input}`, `GET /api/v1/jobs/recordInfo?taskId=` ; points d'accès propres : Veo 3 `/api/v1/veo/generate` + `/record-info`, Runway `/api/v1/runway/generate` + `/record-detail`, image GPT-4o `/api/v1/gpt4o-image/generate`, Flux Kontext `/api/v1/flux/kontext/generate`, Midjourney `/api/v1/mj/generate`, Suno `/api/v1/generate` (+ `/record-info`) | `veo-3-1`, `runway`, `kling-2.6/text-to-video`, `google/nano-banana`, `4o-image-api`, `flux1-kontext`, `ai-music-api/generate` (Suno), `elevenlabs/text-to-speech-multilingual-v2` ; points d'accès propres : `veo3_fast`, `veo3`, `runway-gen3`, `gpt4o-image`, `flux-kontext-pro`, `flux-kontext-max`, `midjourney`, `suno-V4_5`, `suno-V5` |
| **Replicate** (`replicate`) | image, vidéo, TTS, musique, STT | `Bearer` | `POST /v1/models/{owner}/{name}/predictions` ou `POST /v1/predictions {version}`, `GET /v1/predictions/{id}`, `POST …/cancel`, `GET /v1/webhooks/default/secret` | `black-forest-labs/flux-schnell`, `black-forest-labs/flux-1.1-pro-ultra`, `google/nano-banana`, `google/veo-3-fast`, `kwaivgi/kling-v2.1`, `minimax/speech-02-hd`, `owner/name:version` pour les modèles de la communauté (par ex. Whisper, MusicGen) |
| **OpenAI** (`openai`) | image, vidéo (Sora), TTS, STT | `Bearer` | `POST /v1/images/generations`, `POST /v1/images/edits` (JSON, image de référence), `POST /v1/videos` + `GET /v1/videos/{id}` + `GET …/content`, `POST /v1/audio/speech`, `POST /v1/audio/transcriptions` | `gpt-image-1`, `gpt-image-1-mini`, `gpt-image-1.5`, `sora-2`, `sora-2-pro`, `gpt-4o-mini-tts`, `tts-1-hd`, `gpt-4o-transcribe`, `whisper-1` |
| **Google Gemini** (`gemini`) | image, vidéo (Veo), TTS, musique (Lyria), STT | `x-goog-api-key` | `POST /v1beta/models/{m}:generateContent` (Nano Banana, TTS, Lyria, transcription), `POST /v1beta/models/{m}:predictLongRunning` + `GET /v1beta/{operation}` (Veo), ancien `:predict` (Imagen) | `gemini-2.5-flash-image`, `gemini-3.1-flash-image`, `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview`, `gemini-2.5-flash-preview-tts`, `lyria-3-clip-preview`, `gemini-2.5-flash` (STT) |
| **Stability AI** (`stability`) | image, musique | `Bearer` | `POST /v2beta/stable-image/generate/{ultra,core,sd3}`, `POST /v2beta/audio/stable-audio-2/text-to-audio` (multipart, synchrone) | `stable-image-ultra`, `stable-image-core`, `sd3.5-large`, `sd3.5-large-turbo`, `stable-audio-2.5` |
| **ElevenLabs** (`elevenlabs`) | TTS (liste de voix), musique, STT | `xi-api-key` | `POST /v1/text-to-speech/{voice_id}`, `GET /v2/voices`, `POST /v1/music`, `POST /v1/speech-to-text` | `eleven_multilingual_v2`, `eleven_v3`, `eleven_flash_v2_5`, `music_v1`, `scribe_v2` |
| **Runway** (`runway`) | image, vidéo | `Bearer` + `X-Runway-Version` | `POST /v1/text_to_image`, `/v1/text_to_video`, `/v1/image_to_video`, `GET /v1/tasks/{id}` | `gen4_image`, `gen4.5`, `gen4_turbo` (image vers vidéo), `veo3.1` |
| **Luma Dream Machine** (`luma`) | image, vidéo | `Bearer` | `POST /dream-machine/v1/generations` (+ `callback_url`), `POST …/generations/image`, `GET …/generations/{id}` | `ray-2`, `ray-flash-2`, `photon-1`, `photon-flash-1` |
| **HTTP personnalisé** (`custom_http`) | tout | d'après la connexion | votre modèle | n'importe lequel, voir ci-dessous |

Les URL de base viennent de la connexion (un point d'accès dans l'UE ou un proxy conviennent) ; les valeurs par défaut sont les adresses officielles. Un id de préréglage inconnu retombe sur le modèle HTTP, les nouveaux préréglages continuent donc de fonctionner.

<a id="input-mapping"></a>
### Correspondance des entrées

Les champs du formulaire (prompt, prompt négatif, format d'image, durée, seed, voix, langue, image ou audio de référence) sont convertis vers les noms de champ de chaque fournisseur, par ex. `image_size: "landscape_16_9"` pour FLUX chez fal, `size: "1536x1024"` pour OpenAI, `ratio: "1280:720"` pour Runway, `aspectRatio` pour Veo. Les modèles diffèrent beaucoup : les **Paramètres avancés (JSON)** sont donc transmis tels quels et l'emportent sur les champs générés. Ils vous donnent accès à toutes les options d'un modèle (étapes, guidance, LoRA, contrôle de la caméra, `generate_audio`, résolution …).

<a id="pricing-notes"></a>
### Remarques sur les tarifs

HyperLevel affiche le coût quand le fournisseur le communique (crédits kie.ai, jetons d'image OpenAI, caractères ElevenLabs, secondes de calcul fal/Replicate) ; Stability affiche son tarif public à titre d'estimation (≈). Ordres de grandeur habituels, à vérifier toujours sur la grille en vigueur du fournisseur :

- **fal.ai** : par résultat (les images, de quelques dixièmes de centime à quelques centimes chacune ; la vidéo, à la seconde) ; crédit prépayé.
- **kie.ai** : des crédits par tâche (selon leur documentation : images généralement 10–50 crédits, vidéos 100–500).
- **Replicate** : les modèles officiels au résultat, les autres à la seconde de GPU.
- **OpenAI** : images selon la qualité et la taille (au jeton), TTS au caractère, transcription à la minute, Sora à la seconde de vidéo.
- **Gemini** : Nano Banana à l'image, Veo à la seconde de vidéo, TTS au jeton ; palier gratuit pour certains modèles.
- **Stability AI** : des crédits (0,01 $ pièce) : Ultra 8, Core 3, SD 3.5 Large 6,5.
- **ElevenLabs** : les caractères de votre formule ; la musique à la génération.
- **Runway / Luma** : des crédits à la seconde de vidéo ou à la génération.

<a id="how-a-job-runs"></a>
## Déroulement d'un job

1. Une demande (Studio IA, bouton d'un éditeur, workflow, MCP, application) crée un job dans `genmedia_jobs` (sous-compte, utilisateur, fournisseur, modèle, capacité, entrée, statut) et rend la main aussitôt.
2. Le job est soumis en arrière-plan. Les API synchrones (images et voix OpenAI, Stability, ElevenLabs, `generateContent` de Gemini) se terminent immédiatement ; les asynchrones (file fal, tâches kie, prédictions Replicate, opérations Gemini/Veo, OpenAI Sora, Runway, Luma) sont **interrogées par le planificateur** à intervalles croissants.
3. Si HyperLevel fonctionne à une adresse publique `https://`, les fournisseurs qui le permettent reçoivent une **URL de rappel propre à chaque job** (`/hooks/genmedia/<token>`, 24 octets aléatoires, enregistrés uniquement sous forme de SHA-256). Les rappels signés sont vérifiés : fal.ai (ED25519 via son JWKS), Replicate (HMAC avec le secret de webhook du compte), kie.ai (HMAC quand la connexion comporte un `webhookSecret`). Les rappels non signés (Luma, kie sans secret, falsifiés) ne sont jamais considérés comme fiables : ils amènent seulement HyperLevel à interroger le fournisseur tout de suite.
4. Les résultats sont téléchargés avec une **protection SSRF** (aucune adresse privée, de bouclage, de liaison locale ou de métadonnées : contrôle de l'adresse écrite et de l'IP résolue, puis à chaque redirection ; la clé du fournisseur n'est envoyée qu'aux hôtes de ce fournisseur), des **limites de taille** (images 30 Mo, audio 60 Mo, vidéo 200 Mo) et un **contrôle du type à partir des octets** (PNG, JPEG, WebP, GIF, MP4/MOV/WebM, MP3/WAV/OGG/FLAC/M4A ; jamais de HTML ni de SVG). La voix PCM brute de Gemini devient du WAV.
5. Les fichiers sont stockés sous `data/genmedia/` et servis sur `/genmedia/f/<random>.<ext>` (avec des plages d'octets pour avancer dans les vidéos). **Vers la médiathèque** copie un résultat dans la médiathèque (`/uploads/…`) ; la suppression d'un job conserve les copies de la médiathèque. Les entrées envoyées (images de référence, enregistrements à transcrire) sont supprimées au bout de 30 jours.
6. Les erreurs passagères (réseau, 429, 5xx) sont réessayées jusqu'à 5 fois avec une attente croissante ; une soumission seulement quand le fournisseur a répondu 429/5xx, de sorte qu'un dépassement de délai ne crée jamais un second job payant. Les jobs expirent après 15 min (images, audio), 20 min (transcriptions) ou 45 min (vidéo). 10 jobs en cours au maximum par sous-compte.

Quand un job se termine, l'événement `genmedia.completed` (`{contactId?, jobId, capability, url, urls, text}`) se déclenche : il sert de déclencheur de workflow **Média IA prêt** et alimente les webhooks sortants ; `genmedia.failed` en cas d'erreur.

<a id="using-results-everywhere"></a>
## Utiliser les résultats partout

- **Galerie** (par onglet) : aperçu, coût du fournisseur, *Télécharger*, *Vers la médiathèque*, *Publication* (brouillon dans le Social Planner : les images par la voie habituelle, les vidéos sous forme de lien média signé), *Vers e-mail/funnel* (ajoute à la médiathèque et copie le lien), *Nouveau* (mêmes réglages), *Variation* (nouvelle seed), *modifier* (charge les réglages dans le formulaire), *Annuler*/*Supprimer*.
- **Générer une image IA** dans le sélecteur d'images de l'éditeur d'e-mail, les champs d'image de l'éditeur de funnel, le rédacteur social et le sélecteur d'images du blog, des formations et de la communauté : prompt → image → elle arrive dans la médiathèque et dans le champ.
- **Studio vidéo** : les shorts IA d'OpenShorts utilisent leur propre clé fal.ai ; son API n'accepte pas encore de plans de coupe (b-roll), les vidéos générées n'y sont donc pas reliées (téléchargez-les ou utilisez le lien).
- **Voice AI** : l'agent téléphonique parle avec les voix `<Say>` de Twilio ; diffuser de l'audio ElevenLabs/OpenAI à chaque tour exigerait un flux `<Play>` avec de l'audio préparé à l'avance et ajouterait de la latence, ce n'est donc pas relié.

<a id="workflow-actions"></a>
## Actions de workflow

| Action | Champs | Destination du résultat |
| --- | --- | --- |
| **Générer une image IA** (`genmedia_image`) | connexion (facultative), modèle, prompt avec champs de fusion, format d'image | champ personnalisé (lien), note sur le contact (avec lien), brouillon de publication, ou Studio IA uniquement |
| **Générer une vidéo avec l'IA** (`genmedia_video`) | + durée | idem |
| **Synthèse vocale** (`genmedia_tts`) | texte avec champs de fusion, voix | champ personnalisé ou note |

L'action lance le job et le workflow continue ; le résultat arrive quand le fournisseur a fini (toujours aussi dans la médiathèque). Enchaînez la suite avec le déclencheur **Média IA prêt**, par ex. envoyez au contact un e-mail contenant `{{event.url}}`.

<a id="mcp-tools"></a>
## Outils MCP

Limités au sous-compte (mêmes droits, contrôles et journal d'audit que l'interface ; l'agent de l'application et Claude/ChatGPT/Codex les reçoivent automatiquement) :

- `ghl_generate_image` : prompt, modèle, format d'image, seed, `image_url` de référence, `params` bruts, `wait_seconds` (60 par défaut)
- `ghl_generate_video` : prompt, durée, format d'image, image de départ ; renvoie le `job_id` aussitôt, sauf si `wait_seconds` est indiqué
- `ghl_generate_audio` : `kind: tts | music`, `text`, `voice`, `duration`
- `ghl_transcribe` : `audio_url` ou `upload_id`, `language`
- `ghl_get_media_job` : statut, URL des fichiers (médiathèque), texte, coût, erreur

<a id="add-any-provider-with-an-http-template"></a>
## Ajouter n'importe quel fournisseur avec un modèle HTTP

Studio IA → **Fournisseurs personnalisés** → *+ Modèle*. Créez pour la clé, dans les réglages BYOK, une connexion de type *Fournisseur personnalisé (HTTP)* (authentification bearer / header / query) et, en option, une URL de base.

| Champ | Signification |
| --- | --- |
| Adresse | `https://…` ou un chemin à la suite de l'URL de base de la connexion ; `{{api_key}}` est autorisé ici et dans les en-têtes (nulle part ailleurs) |
| Méthode, en-têtes | `POST`/`GET`/`PUT`, en-têtes supplémentaires en JSON |
| Corps JSON | variables `{{prompt}}`, `{{negative_prompt}}`, `{{aspect_ratio}}`, `{{duration}}`, `{{seed}}`, `{{voice}}`, `{{language}}`, `{{model}}`, `{{image_url}}`, `{{audio_url}}`, `{{params.<field>}}`, `{{params}}`. Dans une chaîne, elles sont échappées ; `"{{seed}}"` seule dans la chaîne conserve le type JSON (nombre, objet, `null` si vide) |
| Chemin du résultat | où se trouve le fichier : `images[0].url`, `output`, `data[*].url`, `$.result.video` (une URL, une liste d'URL ou des objets avec `url`), ou des données **Base64**. Transcription : *Chemin du texte* |
| Asynchrone | URL de statut avec des valeurs de la première réponse (`https://api.example.com/v1/tasks/{{response.id}}`), chemin du statut + valeurs « terminé », chemin et valeurs d'échec facultatifs et chemin de l'erreur, intervalle |

Exemple, une API d'images asynchrone :

```json
{
  "url": "https://api.example.com/v1/generate",
  "method": "POST",
  "body": "{ \"model\": \"{{model}}\", \"input\": { \"prompt\": \"{{prompt}}\", \"aspect_ratio\": \"{{aspect_ratio}}\", \"seed\": \"{{seed}}\" } }",
  "result_path": "output[*]",
  "poll": { "url": "https://api.example.com/v1/tasks/{{response.id}}", "done_path": "status", "done_values": ["succeeded"], "fail_path": "status", "fail_values": ["failed"], "error_path": "error", "interval_s": 5 }
}
```

Les API qui répondent par le fichier lui-même (beaucoup de services TTS) n'ont pas besoin de chemin du résultat : une réponse binaire qui est un fichier média valide est prise telle quelle. Les services auto-hébergés dans votre propre réseau (ComfyUI, un TTS local) sont bloqués par la protection SSRF, sauf si le serveur tourne avec `PGHL_ALLOW_PRIVATE_FETCH=1`.

<a id="security--rights"></a>
## Sécurité et droits

- Les jobs, fichiers, modèles et entrées sont limités au sous-compte ; les autres sous-comptes reçoivent un 404. Les noms des fichiers stockés sont aléatoires (24 caractères), comme dans la médiathèque.
- Les accès clients ont besoin de l'un des domaines de contenu *Social Planner*, *Funnels et sites web*, *Campagnes et modèles* ou *Formations* ; l'entrée de menu suit *Social Planner*. En mode SaaS, le Studio IA est fermé quand la formule exclut tous ces domaines, et les comptes suspendus sont en lecture seule. La publication sur les réseaux sociaux exige en plus le domaine social.
- Les clés d'API d'un sous-compte et les jetons OAuth MCP n'atteignent que leur sous-compte ; les jetons d'appareil (`ghm_…`) ne fonctionnent que sur `/api/mobile/genmedia`.
- Les prompts et paramètres sont validés (longueur, objet JSON ≤ 20 Ko, formats d'image, durées) ; les fichiers de référence doivent être vos propres envois ou des liens publics `https://` ; les chemins de tâche kie.ai doivent être des chemins `/api/…` sur l'hôte de la connexion.

<a id="configuration"></a>
## Configuration

| Variable | Valeur par défaut | Signification |
| --- | --- | --- |
| `PGHL_GENMEDIA_MAX_IMAGE_MB` / `_VIDEO_MB` / `_AUDIO_MB` | 30 / 200 / 60 | taille maximale d'un résultat conservé |
| `PGHL_GENMEDIA_TIMEOUT_MIN` | 15/20/45 selon le type | abandon d'un job après ce nombre de minutes |
| `PGHL_ALLOW_PRIVATE_FETCH` | désactivé | autoriser les adresses privées ou du réseau local (générateurs auto-hébergés) |

## API

Voir [docs/api.md → Studio IA](api.md#ai-studio-media-generation) pour les points d'accès REST et [Application mobile](api.md#mobile-app) pour `POST /api/mobile/genmedia`.

<a id="to-verify-with-real-keys"></a>
## À vérifier avec de vraies clés

Les adaptateurs suivent la documentation publique des fournisseurs (octobre 2026) et sont testés contre des simulations reproduisant la forme des réponses, pas contre des comptes réels. À vérifier avec de vraies clés : les noms des champs d'entrée de fal selon le modèle (`image_size` ou `aspect_ratio`, formats de durée), les ids de modèle du market de kie.ai et les anciens points d'accès Suno/Midjourney, les types de `imageConfig` de Gemini et de `durationSeconds` de Veo, le JSON de `images/edits` d'OpenAI avec des URL de données, les noms des champs multipart de Stability, le nom de l'en-tête de coût d'ElevenLabs, les URL de fichiers Replicate qui exigent le jeton, et les signatures de webhook de fal/Replicate.
