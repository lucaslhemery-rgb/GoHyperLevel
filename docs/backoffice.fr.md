[English](backoffice.md) · [Español](backoffice.es.md) · **Français**

<a id="back-office-bookkeeping-light-stock-and-hr"></a>
# Back-office : comptabilité (allégée), stock et RH

Trois domaines dans le même système que le CRM, pensés pour les petites entreprises allemandes : **Comptabilité** (comptabilité allégée, préparation pour l'expert-comptable), **Stock et achats** (stocks et achats) et **RH** (les bases des ressources humaines). Groupe de menu **Back-office** ; chaque domaine a sa propre permission (`accounting`, `inventory`, `personal`) et, en mode SaaS, doit faire partie de l'offre.

> **Mention légale : à lire attentivement.**
> La comptabilité est une **« Buchhaltung light, Vorbereitung für den Steuerberater »** (comptabilité allégée, préparation pour l'expert-comptable). Ce **n'est pas un logiciel de comptabilité certifié**, elle n'a **aucune certification GoBD**, ce **n'est pas du conseil fiscal** et elle **ne transmet rien à l'administration fiscale allemande** (pas d'ELSTER). Elle suit les principes GoBD là où c'est praticable (voir le tableau ci-dessous), mais la conformité GoBD d'un processus comptable dépend de la manière dont une entreprise l'utilise, de sa documentation de procédure et de son expert-comptable, pas de ce logiciel. Chaque rapport et chaque export est destiné à être vérifié et finalisé avec l'expert-comptable. Les montants sont en EUR (le champ devise est conservé dans les données). La même mention figure en haut de l'écran de comptabilité, dans les rapports et dans la réponse d'état (`disclaimer`).

Sommaire : [Permissions](#permissions-and-who-sees-what) · [Comptabilité](#1-bookkeeping-light) · [Stock](#2-stock-and-purchasing) · [RH](#3-hr-basics) · [Agents, workflows, API](#agents-workflows-and-api) · [Hooks pour les autres modules](#hooks-for-other-modules) · [Auto-hébergement](#self-hosting-checklist) · [Non inclus](#not-included)

<a id="permissions-and-who-sees-what"></a>
## Permissions et qui voit quoi

| Domaine | Ouvre | Notes |
| --- | --- | --- |
| `accounting` : Comptabilité (justificatifs, écritures, rapports) | `/api/accounting/*` | Les membres ont besoin de la case cochée ; les administrateurs de l'agence l'ont toujours. |
| `inventory` : Stock et achats | `/api/inventory/*` | |
| `personal` : RH (salariés, absences) | `/api/hr/*` | **Doit être accordée explicitement.** Un accès avec « tous les domaines » (la valeur par défaut des accès clients) n'obtient *pas* les RH : les données RH sont trop sensibles pour une valeur par défaut. Les administrateurs de l'agence l'ont toujours. |

Les RH ont un second verrou pour les **champs sensibles** (salaire, IBAN, identifiant fiscal, numéro de sécurité sociale, classe d'imposition, caisse d'assurance maladie, date de naissance) et pour les documents marqués « sensibles » : seuls les administrateurs de l'agence et les personnes que les RH inscrivent sous *RH → Paramètres → Accès aux données sensibles*, uniquement dans une session de navigateur (jamais avec des clés d'API, MCP ou des jetons mobiles), et chaque lecture et chaque modification est inscrite au journal d'audit (qui, quelle personne ; jamais les valeurs). Toutes les autres personnes, y compris les membres de l'équipe RH absents de cette liste, voient les données du contrat mais pas ces champs.

Chaque accès ne voit **que son propre dossier** sous *RH → Mon espace* (`/api/me/hr/*`) : données du contrat (sans les notes internes), solde de congés, ses propres absences, les documents que les RH ont partagés avec la personne, ses checklists et, si elle encadre des personnes, les demandes de son équipe. L'agenda d'équipe exige une fiche salarié (ou des droits RH ou de responsable), car il affiche les noms des collègues.

<a id="1-bookkeeping-light"></a>
## 1. Comptabilité allégée

<a id="what-is-implemented-against-the-gobd-principles"></a>
### Ce qui est mis en œuvre au regard des principes GoBD

| Principe | Dans le système | Non couvert |
| --- | --- | --- |
| Les écritures ne peuvent être ni modifiées ni supprimées (Unveränderbarkeit) | Les écritures comptabilisées et leurs lignes sont immuables au niveau de la base de données (des triggers SQLite refusent `UPDATE`/`DELETE`). Une correction est une **écriture d'annulation (storno)** qui inverse débit et crédit et fait référence à l'originale ; celle-ci reste. Les écritures portent une empreinte SHA-256 chaînée à l'écriture précédente (`GET /api/accounting/verify` recalcule la chaîne et signale la première rupture). | Toute personne ayant un accès direct au fichier de la base de données peut toujours remplacer le fichier entier ; c'est une question d'hébergement (sauvegardes, contrôle d'accès), qu'aucun logiciel contenu dans le fichier ne peut résoudre. |
| Traçabilité (Nachvollziehbarkeit) | Chaque écriture a un numéro séquentiel, une date, un libellé, une source (facture, paiement, justificatif, banque, Stripe, saisie manuelle), l'utilisateur et un lien vers le document. La **piste d'audit** comptable (`acc_audit`, en ajout seul, jamais purgée) enregistre qui a fait quoi et quand. | La documentation de procédure (Verfahrensdokumentation) reste à la charge de l'entreprise. |
| Exhaustivité et ordre | Numéros séquentiels sans trous ; le journal peut être exporté en CSV. | |
| Archive des justificatifs (Belegarchiv) | Les justificatifs sont archivés dès leur arrivée (envoi de fichier, photo du téléphone, e-mail transféré) avec leur **empreinte SHA-256**, écrits une seule fois, jamais écrasés ni supprimés. `GET /api/accounting/documents/:id/verify` recalcule l'empreinte du fichier sur le disque. Les doublons exacts (même empreinte) sont reconnus. | Les durées de conservation et la suppression à leur terme ne sont pas automatisées. L'effacement d'un *contact* au titre de la confidentialité ne retire que le lien avec le contact ; les écritures restent (obligation de conservation). |
| Clôture d'une période (Festschreibung) | `POST /api/accounting/periods/lock {through: "2025-12"}` verrouille tous les mois jusqu'à celui-là inclus. Un verrouillage **ne peut pas être annulé** ; aucune écriture (pas même une annulation) n'est acceptée dans un mois verrouillé : les corrections vont dans la période en cours. | |
| Ponctualité | La date comptable des écritures automatiques suit le document (date de facture, date de paiement, date bancaire) ; le système enregistre le moment de leur création. | |

