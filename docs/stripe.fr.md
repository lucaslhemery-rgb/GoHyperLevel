[English](stripe.md) · [Deutsch](stripe.de.md) · [Español](stripe.es.md) · **Français**

<a id="stripe-payments"></a>
# Paiements avec Stripe

Chaque sous-compte connecte **son propre compte Stripe**. Ensuite :

- **Factures :** le lien client (`/i/…`) de chaque facture ouverte affiche **« Payer maintenant (carte, SEPA, Apple Pay …) »**. Le bouton ouvre Stripe Checkout pour le **montant restant dû** avec l'adresse e-mail du client : une facture intacte avec toutes ses lignes (TTC) ; si une partie est déjà réglée, créditée par un avoir ou, sur une facture de solde, déduite par des factures partielles, une seule ligne **« Solde restant de la facture RE-… »** qui nomme ce qui a été déduit (avec la mention de TVA, comme sur les lignes). S'il ne reste rien à payer, il n'y a pas de bouton. Après le paiement, la facture passe à **payée** (avec la date et la référence Stripe), le déclencheur de workflow **« Facture payée »** se déclenche et les webhooks sortants reçoivent `invoice.paid` (avec `via: "Stripe"`).
- **Produits :** chaque produit a un **lien d'achat** public `https://<domain>/buy/<product-id>` ou, avec un nom court, `…/buy/online-kurs`. Après un achat : le contact est créé ou retrouvé par son adresse e-mail, une **facture payée** est créée (et envoyée automatiquement par e-mail si vous le souhaitez), le contact reçoit le tag **`kauf:<short-name>`** (par ex. pour débloquer des formations) et le déclencheur de workflow **« Produit acheté »** se déclenche (`product.purchased` avec `contactId`, `productId`, `invoiceId`).
- Les **produits en abonnement** (intervalle mensuel ou annuel) fonctionnent comme des abonnements Stripe : chaque renouvellement crée ici une facture payée et, quand le client résilie, le tag d'achat est retiré.
- Dans **Factures et devis**, « Stripe connecté » indique le statut et « via Stripe » marque les factures payées en ligne ; la facture indique quand elle a été payée et avec quelle référence (lien vers le dashboard Stripe).

**Autres prestataires de paiement :** en plus de Stripe, vous pouvez connecter **PayPal** (avec « Pay later ») et **Mollie** (iDEAL, virement SEPA, cartes, Klarna), sous *Paramètres → Stripe et paiements*. La page d'achat demande alors avec quel moyen payer, les factures reçoivent un second bouton à côté de « Payer maintenant » qui mène à la page de paiement (où les cartes cadeaux peuvent aussi être utilisées), et la [boutique en ligne](store.md) propose tous les prestataires connectés. Les abonnements et les échéanciers restent chez Stripe. Mise en place et déroulement : [payment-providers.md](payment-providers.md).

<a id="setup-5-minutes"></a>
## Mise en place (5 minutes)

1. **Clé secrète :** dashboard Stripe → *Developers* → *API keys* → « Secret key » (`sk_live_…` ; pour essayer, utilisez d'abord `sk_test_…` en mode test). Saisissez-la dans l'application sous **Paramètres → Stripe** et enregistrez : l'application vérifie la clé tout de suite (« Tester la connexion » fonctionne à tout moment).
2. **Webhook :** dashboard Stripe → *Developers* → *Webhooks* → **« Add endpoint »**
   - URL de l'endpoint : `https://<your-domain>/hooks/stripe/<locationId>` ; l'adresse complète est affichée sous Paramètres → Stripe, prête à copier.
   - Événements : `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed` ; pour les produits en abonnement, aussi `invoice.paid` et `customer.subscription.deleted`. En option, `charge.refunded` (déclencheur de workflow « Paiement remboursé »), `invoice.payment_failed` et `checkout.session.async_payment_failed` (déclencheur « Échec du paiement », [docs/workflow-actions.md](workflow-actions.md#triggers)) et `customer.subscription.deleted` (déclencheur « Abonnement résilié / terminé »). `charge.refunded` : les remboursements signalent `payment.refunded` (webhooks et workflows) et annulent les commissions d'affiliation ([docs/growth.md](growth.md#affiliate-manager)).
   - Pour le déclencheur **Paiement abandonné (panier abandonné)**, ajoutez aussi `checkout.session.expired` ([E-mail marketing](email-marketing.md#abandoned-cart)) : grâce à lui, Stripe signale au bout de 24 heures une page de paiement non réglée.
   - Pour les [échéanciers de paiement](payment-plans.md) et les [relances d'impayés](dunning.md), ajoutez en plus : `invoice.payment_failed`, `invoice.payment_action_required`, `customer.subscription.updated` (et `invoice.paid`, `customer.subscription.deleted`, `checkout.session.completed` comme ci-dessus). Pour les échéanciers et les abonnements, configurez **Smart Retries** dans Stripe sous *Settings → Subscriptions and emails → Failed payments*.
   - Après la création, affichez le **signing secret** de l'endpoint (`whsec_…`) et saisissez-le sous Paramètres → Stripe.
3. **Moyens de paiement :** dashboard Stripe → *Settings* → *Payment methods*. Checkout affiche automatiquement tout ce qui y est actif (carte, prélèvement SEPA, Apple Pay, Google Pay, Klarna …). Avec Stripe Checkout, Apple Pay ne demande pas de vérification de domaine propre.

La clé et le signing secret sont stockés chiffrés et ne sont jamais renvoyés au navigateur (seul `sk_test_…abcd` sert d'indice). « Déconnecter » supprime les deux ; « Payer maintenant » et les liens d'achat sont alors désactivés.

<a id="buy-links"></a>
## Liens d'achat

Produits → copiez le **« Lien d'achat »** du produit et réglez-le avec l'icône d'engrenage :

| Réglage | Effet |
| --- | --- |
| Nom court | `/buy/<short-name>` à la place de l'ID du produit (unique sur l'ensemble des sous-comptes) |
| Tag pour les acheteurs | Par défaut `kauf:<short-name>` (sans nom court : tiré du nom du produit) |
| Redirection après l'achat | par ex. la page de la formation ou une page de remerciement (`https://…`) ; sinon l'application affiche une page de remerciement |
| Lien d'achat actif | Désactivé = la page n'est pas accessible |

Le lien ouvre une petite page produit avec le prix (TTC) et « Acheter », avec un order bump et un champ de code promo s'ils sont configurés (voir ci-dessous). Si vous ajoutez `?email=kunde@example.com` au lien, l'adresse e-mail est préremplie dans Stripe (pratique depuis des funnels ou des e-mails).

<a id="order-bump-upsell-and-discount-codes"></a>
## Order bump, upsell et codes promo

Également dans la fenêtre de l'engrenage du lien d'achat, à valider avec *Enregistrer*. **Aucune clé ni aucun événement de webhook supplémentaire** n'est nécessaire.

| Réglage | Effet |
| --- | --- |
| Order bump | Un second produit (achat unique, même devise) sous forme de case à cocher sur la page d'achat, avec son propre texte. Quand elle est cochée → seconde ligne dans Stripe Checkout ; la facture payée contient les deux lignes (chacune avec son propre taux de taxe). Le contact reçoit les deux tags d'achat, « Produit acheté » se déclenche pour les deux produits (l'événement du bump porte `via: "order_bump"`). Fonctionne aussi avec les produits en abonnement (le bump est débité une fois, avec le premier paiement). |
| Upsell en un clic | Un produit (achat unique) proposé juste après le paiement. Pour cela, Checkout crée un client Stripe et enregistre le moyen de paiement (`customer_creation=always`, `payment_intent_data.setup_future_usage=off_session`). « Oui, l'ajouter » débite sans nouvelle saisie (PaymentIntent `off_session`, `confirm`) ; il crée sa propre facture payée, avec tag et « Produit acheté » comme pour tout achat. Si la banque demande une confirmation (3-D Secure, `authentication_required`) ou si la carte est refusée, le client continue sur une page de paiement Stripe normale pour le produit d'upsell (client et e-mail préremplis). « Non, merci » mène à la page de remerciement ou à la redirection du produit principal. L'offre est valable une heure et ne peut être acceptée qu'une fois. Uniquement après des achats uniques (pas après un abonnement). La fenêtre indique combien de fois l'offre a été proposée et acceptée. |
| Codes promo | Vos propres codes par produit : pourcentage ou montant fixe (TTC), avec au besoin une date d'expiration et un nombre maximal d'utilisations, et désactivables. Les acheteurs saisissent le code sur la page d'achat (vérifié aussitôt, le total s'actualise) ; Checkout débite le prix réduit et la facture affiche la remise sur une ligne à part. S'applique au produit principal, pour les achats uniques seulement. Avec un maximum, une utilisation est réservée tant que l'acheteur est sur la page de paiement Stripe : la page expire au bout de 31 minutes et, si l'achat n'aboutit pas, le code redevient disponible (un paiement SEPA le retient jusqu'à la réponse de la banque). Un code « pour les 10 premiers » n'est ainsi attribué que dix fois, même avec de nombreux acheteurs simultanés. |
| Autoriser les codes promo Stripe | Affiche le champ des codes promotionnels sur la page de paiement Stripe (`allow_promotion_codes`). Vous créez les codes dans le dashboard Stripe (*Product catalog → Coupons*). La remise accordée par Stripe apparaît sur la facture sur une ligne « Coupon (Stripe) ». Si l'un de vos propres codes promo est utilisé, le champ Stripe est désactivé. |

**Pour l'upsell, dans le dashboard Stripe :** rien de plus : les cartes, Apple Pay, Google Pay et SEPA peuvent être enregistrés pour des paiements ultérieurs. Avec SEPA, le paiement de l'upsell est d'abord « en cours » ; l'application interroge Stripe toutes les 10 minutes et émet la facture dès que l'argent est confirmé.

**Tests A/B :** les liens d'achat des pages de funnel dont un test A/B est en cours reçoivent automatiquement l'identifiant du visiteur (`?ab=…`) ; il traverse la page d'achat jusqu'aux métadonnées de Checkout, pour que l'achat soit attribué à la bonne variante.

<a id="what-happens-when-someone-pays"></a>
## Ce qui se passe quand quelqu'un paie

- Stripe signale le paiement à `/hooks/stripe/<locationId>`. La signature (`Stripe-Signature`, HMAC-SHA256 sur l'horodatage et le corps) est vérifiée ; plus de 5 minutes ou signature fausse → rejet.
- Chaque événement n'est traité qu'une fois (Stripe répète les webhooks en cas d'erreur). Une facture n'est jamais marquée « payée » deux fois, et un achat ne crée jamais deux factures.
- Quand le client revient de Stripe, l'application interroge Stripe directement : la facture apparaît donc payée tout de suite, même si le webhook est encore en route.
- Le **prélèvement SEPA** prend quelques jours : tant que Stripe n'a pas confirmé l'argent (`checkout.session.async_payment_succeeded`), le paiement est « en cours ». Pendant ce temps, la facture affiche à la place de « Payer maintenant » une note indiquant qu'un paiement est en cours de traitement, et n'ouvre pas de seconde page de paiement (le client paierait deux fois) ; après trois semaines sans réponse, le bouton revient. En cas d'échec, cela apparaît dans l'activité du contact et la facture peut de nouveau être payée en ligne.
- Un double clic sur « Payer maintenant » ouvre une page de paiement, pas deux ; toute personne qui revient dans les 30 minutes obtient la même (tant que le montant restant dû est le même).
- Ce qui arrive est ce qui est comptabilisé, jamais plus que ce qui est dû : le montant restant dû rend la facture payée, toute somme inférieure est comptabilisée comme **paiement partiel** (la facture reste ouverte avec le solde). S'il arrive davantage, par exemple parce qu'un virement ou un avoir est entré entre l'ouverture de la page de paiement et le règlement, seul le montant dû est comptabilisé. Chaque écart (trop, pas assez, une autre devise, de l'argent pour une facture où plus rien n'est dû) apparaît dans le journal de la facture (`payment.mismatch`) et dans l'activité du contact, pour qu'un remboursement ne soit pas oublié. Un même paiement (nouvelle tentative du webhook, événement PaymentIntent, retour depuis Stripe) n'est comptabilisé qu'une fois.
- Les liens d'achat et les paiements Stripe créent des factures **finalisées** avec le numéro suivant de la série de numérotation des factures (GoBD, voir [invoicing.md](invoicing.md)) ; un brouillon est finalisé au moment où il est payé. Un remboursement dans Stripe n'annule pas la facture de lui-même : vous le faites avec « Annuler la facture » sur la facture (cela n'est automatique que pour les prises de rendez-vous payantes).

<a id="testing"></a>
## Tests

En mode test (`sk_test_…`), payez avec la carte de test `4242 4242 4242 4242`, n'importe quelle date d'expiration future et n'importe quel cryptogramme. En local, sans adresse publique, la [Stripe CLI](https://docs.stripe.com/stripe-cli) transmet les webhooks :

```bash
stripe listen --forward-to localhost:4700/hooks/stripe/<locationId>
# shows a whsec_… – enter it under Settings → Stripe
```