<a id="set-up"></a>
### Configuration

*Comptabilité → Paramètres* (ou `POST /api/accounting/setup {standard: "skr03"|"skr04"}`) : le plan comptable (SKR03 ou SKR04, une sélection pratique d'environ 150 comptes, extensible), l'**affectation** des rôles dont les écritures automatiques ont besoin (banque, créances, dettes, produits 19/7/0 %, comptes de TVA, compte d'attente Stripe, frais Stripe, …), le choix entre la TVA normale et le régime des petites entreprises (§ 19 UStG), l'**imposition Soll ou Ist** (TVA selon la date de facture ou selon le paiement), le premier mois de l'exercice et les numéros DATEV (numéro de conseiller et de client, longueur des comptes). Rien n'est comptabilisé tant que le domaine n'est pas configuré pour le sous-compte.

<a id="receipts-inbox-belege"></a>
### Boîte des justificatifs (Justificatifs)

1. **Faire entrer un justificatif :** envoi de fichier (PDF, PNG/JPEG/WebP/HEIC, factures XML ; 8 Mo), photo du téléphone via l'API mobile, ou **transfert par e-mail** : un service de transfert (Cloudflare Email Workers, Make, Zapier, n8n …) publie les pièces jointes en JSON sur `POST /hooks/<sub-account>/receipts?key=…`. La clé est affichée dans les *Paramètres*, à la rubrique de la boîte de réception des justificatifs, et peut être renouvelée ; elle est stockée chiffrée. Une liste d'expéditeurs autorisés peut restreindre qui a le droit de publier.
2. **Le lire :**
   - **XRechnung / ZUGFeRD (CII) / UBL** sont lus *exactement* à partir du XML (aussi à partir du XML intégré dans un PDF ZUGFeRD) : fournisseur, numéro, date, HT/TVA/TTC par taux, date d'échéance, IBAN, avec un petit analyseur XML sécurisé (sans entités ni références externes).
   - Sinon, l'**IA** lit les PDF et les photos si le sous-compte dispose d'une connexion IA dont le modèle gère la vision (*Paramètres → IA*, Anthropic ou OpenAI). Le résultat est traité comme des **données non fiables** : chaque champ est validé (dates, montants, taux 0/7/19, HT + TVA = TTC), les valeurs invraisemblables sont écartées et le justificatif attend toujours à la *Vérification* qu'une personne le regarde.
   - Sans connexion capable de vision, les champs sont saisis **à la main** ; rien d'autre ne change.
   - Le système suggère le **compte de charges** d'après le fournisseur (appris des justificatifs antérieurs du même fournisseur) ou d'après des mots-clés (carburant, logiciel, téléphone, voyage …).
3. **Contrôler et comptabiliser :** fournisseur, date, montants par taux de TVA, compte, payé ou dû (dette). La comptabilisation crée l'écriture (charge, TVA déductible, banque ou dette) liée au document archivé. Les achats en autoliquidation (§ 13b) utilisent le code repère `rc19` (le montant est HT ; le système comptabilise la taxe autoliquidée et la TVA déductible correspondante).

<a id="tax-codes"></a>
### Codes de taxe

| Code | Signification | Déclaration de TVA (Kz) | DATEV BU |
| --- | --- | --- | --- |
| `ust19` / `ust7` | Produits avec TVA à 19 % / 7 % | 81 / 86 (base) | 3 / 2 |
| `ust0` | Produits exonérés | - | - |
| `ust_ig` | Livraison intracommunautaire (exonérée) | 41 | - |
| `ust_export` | Exportation (exonérée) | 43 | - |
| `ust_rc` | Autoliquidation, le destinataire doit la taxe | 21 | - |
| `kl` | Petite entreprise (§ 19), sans TVA | - | - |
| `vst19` / `vst7` | TVA déductible 19 % / 7 % | 66 | 9 / 8 |
| `vst0` | Charge sans TVA déductible | - | - |
| `rc19` | Achat § 13b, 19 % autoliquidés | 46 / 47 (base / taxe), TVA déductible 67 | 94 |

Une écriture a un compte au débit, un compte au crédit, un montant (TTC ; pour `rc19`, le HT), un code de taxe, et se déploie en **lignes équilibrées** (la somme des débits est égale à la somme des crédits, toujours, pour chaque écriture ; c'est vérifié dans le code, puis à nouveau avant la validation). L'arrondi se fait au centime, les demis étant arrondis en s'éloignant de zéro.

<a id="auto-posting"></a>
### Comptabilisation automatique

Quand la comptabilisation automatique est activée dans les *Paramètres* (chaque partie séparément), HyperLevel comptabilise de lui-même :

- **Les factures** à leur émission (envoyées / ouvertes) : créance contre produits et TVA collectée par taux (19/7/0 %) ; les factures de petite entreprise sans TVA ; les factures en autoliquidation, intracommunautaires, d'exportation et exonérées sur leurs propres comptes de produits (selon le traitement fiscal de la facture). Factures finalisées uniquement : les brouillons ne sont jamais comptabilisés. Une facture annulée est contrepassée par sa **Stornorechnung** (facture d'annulation), et une **Gutschrift** (avoir) est comptabilisée en sens inverse avec le numéro d'origine en référence ; sur une facture de solde, les factures partielles déduites sont soustraites ([invoicing.md](invoicing.md)).
- **Les paiements** (marqués comme payés, paiements partiels, checkout Stripe) à la date du paiement : banque (ou compte d'attente Stripe) contre la créance. L'écriture est idempotente : chaque source a une clé (`invoice:<id>:issue`, `invoice:<id>:pay:<n>`, `stripe:<payout>` …), de sorte qu'une nouvelle tentative ou un second démarrage ne comptabilise jamais deux fois, et le solde est contrôlé par rapport au grand livre.
- **Stripe :** les paiements par carte vont sur un **compte d'attente** (1360 / 1460) ; un payout comptabilise compte d'attente → banque, et les frais (lus dans les transactions de solde) sur le compte de frais ; les remboursements sont comptabilisés en retour. Cela nécessite le webhook Stripe du module Stripe (`payout.paid`, `charge.refunded` …), sans identifiants supplémentaires.
- Une tâche de fond sert de filet de sécurité pour tout ce qui a été manqué pendant que le serveur était arrêté.
- **Coexistence avec Norman :** les factures liées à Norman (le badge dans la liste des factures) sont comptabilisées côté Norman si vous utilisez les deux. Activez *Ignorer les factures liées à Norman* (`autopost.skip_linked`) pour qu'elles ne soient pas comptabilisées deux fois ici.

`POST /api/accounting/autopost/run` lance le rattrapage à la main.

<a id="bank-import-and-matching"></a>
### Import bancaire et rapprochement

*Banque → Importer* : **CSV** (les exports bancaires allemands habituels : détection de l'en-tête, séparateurs `;` ou `,`, formats de date et de montant avec virgule décimale, colonnes débit/crédit ou montants signés, UTF-8 et Windows-1252) et **CAMT.053** (XML, relevé de la banque au client). Chaque ligne reçoit une clé de dédoublonnage (date, montant, libellé, contrepartie), si bien que réimporter le même fichier n'ajoute rien.

*Banque → Connecter un compte bancaire* (synchronisation bancaire) : les transactions comptabilisées d'un compte professionnel arrivent d'elles-mêmes par **Enable Banking**, un fournisseur d'accès DSP2 agréé qui couvre presque toutes les banques et caisses d'épargne allemandes. Lecture seule : soldes et transactions comptabilisées, aucun paiement. L'agence enregistre une seule fois une application Enable Banking (*Accès de l'agence* : ID d'application + clé privée RSA, stockés chiffrés ; l'URL de redirection `…/oauth/bank/enablebanking/callback` se saisit chez Enable Banking). Une personne disposant du droit « Paramètres » choisit ensuite la banque, se connecte auprès de la banque elle-même (HyperLevel ne voit jamais le mot de passe bancaire) et le consentement dure jusqu'à 180 jours ; la carte prévient 14 jours avant son terme et propose « Reconnecter ». La première synchronisation commence le lendemain de la dernière ligne déjà importée d'un fichier de relevé de ce compte (sinon 90 jours en arrière), de sorte que les imports de fichiers et la synchronisation ne font pas double emploi ; les lignes qui portent la référence propre de la banque sont identifiées par IBAN + référence. Ensuite, une tâche de fond lit chaque connexion environ toutes les 8 heures (la DSP2 autorise les banques à accepter quatre lectures non assistées par jour) ; « Récupérer maintenant » envoie l'adresse IP et le navigateur de la personne, ce qui en fait une lecture en présence du titulaire du compte. Les nouvelles lignes sont aussitôt rapprochées des factures et des justificatifs ouverts ; les transactions en attente (pas encore comptabilisées) sont ignorées. « Déconnecter » met fin au consentement auprès de la banque ; les lignes déjà récupérées restent. Serveur : `server/services/bank-sync.ts` (client, correspondances), `server/modules/accounting-bank-sync.ts` (routes, tâche).

Le rapprochement propose, pour chaque ligne, des factures ouvertes (argent entrant) ou des justificatifs ouverts (argent sortant) avec un score fondé sur le numéro de facture dans le motif (60), le montant (35) et le nom de la contrepartie (15) ; à partir de 50 points, c'est un candidat, et un candidat unique et net est présélectionné. **Rien n'est comptabilisé sans un clic** (*Confirmer*) : la confirmation comptabilise le paiement à la **date bancaire** (paiements partiels admis), `book` passe une ligne sur un compte de votre choix (frais, intérêts, privé), `ignore` la masque. Tout peut être réinitialisé jusqu'au verrouillage de la période.

<a id="reports"></a>
### Rapports

Tous les rapports sont calculés à partir du grand livre et sont des aperçus destinés à l'expert-comptable.

- **EÜR** (comptabilité de caisse, selon les encaissements et décaissements) : recettes et dépenses professionnelles par groupe, TVA collectée et déductible, TVA reversée à l'administration fiscale, amortissement des immobilisations présenté comme des achats d'immobilisations, bénéfice. Les écritures à crédit comptent au moment où le règlement est comptabilisé (au prorata pour les paiements partiels) ; la taxe autoliquidée se compense.
- **SuSa** (Summen- und Saldenliste, balance des totaux et des soldes) et **BWA** par groupes ; les comptes de bilan sont reportés d'une année sur l'autre, les comptes de résultat repartent de zéro avec l'exercice.
- **USt-Voranmeldung** (déclaration provisoire de TVA) : les chiffres clés **81, 86, 41, 43, 21, 46/47, 66, 67** et le montant à payer, pour un mois, un trimestre ou une année, selon la date de facture (Soll) ou le paiement (Ist). *Préparation uniquement : pas d'ELSTER.*
- **Postes non soldés** (créances et dettes) avec ancienneté et jours de retard, à une date donnée.
- **Journal** en CSV (point-virgule, UTF-8 avec BOM, formules neutralisées).

<a id="datev-export-buchungsstapel-extf"></a>
### Export DATEV (Buchungsstapel, EXTF)

`GET /api/accounting/datev/preview` montre ce qui serait exporté ; `GET /api/accounting/datev/export?from=&to=` télécharge le fichier. Voici le format, pour que votre expert-comptable sache à quoi s'attendre :

- **EXTF**, version d'en-tête **700**, catégorie de données **21** (Buchungsstapel), version de format **13** ; la ligne d'en-tête compte 31 champs (nom du format, numéro de conseiller et de client, début de l'exercice, longueur des comptes, plage de dates, nom, devise EUR …), la deuxième ligne contient les **125 titres de colonnes** de cette version, puis vient une ligne par écriture.
- **Encodage : Windows-1252** (l'« ANSI » de DATEV), sans marque d'ordre des octets, fins de ligne **CR LF**, `;` comme séparateur, texte entre guillemets droits (guillemets doublés), montants avec virgule décimale et sans séparateur de milliers. Les caractères absents de Windows-1252 sont remplacés par `?`.
- Colonnes utilisées : *Umsatz* (TTC), *Soll/Haben*, *WKZ* `EUR`, *Konto* / *Gegenkonto*, *BU-Schlüssel*, *Belegdatum* (`TTMM`), *Belegfeld 1* (numéro de document, limité aux caractères que DATEV autorise), *Buchungstext* (60 caractères), *Beleglink* (`BEDI "<GUID>"`, voir les documents ci-dessous), *Festschreibung* (0), *Fälligkeit*. Toutes les autres colonnes sont présentes et vides.
- **Taxe :** le montant est exporté **TTC** et la taxe est portée par la **BU-Schlüssel** (ou par le compte, s'il s'agit d'un compte automatique ; l'export vérifie qu'un compte à fonction automatique ne reçoit pas en plus une clé BU). DATEV ventile lui-même la taxe, aucune ligne de TVA séparée n'est donc exportée.
- **Documents :** `GET /api/accounting/datev/documents?from=&to=` est un ZIP (stocké, sans compression) pour **DATEV Belegtransfer / DATEV Unternehmen online** contenant
  - `document.xml` au format DATEV *Document v06.0* (espace de noms `http://xml.datev.de/bedi/tps/document/v06.0`) : un en-tête avec la date, le numéro de conseiller et de client (lorsqu'ils respectent le schéma) et le nom de l'entreprise ; un `document` par fichier avec un **GUID**, `type="1"` (**Rechnungseingang** : justificatifs comptabilisés) ou `type="2"` (**Rechnungsausgang** : factures et avoirs comptabilisés depuis la facturation), `processID="1"` (*buchungsrelevant* ; `&process=archive` donne `2`, archivage seul), une courte description et des mots-clés, et le fichier en `extension xsi:type="File"` ;
  - les fichiers : le justificatif d'origine et, pour une facture, son **premier PDF archivé** (celui qui a été envoyé, ZUGFeRD ou simple) ou, s'il n'y en a aucun, un PDF généré à la demande ;
  - `index.csv` (écriture, dates, numéro de document, partenaire, montant, fichier, SHA-256 avec contrôle, Rechnungseingang/-ausgang, GUID) ; `&index=0` l'omet si Belegtransfer ne doit voir que `document.xml` et les fichiers.
- **Beleglink :** les lignes EXTF d'une écriture liée à un document portent `BEDI "<GUID>"` dans la colonne *Beleglink*, avec le même GUID que ce document dans `document.xml`. Le GUID est dérivé du sous-compte et du document, de sorte que le Buchungsstapel et le ZIP des documents concordent quels que soient le moment et l'ordre de leur export. Les paiements ne portent pas de lien (leur document est la facture). `&beleglink=0` sur l'export laisse la colonne vide (si les documents ne vont pas chez DATEV). Importez d'abord les documents, puis le Buchungsstapel, pour que DATEV puisse résoudre les liens.
- **Limites de l'export des documents :** il n'est pas validé contre le XSD de DATEV dans la suite de tests (le format suit le schéma publié par DATEV), il contient au maximum 4 999 documents par ZIP (choisissez une période plus courte), aucun fichier de données de grand livre (`accountsReceivableLedger`/`accountsPayableLedger`) et aucun dossier de référentiel ; les documents des écritures manuelles sans justificatif ne sont pas inclus.
- Non couvert : centres de coûts, Skonto (escompte pour paiement anticipé), acomptes, cas particuliers de DATEV Rechnungswesen, formats XML de grand livre de l'interface XML de DATEV.
- **Testez un import avec votre expert-comptable avant de vous y fier.** Le format suit la description publiée par DATEV ; l'export n'est pas certifié par DATEV.

<a id="2-stock-and-purchasing"></a>
## 2. Stock et achats

*Stock et achats* : onglets Stock · Mouvements · Emplacements · Inventaire · Commandes fournisseurs · Valorisation · Paramètres.

- Les **articles** ont une référence SKU (unique par sous-compte), un nom, une unité, un code **EAN** (validé : chiffre de contrôle EAN-8/13, UPC-A, GTIN-14), des **variantes** facultatives (un article peut avoir un article parent), un lien avec un **produit** du module Produits, un stock minimum, une quantité de réapprovisionnement et un fournisseur (un contact du CRM plus la référence de l'article chez le fournisseur). Les articles qui ont un historique peuvent seulement être désactivés.
- **Lieux de stockage** ; un lieu par défaut (« Hauptlager »). Un lieu qui contient du stock ne peut pas être désactivé.
- **Mouvements :** réception de marchandises (avec coût unitaire), sortie de stock, transfert entre emplacements, correction (également négative). Le journal des mouvements est en ajout seul et conserve le coût moyen pondéré après chaque mouvement (la valorisation peut ainsi être calculée **à n'importe quelle date**). Un stock négatif est refusé, sauf si l'option *Autoriser un stock négatif* est activée.
- **Sortie de stock automatique :** quand une facture est **payée** (par défaut), **envoyée**, ou jamais (réglage *Sortie de stock automatique* dans les *Paramètres*), le stock des lignes de la facture est sorti. Une ligne est associée à un article par la référence SKU dans son texte (`[SKU-123]` ou le nom complet), le produit lié ou le nom de l'article ; les correspondances ambiguës sont ignorées, jamais devinées. `POST /api/inventory/issue-from-invoice/:id` lance l'opération à la main ; chaque facture n'est sortie qu'une seule fois. Les **commandes de la boutique en ligne** payées sortent toujours leurs marchandises (la référence SKU de la variante figure sur la ligne de facture) ; les variantes et le stock de la boutique sont ces articles ([store.md](store.md#products-variants-and-stock)).
- **Stock minimum :** quand le stock atteint le minimum ou passe en dessous, l'événement `stock.low` se déclenche **une fois par baisse** (déclencheur de workflow, avec le contact du fournisseur), et les utilisateurs qui ont le domaine *Stock* reçoivent une notification push. Relever le minimum ou réapprovisionner le réarme.
- **Inventaire (Inventur) :** un comptage liste les quantités attendues (figées à son démarrage) ; saisissez ce que vous avez compté ; à la clôture, les **écarts** sont enregistrés comme des mouvements de correction.
- **Commandes:** brouillon → commandée (éventuellement envoyée par e-mail au contact du fournisseur) → partiellement reçue → reçue. La réception enregistre l'entrée de marchandises au coût unitaire de la commande et déclenche `purchase_order.received`.
- **Valorisation :** valeur du stock au coût moyen pondéré, par article et par emplacement, à ce jour ou à une date passée (la date d'arrêté se termine à minuit dans le fuseau horaire du sous-compte) ; export CSV.

<a id="3-hr-basics"></a>
## 3. Les bases des RH

*RH* : des onglets pour l'équipe RH (Salariés · Absences · Agenda · Comptes de congés · Temps de travail · Checklists · Jours fériés · Paramètres), plus **Mon espace** pour chaque salarié.

- Les **salariés** peuvent être des accès HyperLevel ou des personnes sans aucun accès. Données du contrat : numéro (P-001 …), nom, coordonnées, poste, service, responsable (un accès), type d'emploi (temps plein, temps partiel, mini-job, stage ou apprentissage, indépendant), date de début et de fin, période d'essai, préavis, heures hebdomadaires, **jours travaillés** (par ex. du lundi au jeudi), jours de congés par an, **Land** pour les jours fériés, notes internes (équipe RH uniquement). Un contact du CRM peut être lié pour que les workflows puissent joindre la personne. La suppression n'est possible que pour les personnes parties, et par celles qui ont le droit de voir les données sensibles ; les durées de conservation des documents de paie (Lohnunterlagen, 6 à 10 ans) relèvent de l'employeur.
- Les **champs sensibles** sont stockés dans un seul bloc chiffré (AES-256-GCM, même gestion des clés que les autres secrets) et exigent le second verrou décrit plus haut. Les **documents** (contrat, certificats, bulletins de paie …, 8 Mo, PDF/images/texte/Office) ont une visibilité : *équipe RH uniquement*, *le salarié peut voir* ou *sensible*.
- **Absences :** types **congés**, **déclaration de maladie** et **autre** (avec un libellé, par exemple congé exceptionnel). Les jours travaillés sont décomptés à partir des jours travaillés du salarié, des **jours fériés du Land** et des demi-journées (début et/ou fin). La demande est contrôlée : pas avant le début ni après la fin du contrat, pas de chevauchement (deux demi-journées le même jour sont admises), **solde** de congés suffisant (par année civile, y compris à cheval sur deux années), et les salariés ne peuvent pas poser de congés dans le passé. Les **déclarations de maladie** enregistrent qu'une personne est absente, **jamais pourquoi** (données de santé) : aucun motif n'est conservé ; un indicateur facultatif signale qu'un certificat médical existe. Elles sont approuvées automatiquement si l'option *Les déclarations de maladie n'ont pas besoin d'approbation* est activée dans les *Paramètres*. Les congés et les autres absences suivent le circuit **demande → approbation** par les RH ou par le responsable du salarié ; **personne n'approuve sa propre demande** (sauf les administrateurs de l'agence : personne n'est au-dessus d'eux). Les RH peuvent saisir une absence directement approuvée, ou dépasser le solde de manière délibérée (`force`).
- **Calendrier de l'équipe:** les RH voient tous les types et tous les statuts ; les collègues voient les absences approuvées sous la forme « Congés » ou simplement « absent » (jamais une maladie en tant que telle) ainsi que leurs propres demandes.
- **Calcul des congés** (`server/services/hr-leave.ts`, fonctions pures, testées) :
  - *Jours fériés :* les fêtes liées à Pâques (Vendredi saint, lundi de Pâques, Ascension, lundi de Pentecôte, Fête-Dieu) et les jours fériés fixes par Bundesland, dont l'Épiphanie (BW, BY, ST), la Journée des femmes (BE, MV à partir de 2023), la Fête de la Réformation, la Toussaint, le Jour de pénitence et de prière (SN), la Journée mondiale de l'enfant (TH) et les jours fériés exceptionnels de Berlin. Les jours fériés locaux qui ne s'appliquent que dans une partie d'un Land (par ex. l'Assomption en Bavière, la Fête de la paix d'Augsbourg) ne sont **pas** inclus.
  - *Droits :* la totalité des jours annuels pour une année complète ; l'année d'arrivée ou de départ, **1/12 par mois complet d'emploi**, une fraction d'au moins une demi-journée étant arrondie au supérieur et une fraction plus petite conservée (§ 5 BUrlG).
  - *Solde :* droits + report + ajustements − congés approuvés ; les congés demandés sont *en attente* et réduisent ce qui est *disponible*. Le **report** se saisit par année (le système propose le reliquat non utilisé de l'année précédente, plafonné par le *Nombre maximum de jours reportables*) ; le report non utilisé à la **date d'expiration** (par défaut le 31 mars, désactivable) est perdu ; les congés pris jusque-là consomment d'abord le report.
- **Checklists :** des modèles standard d'**intégration (onboarding)** et de **départ (offboarding)** sont créés une fois par sous-compte (modifiez-les ou remplacez-les) ; le lancement d'un modèle pour un salarié fixe les échéances à partir de la date d'arrivée (intégration) ou de départ (offboarding). Les éléments reviennent aux RH, au salarié, au responsable ou à l'informatique ; les salariés cochent les leurs.
- **Aperçu du temps de travail :** par salarié, les heures théoriques d'une période (heures hebdomadaires réparties sur les jours travaillés, moins les jours fériés et les absences approuvées), les jours d'absence et, lorsqu'un module de suivi du temps est connecté, les heures enregistrées et l'écart. Les heures proviennent du suivi du temps du planificateur de projets (*Zeiterfassung*), rapprochées par accès : les saisies terminées qui n'ont pas été refusées sur une feuille de temps, comptées par jour dans le fuseau horaire du sous-compte. Voir [Hooks](#hooks-for-other-modules). Les RH elles-mêmes ne suivent pas le temps.

<a id="agents-workflows-and-api"></a>
## Agents, workflows et API

<a id="mcp-tools-hyperlevel-agent-claude-codex"></a>
### Outils MCP (agent HyperLevel, Claude, Codex)

| Outil | Domaine | Ce qu'il fait |
| --- | --- | --- |
| `ghl_booking_summary` | accounting | Écritures, produits, charges, résultat, principaux types de coûts, créances et dettes ouvertes sur une période |
| `ghl_euer_report` | accounting | EÜR d'une année ou d'une période |
| `ghl_vat_overview` | accounting | Chiffres clés de la déclaration de TVA pour un mois, un trimestre ou une année |
| `ghl_open_items` | accounting | Créances ou dettes ouvertes |
| `ghl_receipt_status` | accounting | Compteurs de la boîte des justificatifs et derniers justificatifs, ou un justificatif précis |
| `ghl_stock_levels` | inventory | Stock par article (recherche, stocks bas uniquement) |
| `ghl_low_stock` | inventory | Articles au minimum ou en dessous |
| `ghl_stock_movement` | inventory | Enregistrer une réception, une sortie ou une correction (modifie le stock) |
| `ghl_create_absence_request` | personal | Déposer une demande d'absence pour un salarié (par ID ou par e-mail) : n'approuve jamais, ne saute jamais les contrôles, ne voit jamais les champs sensibles |

Les outils passent par les routes habituelles : les mêmes permissions, le même cloisonnement et le même journal d'audit s'appliquent ; ils se trouvent dans le groupe d'outils *Back-office*.

<a id="workflow-triggers"></a>
### Déclencheurs de workflow

| Déclencheur | Se déclenche quand | Données de l'événement |
| --- | --- | --- |
| `stock.low` | le stock atteint le minimum ou passe en dessous (une fois par baisse) | `contactId` (fournisseur), `articleId`, `sku`, `name`, `qty`, `min_stock`, `reorder_qty`, `unit`, `supplier` |
| `purchase_order.received` | une commande fournisseur est entièrement reçue | ID et numéro de la commande, fournisseur |
| `receipt.received` | un justificatif est arrivé (envoi de fichier, photo, e-mail) | `receiptId`, `source`, `file` |
| `receipt.booked` | un justificatif a été comptabilisé | `contactId`, `receiptId`, `entryId`, `entryNumber`, `supplier`, `invoiceNo`, `gross_cents`, `account`, `payment` |
| `absence.requested` | une absence a été demandée ou notée | `contactId` (lié ou par e-mail), `absenceId`, `employeeId`, `name`, `type`, `label`, `start_date`, `end_date`, `days`, `status` |
| `absence.approved` | approuvée (y compris les déclarations de maladie confirmées automatiquement) | idem |
| `absence.rejected` | refusée | idem |

Les workflows ont besoin d'un contact pour s'exécuter ; quand un événement n'en a pas (un salarié sans contact CRM ni correspondance d'e-mail), le workflow ne démarre pas. Les notifications push sont envoyées aux approbateurs (demande), au salarié (décision) et aux utilisateurs du domaine *Stock* (stock bas).

<a id="api-overview"></a>
### Vue d'ensemble de l'API

Toutes les routes sont des routes de sous-compte (`x-location-id` ou une clé d'API) et sont listées dans `docs/api.md`. En bref :

- `/api/accounting/…` : `status`, `setup`, `settings`, `accounts`, `tax-codes`, `entries` (+ `/:id/storno`), `periods`, `periods/lock`, `audit`, `verify`, `summary`, `receipts` (+ `/status`, `/:id/extract|discard|book`), `documents/:id` (+ `/verify`), `inbound` (+ `/rotate`), `bank/*`, `reports/susa|bwa|euer|ustva|open-items|journal.csv`, `datev/preview|export|documents`, `autopost/run`
- `/api/inventory/…` : `status`, `settings`, `places`, `articles` (+ `from-product`), `stock`, `low-stock`, `movements`, `transfers`, `valuation`, `counts`, `orders`, `issue-from-invoice/:id`
- `/api/hr/…` : `access`, `settings`, `users`, `employees` (+ `/:id/sensitive|documents|balance|leave-years/:year`), `documents/:id`, `absences` (+ `/:id/approve|reject|cancel`), `calendar`, `holidays`, `status`, `working-time`, `checklist-templates`, `checklists`
- `/api/me/hr/…` : le dossier de la personne qui appelle : `/api/me/hr`, `balance`, `absences` (+ `/:id/cancel|decide`), `approvals`, `calendar`, `holidays`, `documents`, `checklists`
- `/hooks/<sub-account>/receipts?key=…` : la boîte publique de réception des justificatifs (JSON, jusqu'à 24 Mo et 10 pièces jointes par appel, protégée par clé)

<a id="mobile-api"></a>
### API mobile

`GET/POST /api/mobile/receipts`, `GET/POST /api/mobile/absences` (+ `/:id/cancel`, `/calendar`, `/approvals`, `/:id/decide`) et `GET /api/mobile/stock/low` : de fins relais vers les routes ci-dessus, avec les mêmes domaines et les mêmes contrôles (documentés dans `docs/api.md` → Mobile-App). Un jeton d'appareil n'atteint jamais `/api/hr`, les champs sensibles restent donc fermés sur le téléphone.

<a id="hooks-for-other-modules"></a>
## Hooks pour les autres modules

- `app.services.stripeEvents: ((app, event) => void)[]` : le module Stripe les appelle pour les événements qu'il ne traite pas lui-même ; la comptabilité s'en sert pour les payouts, les frais et les remboursements.
- `app.services.accounting` : utilisé par le côté factures (et les tests) pour déclencher une comptabilisation de rattrapage ; `app.services.accountingPending` / `accountingFlush` permettent aux tests et à l'arrêt du serveur d'attendre le travail en arrière-plan.
- **Suivi du temps (planificateur de projets) ↔ RH**, dans les deux sens il s'agit de simples hooks de service, chaque côté peut donc être remplacé :
  - Les RH **offrent** `app.services.absences.forUser(locationId, userId, from, to)` → `[{ date, type: 'vacation'|'sick'|'other'|'holiday', value, name? }]` (absences approuvées et jours fériés du Land de la personne, `value` 1 ou 0,5) et `app.services.absences.targetHours(locationId, userId, from, to)` → des heures, ou `null` quand l'accès n'est pas un salarié.
  - Les RH **consomment** `app.services.workingTimeProvider.hoursByUser(locationId, from, to)` → `{ [userId]: hours }` (synchrone ou une promesse). Si aucun module ne le fournit, l'aperçu du temps de travail n'affiche que les heures théoriques et les absences (`tracking_connected: false`).
  - `modules/backoffice-time.ts` fait la liaison avec le planificateur : il enregistre `workingTimeProvider` à partir de `pm_time_entries` (lecture seule, sommes par accès uniquement : aucune note, tâche ni aucun projet n'en sort) quand cette table existe et qu'aucun autre module n'a enregistré de fournisseur avant.
- `app.services.hrBalance(locationId, employeeId, year)` : solde de congés ; `app.services.hrHolidays(year, state)` : les jours fériés.
- `app.services.privacyErase` : la comptabilité, le stock et les RH enregistrent des hooks qui **délient** un contact effacé au lieu de supprimer des enregistrements à conserver.

<a id="self-hosting-checklist"></a>
## Liste de contrôle pour l'auto-hébergement

Aucun nouveau paquet et aucune nouvelle variable d'environnement. Par sous-compte :

1. **Comptabilité → Paramètres :** choisissez SKR03/SKR04, vérifiez l'affectation, le mode de TVA, Soll/Ist et le début de l'exercice ; saisissez le numéro de conseiller et de client si l'expert-comptable utilise DATEV ; décidez si les factures liées à Norman sont ignorées.
2. **Boîte de réception des justificatifs (facultatif) :** dirigez un service de transfert d'e-mails vers l'URL affichée dans les *Paramètres* (`/hooks/<sub-account>/receipts?key=…`, JSON avec `from`, `subject` et `attachments: [{ filename, content_type, content (base64) }]`, jusqu'à 10 par e-mail). Gardez la clé secrète ; renouvelez-la si elle a fuité ; ajoutez les expéditeurs autorisés.
3. **Lecture par l'IA (facultatif) :** ajoutez une connexion IA avec un modèle capable de vision (Anthropic ou OpenAI) sous *Paramètres → IA*. Sans elle, les justificatifs sont saisis à la main. De vrais justificatifs quittent votre serveur pour ce fournisseur : indiquez-le dans votre politique de confidentialité.
4. **Stripe (facultatif) :** le webhook Stripe existant suffit ; vérifiez qu'il transmet aussi `payout.paid` et `charge.refunded` pour les écritures du compte d'attente.
5. **Permissions :** donnez `accounting` à la personne chargée de la comptabilité, `inventory` au personnel de l'entrepôt, `personal` à l'équipe RH (explicitement) et, pour les quelques personnes qui peuvent voir les salaires, inscrivez-les sous *RH → Paramètres*. Liez les salariés à leurs accès pour qu'ils puissent déposer leurs absences.
6. **Sauvegardes :** le grand livre, l'archive des documents (`<data dir>/acc-docs`) et les documents RH (`<data dir>/hr-docs`) font partie de ce qui doit être sauvegardé ; la sauvegarde de la base de données de la plateforme couvre les tables, pas les fichiers.
7. **Jours fériés :** définissez le Land par défaut par sous-compte, et par salarié lorsqu'il diffère.

<a id="not-included"></a>
## Non inclus

La transmission ELSTER, la conformité GoBD certifiée, FinTS/EBICS (la synchronisation bancaire passe par la DSP2 via Enable Banking, en lecture seule), la paie (Lohnabrechnung), le suivi du temps, le XML de grand livre DATEV (Rechnungsdaten) et la comptabilité analytique, les écritures multidevises (le champ devise existe, les valeurs sont en EUR), les tableaux d'amortissement (les immobilisations sont comptabilisées comme des achats) et les jours fériés locaux en dessous de l'échelle du Land.
