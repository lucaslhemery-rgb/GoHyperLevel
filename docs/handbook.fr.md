[English](handbook.md) · [Deutsch](handbook.de.md) · [Español](handbook.es.md) · **Français**

# Manuel : Reprendre l'entreprise avec HyperLevel

Ce manuel est la version imprimée du guide complet **« Reprendre l'entreprise »** de l'**Académie** (l'entrée *Académie* du menu de HyperLevel). En 14 chapitres, il accompagne la personne qui prend la suite dans tout ce qu'il faut pour diriger l'entreprise : de l'accès sécurisé à la routine quotidienne, jusqu'à l'exploitation du serveur. L'ensemble demande environ 5 heures ; chaque chapitre peut se faire séparément et se reprendre plus tard.

> Le mieux est de faire les chapitres directement dans l'application : la visite guidée y met en évidence chaque champ et chaque bouton, l'explique et attend que vous l'ayez essayé. Pour vous exercer, l'Académie peut créer une **entreprise d'entraînement** avec des clients inventés : rien ne peut y casser et rien n'est envoyé.

**Sommaire**

1. [Accès et sécurité](#chapitre-1--accès-et-sécurité) – Mot de passe, connexion à deux facteurs, appareils, qui a accès, et où sont rangés les identifiants (jamais en clair).
2. [Vue d'ensemble de l'agence](#chapitre-2--vue-densemble-de-lagence) – Projets et clients, sélecteur de projet, Ctrl+K et les sessions Claude de chaque projet.
3. [Routine quotidienne](#chapitre-3--routine-quotidienne) – La tournée de 15 minutes chaque matin : boîte de réception (avec WhatsApp et les appels), tâches, rendez-vous, pipeline, tickets, et votre propre tableau de bord.
4. [Clients et projets](#chapitre-4--clients-et-projets) – Fiches contact et entreprise, objets et propriétés personnalisés, fiche du projet, surveillance des sites web, documents et artefacts Claude.
5. [Marketing](#chapitre-5--marketing) – Campagnes avec l'éditeur d'e-mails, Social Planner, workflows, attribution, affiliés, publicité, scoring des leads et rapports marketing.
6. [Sites web et funnels](#chapitre-6--sites-web-et-funnels) – Éditeur de pages, blog, tests A/B, formulaires, réservation par agenda et domaines personnalisés.
7. [Formations et communauté](#chapitre-7--formations-et-communauté) – Formations en ligne, espace membres et groupes de communauté : accès, modération, membres.
8. [Chiffre d'affaires](#chapitre-8--chiffre-daffaires) – Factures et devis, Stripe, produits et liens d'achat, comptabilité avec Norman, contrats.
9. [Réputation](#chapitre-9--réputation) – Recueillir des avis, connecter le profil d'entreprise Google, répondre aux avis.
10. [Service et support](#chapitre-10--service-et-support) – Tickets et SLA, attribution, boîte mail du support, base de connaissances, satisfaction (CSAT/NPS) et clients à risque dans le score de santé.
11. [IA](#chapitre-11--ia) – Assistant IA dans la boîte de réception et le chat, agent téléphonique IA et les outils Claude (MCP).
12. [Paramètres et intégrations](#chapitre-12--paramètres-et-intégrations) – Canaux, téléphonie, Stripe, catalogue des intégrations, Zapier/Make/n8n, import HubSpot, OAuth, Todoist, Supabase, application Android, SaaS, marque blanche, domaines, snapshots.
13. [Exploitation](#chapitre-13--exploitation) – Sauvegardes, journal, la routine hebdomadaire sur les ressources du serveur et que faire quand un site web est en panne.
14. [Liste de contrôle finale](#chapitre-14--liste-de-contrôle-finale) – Cochez tout : accès, envoi, paiements, sauvegardes, sites web, automatisations. L'entreprise est alors reprise.

---

## Chapitre 1 : Accès et sécurité

Mot de passe, connexion à deux facteurs, appareils, qui a accès, et où sont rangés les identifiants (jamais en clair). *(environ 20 minutes)*

1. **Bienvenue dans la reprise** – Ce guide vous accompagne en 14 chapitres à travers tout ce qu'il faut pour diriger l'entreprise avec HyperLevel. Chaque chapitre dure de 10 à 35 minutes. Mettez en pause à tout moment avec ✕ : l'Académie reprend exactement là où vous en étiez.
2. **La règle de base pour les identifiants** – Les mots de passe, clés d'API et jetons vont dans un **gestionnaire de mots de passe** (par ex. 1Password ou Bitwarden), jamais dans des notes, des e-mails, des chats ni la fiche du projet. HyperLevel ne réaffiche jamais les secrets enregistrés, il indique seulement « enregistré ».
3. **Votre mot de passe** *(Paramètres → Mon compte)* – Quelqu'un d'autre vous a donné votre mot de passe ? Changez-le maintenant : long, unique, tiré du gestionnaire de mots de passe.
4. **Activer la double authentification** – Avec la 2FA, un mot de passe volé ne suffit plus. À la connexion, HyperLevel demande en plus un code à 6 chiffres de votre application d'authentification. – *Comment faire :* Cliquez sur **Configurer la 2FA**, scannez le code QR avec l'application et saisissez le code.
5. **Mettre à l'abri les codes de secours** – Après l'activation, des codes de secours s'affichent. Enregistrez-les dans le gestionnaire de mots de passe ou imprimez-les : ils servent si vous perdez votre téléphone.
6. **Appareils connectés** – Lors d'une passation : déconnectez tous les autres appareils. Ensuite, vous êtes la seule personne connectée.
7. **Qui a accès ?** *(Paramètres → Équipe)* – Supprimez les accès des anciens membres et vérifiez qui est **Admin**. Chaque admin devrait avoir le repère 2FA vert ; sinon, choisissez « Réinitialiser la 2FA » et faites-la configurer de nouveau.
8. **État de la passation** *(Académie)* – Vous voyez ici d'un coup d'œil qui n'a pas encore la 2FA, ce qui est configuré et ce qui manque. Nous y revenons à la fin.
9. **Les clés pour Claude et les autres** *(Agence → API et MCP)* – Les clés d'agence permettent à Claude (MCP) et à d'autres programmes d'accéder au système. Supprimez les clés inconnues ou anciennes ; les nouvelles ne s'affichent qu'une fois : rangez-les tout de suite dans le gestionnaire de mots de passe.
10. **Clés d'API du sous-compte** *(Paramètres → API et webhooks)* – Même chose pour chaque sous-compte : supprimez ce que vous ne connaissez pas. « Dernière utilisation » montre ce qui sert encore.
11. **Les comptes en dehors de HyperLevel** – Listez tous les comptes qui appartiennent à l'entreprise : registraire de domaines, serveur (par ex. Hostinger), Stripe, Twilio, Meta, Google, Anthropic, boîte mail. Pour chacun : identifiants dans le gestionnaire de mots de passe, 2FA activée, e-mail de facturation et de contact à jour.

**Ce que vous avez appris :**

- Où ranger les identifiants : dans le gestionnaire de mots de passe, jamais dans des notes ou des e-mails
- Protéger votre propre accès avec la 2FA et des codes de secours
- Déconnecter les appareils inconnus
- Vérifier les accès, les admins et les clés

En savoir plus : [Fonctions : sécurité](../README.md#features)

---

## Chapitre 2 : Vue d'ensemble de l'agence

Projets et clients, sélecteur de projet, Ctrl+K et les sessions Claude de chaque projet. *(environ 15 minutes)*

1. **Tous les projets** *(Agence → Projets)* – Chaque carte est un projet ou un client (sous-compte), avec son statut, la disponibilité du site web, les opportunités ouvertes, les tâches et le courrier. Un clic vous y emmène.
2. **Votre projet** *(Projet)* – Chaque projet a une fiche : de quoi il s'agit, comment il avance, où se trouve chaque chose.
3. **Sélecteur de projet** – En haut à gauche, vous passez d'un projet à l'autre, avec une recherche. Les derniers utilisés sont en haut.
4. **Ctrl+K** – La barre de commandes trouve les projets, les pages, les documents et les sessions Claude. – *Comment faire :* Cliquez sur **Aller à** ou appuyez sur Ctrl+K.
5. **Essayez** – Tapez le nom d'un projet et appuyez sur Entrée. Échap ferme la barre.
6. **Sessions Claude** – Beaucoup de projets ont une session Claude (claude.ai/code) dans laquelle on travaille sur le projet. Le lien se trouve ici et sur le bouton Claude : vous reprenez ainsi aussi le développement en cours.
7. **Documents et artefacts** – Rapports, concepts et artefacts Claude du projet. Lisez-les une fois lors de la reprise.
8. **Clients** *(Agence → Clients)* – Tous les clients avec leurs contacts, sites web et accès. C'est aussi ici que vous créez de nouveaux clients.
9. **Sur tous les projets** *(Agence → Projets)* – Les contacts, opportunités, tâches et documents existent aussi tous projets confondus : pratique pour faire le point le matin.
10. **L'aide est toujours là** – Vous bloquez sur une page ? Cliquez sur le **?** en haut à droite : la visite guidée correspondante y démarre.

**Ce que vous avez appris :**

- Retrouver tous les projets et clients
- Passer vite d'un endroit à l'autre avec le sélecteur de projet et Ctrl+K
- Où sont rattachés les sessions Claude et les documents d'un projet
- Utiliser les listes tous projets confondus

En savoir plus : [En tant qu'agence](../README.md#features)

---

## Chapitre 3 : Routine quotidienne

La tournée de 15 minutes chaque matin : boîte de réception (avec WhatsApp et les appels), tâches, rendez-vous, pipeline, tickets, et votre propre tableau de bord. *(environ 20 minutes)*

1. **La tournée du matin** – Chaque matin la même tournée, env. 15 minutes : 1. tableau de bord, 2. boîte de réception, 3. appels manqués, 4. tâches, 5. rendez-vous, 6. pipeline, et si vous faites du service client : 7. tickets. Avec plusieurs projets : d'abord la vue d'ensemble de l'agence.
2. **1. Tableau de bord** *(Tableau de bord)* – Un coup d'œil suffit : nouveaux contacts, messages, rendez-vous, chiffre d'affaires. Des chiffres inhabituels ? Creusez.
3. **2. Boîte de réception : seulement le nouveau** *(Conversations)* – E-mail, SMS, WhatsApp, Messenger, Instagram, chat et appels arrivent tous ici. – *Comment faire :* Cliquez sur **Nouvelles**.
4. **Tout traiter** – De haut en bas : ouvrez, répondez ou gardez sous forme de tâche. Sous « Brouillons », les réponses de l'assistant IA et les brouillons d'e-mail importés attendent votre validation.
5. **Répondre** – En bas de l'historique, choisissez le canal et écrivez. Sur WhatsApp, la fenêtre de 24 heures s'applique ; ensuite, seulement avec un modèle.
6. **3. Appels manqués** *(Appels)* – Qui a appelé sans joindre personne, avec le message vocal à écouter. – *Comment faire :* Cliquez sur **Manqués**.
7. **Rappeler** – « Rappeler » fait d'abord sonner chez vous (téléphone ou navigateur), puis établit la liaison.
8. **4. Tâches** *(Tâches)* – Qu'est-ce qui est dû aujourd'hui, qu'est-ce qui est en retard (en rouge) ? Cochez ce qui est fait, créez les nouvelles tâches avec une date.
9. **5. Rendez-vous** *(Agenda)* – Les rendez-vous à venir. Après un rendez-vous, indiquez son statut (venu / absent) : cela compte pour le tableau de bord et peut démarrer des workflows.
10. **6. Pipeline** *(Opportunités)* – Faites avancer les opportunités, actualisez les valeurs, marquez les gagnées et les perdues. Un pipeline bien tenu, c'est votre prévision de chiffre d'affaires.
11. **7. Tickets** *(Tickets)* – Si vous faites du support : triez par « SLA d'abord » et filtrez sur « Sans responsable » ; ce qui est menacé passe en premier. Plus de détails dans le chapitre « Service et support ».
12. **Votre tableau de bord du matin** *(Rapports)* – Sous **Rapports**, vous créez en un clic un tableau de bord à partir d'un modèle (par ex. « Ventes » ou « Activité »), et vous pouvez vous le faire envoyer chaque matin avec « Par e-mail ».
13. **Tous les projets d'un coup** *(Agence → Tâches)* – Avec plusieurs projets : Agence → Tâches affiche toutes les tâches ouvertes de tous les projets, celles en retard d'abord.
14. **Astuce : des notifications sur votre téléphone** *(Paramètres → Mon compte)* – Activez les notifications push pour ne plus avoir à vérifier sans cesse : nouveaux messages, tâches à échéance, paiements.

**Ce que vous avez appris :**

- L'ordre fixe de la tournée du matin
- Traiter les messages non lus et les appels manqués
- Garder un œil sur les tâches et les rendez-vous
- Tenir le pipeline à jour
- Utiliser votre propre tableau de bord sous Rapports

En savoir plus : [Les fonctions en un coup d'œil](../README.md#features)

---

## Chapitre 4 : Clients et projets

Fiches contact et entreprise, objets et propriétés personnalisés, fiche du projet, surveillance des sites web, documents et artefacts Claude. *(environ 25 minutes)*

1. **Trouver un client** *(Contacts)* – Nom, e-mail, téléphone ou entreprise : la recherche trouve tout. – *Comment faire :* Cherchez un client, par ex. « Anna ».
2. **Ouvrir** – Un clic sur la ligne ouvre la fiche du contact avec toutes ses données et son historique. – *Comment faire :* Cliquez sur un contact.
3. **La fiche** – Toutes les données, les champs personnalisés, les tags, « Ne pas déranger » et les actions : appeler, demander un avis, rédiger une facture.
4. **L'historique** – Tout ce qui s'est passé avec le client : messages, rendez-vous, formulaires, achats, notes, tâches. Pour les clients importants, lisez tout une fois.
5. **Tags** – Les tags pilotent les newsletters, les workflows et les accès aux formations. Modifiez-les en connaissance de cause : retirer un tag peut par exemple supprimer l'accès à une formation.
6. **Entreprises** *(Entreprises)* – Les contacts sont rattachés à des entreprises, automatiquement par le champ « Entreprise » ou le domaine de l'e-mail. La page de l'entreprise montre tous ses contacts, opportunités, tickets et tâches.
7. **Entreprises en double** – Après une reprise, des entreprises apparaissent souvent en double (« Exemple SARL » et « Exemple »). Cherchez le nom et réunissez-les sur la page de l'entreprise avec « Fusionner ».
8. **Objets personnalisés** *(Objets)* – Y a-t-il des objets personnalisés comme des projets, des contrats ou des véhicules ? Ils figurent ici et dans la barre latérale, avec leurs fiches et leurs associations avec les contacts et les entreprises.
9. **La fiche du projet** *(Projet)* – De quel projet s'agit-il, quels objectifs, quels liens, quels serveurs ? Tenez-la à jour : c'est la mémoire de l'entreprise.
10. **Surveillance des sites web** – Vert = le site web répond. Il est vérifié toutes les 10 minutes ; en cas de panne, vous recevez une alerte.
11. **Saisir le site web** – Sans adresse, la surveillance est elle aussi désactivée.
12. **Documents et artefacts** – Concepts, rapports et artefacts Claude. Claude dépose ses rapports directement ici au moyen des outils MCP.
13. **Tous les documents** *(Agence → Documents)* – Tous les documents de tous les projets au même endroit, que Ctrl+K permet aussi de trouver.
14. **Propriétés** *(Propriétés)* – Il vous manque une information (par ex. « Fin de contrat ») ? Sous Propriétés, vous créez des champs personnalisés pour les contacts, entreprises, opportunités et objets personnalisés, par groupes et avec un texte d'aide.

**Ce que vous avez appris :**

- Trouver un client et tout voir sur lui
- Bien utiliser les tags et les notes
- Entreprises, objets personnalisés et propriétés
- Tenir à jour la fiche du projet
- Surveillance des sites web, documents et artefacts Claude

En savoir plus : [Fonctions : contacts et projets](../README.md#features)

---

## Chapitre 5 : Marketing

Campagnes avec l'éditeur d'e-mails, Social Planner, workflows, attribution, affiliés, publicité, scoring des leads et rapports marketing. *(environ 30 minutes)*

1. **Qu'est-ce qui tourne en ce moment ?** – Lors d'une reprise, regardez d'abord ce qui se passe automatiquement : workflows actifs, campagnes programmées, publications programmées sur les réseaux sociaux. Comprenez avant de modifier.
2. **Campagnes** *(Campagnes)* – Newsletters par e-mail ou SMS. Les campagnes programmées partent toutes seules : vérifiez qu'elles sont toujours d'actualité.
3. **Modèles et éditeur** – La boîte de réception et chaque workflow utilisent les modèles. On les met en forme avec l'éditeur d'e-mails (qui a sa propre visite guidée).
4. **Automatisations** *(Automatisations)* – Les workflows tournent en arrière-plan : e-mails de bienvenue, rappels, « Appel manqué → SMS », par exemple. Le statut « actif » veut dire qu'il tourne réellement.
5. **Vérifier la liste** – Ouvrez une fois chaque workflow actif : déclencheur, étapes, historique. Ce dont plus personne n'a besoin, mettez-le en pause plutôt que de le supprimer.
6. **Social Planner** *(Social Planner)* – Les publications programmées pour Instagram, Facebook, LinkedIn et autres dans un calendrier mensuel.
7. **D'où viennent les clients ?** *(Attribution → Rapport)* – L'attribution montre les leads, les opportunités et le chiffre d'affaires par source, campagne ou funnel, sans aucun suivi tiers.
8. **Publicité** – Si Meta Ads ou Google Ads sont connectés : coût par lead et chiffre d'affaires par euro de publicité, pour chaque campagne. Vous voyez ainsi quelle annonce est rentable.
9. **Affiliés** *(Affiliés)* – Les partenaires qui vous recommandent touchent une commission. Une fois par mois : validez et versez les commissions.
10. **Scoring des leads** *(Scoring des leads)* – Des points attribués aux bonnes caractéristiques et à l'activité montrent qui est prêt à acheter. À partir d'un seuil comme MQL ou SQL, un workflow peut prévenir l'équipe commerciale : vérifiez que les règles et les seuils sont toujours valables.
11. **Tableau de bord marketing** *(Rapports → Modèles)* – Le modèle « Marketing » montre les nouveaux leads, le passage lead → opportunité, les leads par source et les performances des campagnes, en un clic sous forme de tableau de bord personnel.
12. **Aller plus loin** – Chaque domaine a sa visite de module avec des exercices : Campagnes, Éditeur d'e-mails, Workflows, « Webhook reçu », Social Planner, Attribution, Affiliés, Scoring des leads et Rapports.

**Ce que vous avez appris :**

- Ce qui tourne en ce moment en campagnes et en workflows
- Où l'on conçoit les newsletters et les modèles
- Programmer des publications sur les réseaux sociaux
- D'où viennent les clients et ce que coûte la publicité
- Quels leads sont prêts à acheter (scoring des leads)

En savoir plus : [Attribution, affiliés et publicité](growth.md)

---

## Chapitre 6 : Sites web et funnels

Éditeur de pages, blog, tests A/B, formulaires, réservation par agenda et domaines personnalisés. *(environ 30 minutes)*

1. **Toutes les pages** *(Funnels et sites web)* – Des funnels (des enchaînements comme inscription → remerciement) et des sites web complets. Chaque carte indique les vues et le domaine.
2. **La liste** – Ouvrez chaque site web une fois et cliquez sur « En ligne ↗ » : tout s'affiche-t-il correctement, les mentions légales et la politique de confidentialité sont-elles justes ?
3. **Modifier** – Les pages sont faites de blocs (Hero, texte, image, formulaire, agenda, FAQ, tarifs, etc.) avec un aperçu en direct. La visite guidée « Funnels et sites web » le montre pas à pas.
4. **Blog** – Chaque site web a un blog (onglet « Blog » dans l'éditeur). Les articles peuvent être programmés ; Claude peut rédiger des brouillons.
5. **Tests A/B** – Pour chaque page, vous pouvez tester deux versions l'une contre l'autre (onglet « Test A/B ») et mettre la gagnante en ligne en un clic.
6. **Formulaires** *(Formulaires et sondages)* – Les formulaires et les sondages créent des contacts et démarrent des workflows. Sous « Réponses », vous voyez tout ce qui est arrivé.
7. **Liste des formulaires** – Surveillez les réponses : si plus rien n'arrive, un formulaire est peut-être cassé ou a disparu du site web.
8. **Réservation en ligne** *(Agenda)* – Les agendas ont une page de réservation publique. – *Comment faire :* Cliquez sur **Agenda**.
9. **Lien de réservation** – Ce lien figure sur des sites web, dans des e-mails et chez l'agent téléphonique IA. Ne le modifiez pas à la légère.
10. **Domaines** *(Agence → Domaines)* – Domaines personnalisés : un enregistrement A chez le registraire, pointant vers le serveur ; le HTTPS se met en place tout seul. Important : renouvelez les domaines à temps !

**Ce que vous avez appris :**

- Quels sites web et funnels existent et comment les modifier
- Où se trouvent le blog et les tests A/B
- Formulaires et pages de réservation
- Comment fonctionnent les domaines

En savoir plus : [Blog et formations](courses.md)

---

## Chapitre 7 : Formations et communauté

Formations en ligne, espace membres et groupes de communauté : accès, modération, membres. *(environ 15 minutes)*

1. **Formations** *(Formations)* – Des formations avec des modules et des leçons. Les membres apprennent dans l'espace membres, sans mot de passe : ils reçoivent un lien de connexion par e-mail.
2. **Liste des formations** – Statut, leçons, participants. Ouvrez une formation pour voir son contenu, ses participants et son accès.
3. **Espace membres** – Adresse et apparence de l'espace membres. Sans un envoi d'e-mails qui fonctionne, aucun lien de connexion n'arrive !
4. **Comment on obtient l'accès** – Par tag (par ex. kauf:kurs), à l'achat d'un produit, par workflow ou à la main. Si le tag est retiré, l'accès disparaît.
5. **Communauté** *(Communauté)* – Des groupes avec des canaux, des publications, des événements et un classement dans l'espace membres.
6. **Modération** – Consultez régulièrement les signalements : masquez ou supprimez des publications, ou bloquez des membres. Vous publiez au nom de l'équipe depuis le groupe.

**Ce que vous avez appris :**

- Comment les formations sont construites et comment les membres obtiennent l'accès
- L'espace membres (connexion par lien envoyé par e-mail)
- Groupes de communauté et modération

En savoir plus : [Communauté](community.md)

---

## Chapitre 8 : Chiffre d'affaires

Factures et devis, Stripe, produits et liens d'achat, comptabilité avec Norman, contrats. *(environ 30 minutes)*

1. **Factures** *(Factures et devis)* – En haut : le montant impayé et le montant réglé. Une fois par semaine : relancez ce qui est en retard.
2. **La liste** – Un statut par facture. Un badge bleu **Norman** veut dire que la facture est déjà dans la comptabilité.
3. **Devis et abonnements** – Le client peut accepter un devis en ligne. Les abonnements sont des factures qui se répètent automatiquement : vérifiez qu'ils doivent tous continuer.
4. **Données de facturation** *(Paramètres → Factures)* – Numérotation, TVA, délai de paiement et, surtout, coordonnées bancaires et numéro fiscal. Si le compte bancaire change, mettez-le à jour ici.
5. **Stripe** *(Paramètres → Stripe)* – Avec Stripe, les clients paient par carte, SEPA ou Apple/Google Pay. « Live » veut dire de l'argent réel, pas le « Mode test ».
6. **Vérifier le webhook** – S'il est indiqué « manquant » ici, les paiements ne sont pas enregistrés automatiquement. La marche à suivre se trouve juste en dessous.
7. **Produits et liens d'achat** *(Produits)* – Des prestations avec leurs prix. Avec Stripe, chaque produit a un lien d'achat (/buy/…), avec en option un order bump, un upsell et des codes promo.
8. **La comptabilité avec Norman** – Claude transfère les factures payées dans Norman (comptabilité) au moyen des outils MCP, justificatif compris. C'est le rôle de la session Claude ou de votre expert-comptable ; vérifiez chaque mois que toutes les factures ont le badge Norman.
9. **Contrats** *(Contrats)* – Des contrats à partir de modèles, signés en ligne, avec une somme de contrôle et un journal. Vous pouvez imprimer à tout moment les contrats signés en PDF.

**Ce que vous avez appris :**

- Garder un œil sur les factures impayées et payées
- Vérifier les données de facturation et Stripe
- Produits, liens d'achat et abonnements
- Comment les factures arrivent dans la comptabilité (Norman)
- Faire signer des contrats en ligne

En savoir plus : [Stripe et paiements](stripe.md)

---

## Chapitre 9 : Réputation

Recueillir des avis, connecter le profil d'entreprise Google, répondre aux avis. *(environ 10 minutes)*

1. **Avis** *(Avis)* – Moyenne et répartition. L'objectif : de nouveaux avis régulièrement, c'est votre meilleur argument de vente.
2. **Requêtes** – Envoyez une demande après chaque mission terminée, idéalement automatiquement par workflow après le rendez-vous.
3. **Google** – Les nouveaux avis Google apparaissent ici. Répondez à chacun, y compris aux mauvais, avec courtoisie et en restant factuel.
4. **Widget** – Le widget d'avis affiche les bons avis sur le site web. Est-il installé ? Sinon, copiez le code et collez-le dans le site web.
5. **Connecter le profil d'entreprise Google** *(Paramètres → Avis)* – Avec le profil d'entreprise connecté, vous répondez directement depuis HyperLevel et publiez sur Google.

**Ce que vous avez appris :**

- Envoyer des demandes d'avis
- Lire les avis Google et y répondre
- Le widget d'avis

En savoir plus : [Avis Google](self-hosting.md#google-reviews)

---

## Chapitre 10 : Service et support

Tickets et SLA, attribution, boîte mail du support, base de connaissances, satisfaction (CSAT/NPS) et clients à risque dans le score de santé. *(environ 20 minutes)*

1. **Le service en un coup d'œil** – Si l'entreprise fait du service client, il passe par des tickets : chaque demande a un numéro, un responsable et une échéance. Lors d'une reprise, clarifiez d'abord : qui traite les tickets, et quels délais ont été promis aux clients ?
2. **Tickets ouverts** *(Tickets)* – Filtrez sur « Sans responsable » et « SLA : Dépassé ». Ce qui s'y trouve est le chantier le plus urgent : répartissez-le d'abord.
3. **La liste** – Un clic ouvre le ticket avec son historique, les réponses, les notes internes, le SLA et la satisfaction. La visite guidée « Tickets » montre tout pas à pas.
4. **Vue d'ensemble** *(Tickets → Vue d'ensemble)* – Taux de SLA, délais de réponse et de résolution, CSAT et NPS des dernières semaines : vous voyez comment va le service en ce moment.
5. **Charge** *(Tickets → Charge)* – Qui a combien de tickets ouverts, urgents et en retard ? Si quelqu'un est débordé ou s'en va, vous les répartissez autrement ici.
6. **SLA et attribution** *(Paramètres → Support)* – Quels délais s'appliquent selon la priorité, et seules les heures d'ouverture comptent-elles ? « Équipes et attribution » indique qui reçoit les nouveaux tickets : vérifiez si d'anciens membres sont encore dans des équipes.
7. **Boîte mail du support** – « E-mail → ticket » indique quels e-mails deviennent des tickets. La redirection chez le fournisseur de messagerie (par ex. support@…) a aussi sa place sur la liste des comptes.
8. **Base de connaissances** *(Base de connaissances)* – Des articles d'aide pour le centre d'aide public : ils servent aussi pour répondre et à l'assistant IA. Retravaillez d'abord les articles dépassés (prix, procédures).
9. **Satisfaction** *(Sondages → Satisfaction (CSAT))* – Après chaque ticket résolu, le client le note avec 1 à 5 smileys. Lisez les mauvaises notes des dernières semaines, et rappelez si nécessaire.
10. **Clients à risque** *(Contacts)* – Le score de santé résume tickets, avis, activité, factures impayées et opportunités en un feu tricolore. Filtrez sur « critique » : ce sont les clients à appeler en premier après la reprise.

**Ce que vous avez appris :**

- Où arrivent les demandes des clients et qui les traite
- Vérifier les délais de SLA, les équipes et l'attribution
- Tenir à jour la base de connaissances et le centre d'aide
- Mesurer la satisfaction et repérer les clients à risque

En savoir plus : [Service : tickets, SLA et plus](helpdesk.md)

---

## Chapitre 11 : IA

Assistant IA dans la boîte de réception et le chat, agent téléphonique IA et les outils Claude (MCP). *(environ 20 minutes)*

1. **Assistant IA** *(Paramètres → Assistant IA)* – Dans la boîte de réception, Claude propose des réponses, résume et peut répondre dans le chat du site web. En haut : activé ou non, modèle, consommation.
2. **Clé et coûts** – La clé Anthropic passe par un compte Anthropic de l'entreprise : vérifiez à qui il appartient et où part la facture.
3. **Entretenir les connaissances** – Si les prix, les prestations ou les horaires d'ouverture changent, répercutez-le ici, sinon l'assistant raconte des choses dépassées.
4. **Dans la boîte de réception** *(Conversations)* – Les suggestions apparaissent à côté de l'historique. Rien n'est jamais envoyé automatiquement.
5. **Agent téléphonique IA** *(Paramètres → Téléphonie)* – Il prend les appels, réserve des rendez-vous et prend des messages. Après chaque appel, un résumé apparaît sur le contact.
6. **Outils Claude (MCP)** *(Agence → API et MCP)* – Via MCP, Claude travaille directement avec HyperLevel : contacts, opportunités, boîte de réception, brouillons de blog, rapports, comptabilité. Chaque modification figure dans le journal.
7. **Sessions Claude** – Le développement et les tâches plus importantes se font dans des sessions Claude par projet (Projet → sessions Claude). On y voit aussi la dernière tâche traitée.

**Ce que vous avez appris :**

- Ce que l'assistant IA a le droit de faire ou non
- Entretenir les connaissances et la limite
- Comment travaille l'agent téléphonique IA
- Comment Claude travaille avec l'entreprise via MCP

En savoir plus : [Assistant IA](ai-assistant.md)

---

## Chapitre 12 : Paramètres et intégrations

Canaux, téléphonie, Stripe, catalogue des intégrations, Zapier/Make/n8n, import HubSpot, OAuth, Todoist, Supabase, application Android, SaaS, marque blanche, domaines, snapshots. *(environ 45 minutes, réservé à l'agence)*

1. **Un mot sur les secrets** – Dans tous les paramètres, la règle est la même : les mots de passe, jetons et clés enregistrés ne sont jamais réaffichés. Pour en changer un, saisissez simplement le nouveau ; l'ancien ne vous sert à rien.
2. **Informations de l'entreprise** *(Paramètres → Entreprise)* – Nom, adresse, téléphone, e-mail pour les notifications à l'équipe : lors d'une reprise, c'est généralement la première chose qui change.
3. **Envoi d'e-mails** *(Paramètres → E-mail et SMS)* – « Enregistrer seulement » veut dire qu'aucun e-mail ne part. Vérifiez que le SMTP est configuré et envoyez-vous un message de test.
4. **Canaux** *(Paramètres → Canaux)* – WhatsApp, Messenger et Instagram via l'application Meta. Les jetons appartiennent à un utilisateur système du Meta Business Manager de l'entreprise.
5. **Téléphonie** *(Paramètres → Téléphonie)* – Accès et numéro Twilio, renvoi d'appel, messagerie vocale, téléphone du navigateur et agent téléphonique IA.
6. **Stripe** *(Paramètres → Stripe)* – Le compte Stripe du sous-compte. L'accès au tableau de bord Stripe a sa place dans le gestionnaire de mots de passe.
7. **Catalogue des intégrations** *(Applications)* – Pour chaque sous-compte, le catalogue montre quelles intégrations sont configurées, incomplètes ou à faire, avec un accès direct au réglage. Idéal comme liste de contrôle lors d'une reprise.
8. **Zapier, Make et n8n** *(Paramètres → API et webhooks)* – Quels outils d'automatisation sont branchés sur le système ? Chaque abonnement indique sa source et sa dernière réponse. Mettez en pause ce qui vous est inconnu, et tirez au clair à qui appartient le compte Zapier, Make ou n8n.
9. **Migration depuis HubSpot** *(Paramètres → Import)* – L'entreprise vient de HubSpot (ou de GoHighLevel) ? C'est ici que vous rapatriez les données, avec un essai à blanc, et l'opération peut être relancée. Ensuite, déconnectez le jeton HubSpot.
10. **Google et Microsoft** *(Agence → Intégrations)* – Les applications OAuth de l'agence pour la synchronisation d'agenda et le profil d'entreprise Google. Elles dépendent d'un compte Google Cloud ou Microsoft de l'entreprise.
11. **Boîtes mail** – Synchronisation IMAP des boîtes mail, avec des règles qui disent quel e-mail va dans quel projet.
12. **Todoist** – Synchronisation des tâches avec Todoist : elle passe par le compte Todoist dont le jeton est enregistré ici. En cas de changement : saisissez le nouveau jeton.
13. **Miroir Supabase** – Copie les données dans une base Supabase pour d'autres projets. Inutilisé ? Laissez simplement désactivé.
14. **Application pour votre téléphone** *(Paramètres → Mon compte)* – L'application Android met la boîte de réception, les tâches, les chiffres et des widgets sur votre téléphone (code QR sous « Obtenir l'application », téléphones associés sous « Appareils (application) » : déconnectez les inconnus). Sur iPhone et iPad, HyperLevel fonctionne comme application web depuis l'écran d'accueil, avec des notifications et une pastille sur l'icône.
15. **Mode SaaS** *(Agence → SaaS)* – Vend HyperLevel par abonnement à des clients, avec le Stripe de l'agence. Vérifiez les abonnements clients en cours.
16. **Marque blanche** *(Agence → Marque blanche)* – Nom, logo, couleur, textes de connexion et **E-mail d'assistance** : lors d'une reprise, remplacez ce dernier par le vôtre.
17. **Domaines** *(Agence → Domaines)* – Tous les domaines avec leur statut. Les domaines eux-mêmes sont chez le registraire : notez les dates d'expiration dans l'agenda !
18. **Snapshots** *(Agence → Snapshots)* – Des packs de démarrage pour les nouveaux clients. Exportez une fois vos principaux snapshots en fichier : cela sauvegarde en même temps vos modèles.

**Ce que vous avez appris :**

- Quelles intégrations existent et où on les règle
- Les secrets ne sont jamais réaffichés, seulement remplacés
- Vérifier les outils d'automatisation, les imports et les téléphones associés
- Paramètres communs à toute l'agence : marque blanche, domaines, SaaS, snapshots

En savoir plus : [Exploitation et intégrations](self-hosting.md)

---

## Chapitre 13 : Exploitation

Sauvegardes, journal, la routine hebdomadaire sur les ressources du serveur et que faire quand un site web est en panne. *(environ 20 minutes, réservé à l'agence)*

1. **Sauvegardes** *(Paramètres → Sous-comptes)* – Automatique chaque jour, les 14 dernières restent sur le serveur. Téléchargez-en une maintenant et rangez-la dans un second endroit ; à refaire chaque mois. – *Comment faire :* Cliquez sur **Télécharger maintenant**.
2. **Ce que contient la sauvegarde** – La base de données complète (tous les sous-comptes, contacts, factures, etc.). Les images et les fichiers envoyés se trouvent en plus dans le dossier de données du serveur : l'hébergeur les sauvegarde aussi.
3. **Le journal** *(Agence → Journal)* – Chaque modification avec l'heure, la personne et la voie (interface, API, MCP). Si quelque chose a changé « tout seul », la cause se trouve ici.
4. **Routine hebdomadaire du serveur** – Une fois par semaine (10 minutes) : 1) La dernière sauvegarde date-t-elle d'aujourd'hui ? 2) Tous les sites web sont-ils au vert ? 3) Dans le panneau du serveur (par ex. Hostinger → VPS), regardez le processeur, la mémoire vive et l'espace disque ; au-delà de 80 % d'espace occupé : nettoyez les anciennes sauvegardes et les journaux ou prenez une offre plus grande. 4) Y a-t-il des alertes chez le registraire ou l'hébergeur ?
5. **Site web en panne : étape 1** *(Agence → Projets)* – Un point rouge veut dire que le site web ne répond pas. Ouvrez-le vous-même dans le navigateur (aussi sur votre téléphone sans Wi-Fi) : la coupure a peut-être été brève.
6. **Site web en panne : étape 2** – Si cela dure : vérifiez chez le registraire que le domaine est payé et que l'enregistrement A pointe vers le serveur. Vérifiez ensuite dans le panneau du serveur qu'il tourne, et redémarrez-le au besoin.
7. **Site web en panne : étape 3** – Si cela ne suffit pas : ouvrez la session Claude du projet (Ctrl+K → « Claude: … ») et décrivez ce que vous voyez. Prévenez brièvement les clients, avec franchise et en donnant un délai.
8. **Alertes sur votre téléphone** *(Paramètres → Mon compte)* – Avec les notifications push, vous savez tout de suite quand un site web tombe, et quand il fonctionne de nouveau.
9. **Mises à jour** – Les nouvelles versions de HyperLevel sont installées par un développeur ou par Claude (voir la session Claude). Faites toujours une sauvegarde avant ; les modifications de la base de données s'exécutent automatiquement au démarrage.

**Ce que vous avez appris :**

- Télécharger les sauvegardes et les ranger en lieu sûr
- Retrouver dans le journal qui a modifié quoi
- La routine hebdomadaire du serveur
- Le plan d'urgence quand un site web est en panne

En savoir plus : [Sauvegarde](backups.md)

---

## Chapitre 14 : Liste de contrôle finale

Cochez tout : accès, envoi, paiements, sauvegardes, sites web, automatisations. L'entreprise est alors reprise. *(environ 15 minutes, réservé à l'agence)*

1. **L'état de la passation** *(Académie)* – Passez les points ouverts en revue de haut en bas. Chaque point a un lien vers l'endroit où le régler.
2. **☐ Accès** – Tous les mots de passe dans le gestionnaire, 2FA chez tous les admins, anciens accès, clés et téléphones inconnus (appareils de l'application) retirés, comptes chez les fournisseurs de domaines, de serveur, de paiement et d'IA passés à votre nom.
3. **☐ Envoi** – Envoi des e-mails configuré et vérifié avec un message de test ; SMS et WhatsApp aussi, s'ils servent.
4. **☐ Argent** – Coordonnées bancaires et numéro fiscal justes sur les factures, webhook Stripe configuré, abonnements vérifiés, comptabilité (Norman) à jour.
5. **☐ Sécurité de l'exploitation** – Une sauvegarde est conservée hors site, tous les sites web sont au vert, les domaines sont renouvelés, la routine hebdomadaire du serveur est à l'agenda.
6. **☐ Automatismes** – Vous connaissez tous les workflows actifs, les campagnes et publications programmées, les rapports par e-mail et les abonnements Zapier, Make ou n8n. Ce qui ne doit plus tourner est en pause.
7. **☐ Service** – Les tickets ouverts sont répartis, les objectifs de SLA et les équipes sont justes, la boîte mail du support redirige vers HyperLevel et les articles d'aide sont à jour.
8. **☐ Clients et équipe** – E-mail du support et expéditeur passés à votre nom, équipe informée, principaux clients contactés personnellement.
9. **Le manuel** *(Académie → Manuel)* – Imprimez le manuel ou enregistrez-le en PDF, pour le classeur au bureau.
10. **Terminé !** *(Académie)* – Vous avez repris l'entreprise. 🎉 Les visites de modules restent là pour référence, et le **?** en haut à droite vous aide sur chaque page.

**Ce que vous avez appris :**

- Tous les accès sont à vous et sont protégés
- L'envoi, les paiements et les sauvegardes fonctionnent
- Vous savez ce qui se passe automatiquement et où regarder
- Le manuel est imprimé et à portée de main

En savoir plus : [Manuel](handbook.md)

---

## Annexe : toutes les visites guidées par module

En plus du guide complet, chaque section a une courte visite guidée (5 à 15 étapes). Vous les trouverez dans l'Académie ou avec le **?** en haut à droite de chaque page.

### Premiers pas

- **S'y retrouver** (10 étapes, environ 5 min) – Menu, sélecteur de projet, recherche, Ctrl+K et le « ? » : l'interface en cinq minutes.
- **L'Académie et l'entreprise d'entraînement** (7 étapes, environ 4 min) – Guide complet, visites de modules, badges, état de la passation et manuel.
- **Annulation, historique et corbeille** (8 étapes, environ 3 min) – Chaque modification peut être annulée : avis après la modification, Ctrl+Z, historique et corbeille.
- **Bugs et suggestions** (15 étapes, environ 4 min) – Signaler un bug avec une capture d'écran, lire les réponses sous « Mes signalements » et voter pour de nouvelles fonctions.

### Formation : diriger votre entreprise

- **Mise en place de l'entreprise : identité visuelle, équipe, droits, données fiscales** (6 étapes, environ 15 min) – Coordonnées de l'entreprise, logo et couleurs, données fiscales et de facturation, l'équipe avec les bons droits : le socle de tout le reste.
- **Ventes : pipeline, scoring des leads, séquences, devis** (6 étapes, environ 15 min) – Du prospect au client : un pipeline adapté à votre processus de vente, le scoring des leads, des séquences personnelles et des devis avec signature.
- **Marketing : funnels, formulaires, e-mail, réseaux sociaux, attribution** (6 étapes, environ 15 min) – Landing page et liste d'attente, formulaires avec double opt-in, newsletter, Social Planner et la question de savoir quel canal amène vraiment des clients.
- **Service client : boîte de réception, helpdesk, SLA, base de connaissances** (6 étapes, environ 15 min) – Tous les canaux dans une seule boîte de réception, des tickets avec SLA, une base de connaissances qui répond aux questions avant qu'on les pose.
- **Finances : factures, SEPA, relances, DATEV, calcul de rentabilité** (6 étapes, environ 20 min) – Factures avec XRechnung/ZUGFeRD, prélèvement SEPA, relances automatiques, export DATEV, comptabilité allégée et calcul de rentabilité pour vos prix.
- **Projets et temps** (6 étapes, environ 10 min) – Tâches, projets, routines récurrentes et suivi du temps, pour que la feuille de route et votre semaine ne vivent pas dans votre tête.
- **Employés IA et automatisation** (6 étapes, environ 15 min) – Des workflows qui vous déchargent de la routine et des agents IA aux limites claires : brouillons, validations, journal. Rien ne part chez un client sans contrôle.
- **Indicateurs et routine hebdomadaire** (6 étapes, environ 15 min) – Le cockpit CEO avec MRR, ARR, périodes d'essai, conversion, résiliations, sources et SLA, et une revue hebdomadaire en 30 minutes.
- **Protection des données et conformité : RGPD, contrat de sous-traitance, conservation, GoBD** (6 étapes, environ 15 min) – Consentements avec preuve, sous-traitance des données, délais d'effacement et justificatifs inaltérables : ce que l'application prend en charge et ce que vous devez régler vous-même.
- **Changer d'échelle : équipe, rôles, snapshots, mode agence** (6 étapes, environ 15 min, agence) – Quand l'activité grandit : des rôles plutôt que des droits un par un, des modèles plutôt que du travail manuel, le mode agence pour les partenaires, et quand recruter plutôt qu'automatiser.

### Clients et activité courante

- **Lire le tableau de bord** (7 étapes, environ 3 min) – Indicateurs, nouveaux contacts, rendez-vous, pipeline et sources de leads en un coup d'œil.
- **Fiche du projet et surveillance des sites web** (11 étapes, environ 5 min) – Statut, vérification du site web toutes les 10 minutes, objectifs, documents, sessions Claude et notes sur le serveur pour chaque projet.
- **Boîte de réception : tous les messages au même endroit** (7 étapes, environ 5 min) – E-mail, SMS, chat, WhatsApp, Messenger, Instagram et appels : lire, filtrer, répondre.
- **Appels et téléphone du navigateur** (7 étapes, environ 4 min) – Liste des appels, appels manqués, messages vocaux, rappels et appels passés directement dans le navigateur.
- **Agendas et réservation en ligne** (9 étapes, environ 6 min) – Voir les rendez-vous, créer des agendas avec une page de réservation, régler les disponibilités et les rappels.
- **Synchronisation d'agenda avec Google et Outlook** (7 étapes, environ 4 min) – Connecter votre propre agenda Google ou Outlook pour éviter les doubles réservations.
- **Gérer les contacts** (13 étapes, environ 7 min) – Rechercher, filtrer, créer, ajouter des tags, lire l'historique, importer et exporter.
- **Pipeline et opportunités** (10 étapes, environ 5 min) – Faire glisser les opportunités, sous forme de cartes, d'une étape à l'autre, tenir les valeurs à jour, marquer gagnée ou perdue.
- **Tâches** (7 étapes, environ 3 min) – Créer des tâches, leur donner une échéance, les cocher, y compris depuis le contact.
- **Power dialer : traiter des listes d'appels** (7 étapes, environ 6 min) – Faire une liste d'appels à partir de listes intelligentes ou de tags, appeler contact après contact, noter le résultat, convenir de rappels, tout en respectant automatiquement le consentement, « Ne pas déranger » et les heures d'appel.
- **Boîte de réception d'équipe : attribuer, mettre en pause, annoter** (13 étapes, environ 7 min) – Qui fait quoi : vues, responsables, statut, mise en pause, notes internes, délais de réponse et règles pour les nouvelles conversations.
- **Agendas d'équipe : tour de rôle, questions, paiement, vidéo** (13 étapes, environ 8 min) – Répartir les réservations dans l'équipe, poser des questions, faire payer à la réservation, créer des liens vidéo et utiliser des formulaires d'aiguillage.
- **Planification de projet : projets, board et Gantt** (15 étapes, environ 8 min) – Planifier des projets avec tâches, sous-tâches et dépendances, en liste, en board, en agenda ou en diagramme de Gantt.
- **Suivi du temps : chronomètre, feuilles de temps, facturation** (14 étapes, environ 6 min) – Saisir le temps avec le chronomètre ou après coup, valider les semaines, analyser les rapports et en tirer des factures.
- **Rapports et tableaux de bord** (11 étapes, environ 7 min) – Tableau de bord à partir d'un modèle, période et filtres, partage, envoi par e-mail, et création de vos propres rapports.
- **Entreprises** (12 étapes, environ 6 min) – Liste des entreprises avec des vues, rattachement automatique par le domaine de l'e-mail, page de l'entreprise avec ses associations, et fusion des doublons.
- **Objets personnalisés et associations** (14 étapes, environ 7 min) – Vos propres types de fiches, comme des véhicules ou des contrats : créateur d'objets, fiches et associations avec libellés.
- **Propriétés et groupes** (12 étapes, environ 5 min) – Des champs personnalisés pour les contacts, entreprises, opportunités et objets personnalisés, par groupes, avec type et texte d'aide, ainsi que les libellés des associations.
- **Wiki : garder le savoir de l'équipe** (12 étapes, environ 7 min) – Des pages rangées en espaces et en niveaux, avec des cartes en direct du CRM, des listes à cocher, des commentaires, un historique et un lien de partage.
- **Chat d'équipe : se coordonner vite** (9 étapes, environ 6 min) – Canaux, messages directs et fils, avec des cartes du CRM, des commandes comme /aufgabe et l'agent IA.
- **Living Boards : votre espace de travail, comme vous le voulez** (12 étapes, environ 7 min) – Composez votre propre page d'accueil à partir de blocs, en les faisant glisser ou en disant au board ce que vous voulez voir, avec historique et annulation.
- **Séquences : aborder les nouveaux clients en plusieurs étapes** (11 étapes, environ 7 min) – Depuis votre propre boîte mail : e-mails, tâches et appels avec des délais d'attente, et tout s'arrête dès que quelqu'un répond.
- **Objectifs, doublons et accès** (10 étapes, environ 8 min) – Objectifs et classement pour l'équipe, fusion propre des contacts en double et définition de qui voit quelles fiches.

### Marketing

- **Campagnes et newsletters** (11 étapes, environ 7 min) – Newsletters par e-mail ou SMS à des tags ou des listes intelligentes, avec envoi de test et programmation.
- **E-mail marketing : segments, tests et délivrabilité** (13 étapes, environ 8 min) – Modèles prêts à l'emploi, audiences selon le comportement, tests A/B, envoi au meilleur moment et délivrabilité : plus d'ouvertures et moins de messages dans les spams.
- **Éditeur d'e-mails** (10 étapes, environ 6 min) – De beaux e-mails par glisser-déposer : sections, blocs, aperçu sur téléphone, e-mail de test.
- **Automatisations (workflows)** (11 étapes, environ 8 min) – Déclencheur → actions : envoyer des e-mails automatiquement, poser des tags, créer des tâches, attendre, créer des embranchements.
- **Social Planner** (5 étapes, environ 4 min) – Programmer des publications pour Instagram, Facebook, LinkedIn et autres, dans un calendrier mensuel.
- **Studio vidéo** (8 étapes, environ 5 min) – À partir de longues vidéos, des shorts sous-titrés choisis par l'IA : vérifiez, ajustez et programmez-les dans le Social Planner.
- **Attribution et publicité** (9 étapes, environ 6 min) – D'où viennent les leads et le chiffre d'affaires (UTM, campagnes, funnels), plus le coût par lead et le ROAS issus de Meta Ads et Google Ads.
- **Affiliés (programme partenaires)** (8 étapes, environ 5 min) – Des partenaires vous recommandent avec leur propre lien : validez et versez les commissions.
- **Workflows : trouver et régler les étapes** (12 étapes, environ 6 min) – Plus de 130 actions et de 140 déclencheurs : sélection avec recherche et aide, un formulaire par étape, déclencheurs classés par thème et filtres pour chacun.
- **Workflows : tests, versions et échanges** (9 étapes, environ 5 min) – Tester avec des données d'exemple, lire le journal étape par étape, publier les brouillons, restaurer des versions et échanger des workflows en JSON.
- **Scoring des leads : MQL et SQL** (12 étapes, environ 7 min) – Des points pour les bonnes caractéristiques et l'activité, des seuils comme MQL et SQL, une érosion dans le temps, et le score affiché sur le contact et dans la liste des contacts.
- **Canvas : dessiner, planifier, concevoir** (15 étapes, environ 8 min) – Des boards sans limites avec formes, flèches, notes et maquettes, des cartes en direct du CRM, le dessin par IA et le travail à plusieurs.
- **Publicités : Meta et Google** (15 étapes, environ 8 min) – Créer, vérifier et piloter des campagnes sur Facebook, Instagram et Google directement dans HyperLevel : tout démarre en pause, et aucun argent n'est dépensé avant votre confirmation.
- **Webinaires : inscrire et vendre automatiquement** (15 étapes, environ 8 min) – Diffuser une vidéo à l'heure prévue, recueillir les inscriptions, envoyer des rappels, afficher des questions et une offre, et voir qui est resté combien de temps.
- **Commentaire vers DM sur Instagram et Facebook** (9 étapes, environ 6 min) – Répondre publiquement à un mot-clé dans un commentaire, envoyer le lien en privé et créer le contact.
- **« Webhook reçu » dans les workflows** (10 étapes, environ 6 min) – Recevoir par webhook des données de boutiques, de Typeform et autres : URL secrète, données de test, correspondance des champs et signature.

### Sites web, formations et communauté

- **Créer des funnels et des sites web** (13 étapes, environ 8 min) – Landing pages et sites web complets à partir de blocs, avec aperçu en direct, SEO et votre propre domaine.
- **Créateur de sites web : modèles, sections et design** (9 étapes, environ 9 min) – Partir de l'un des 23 modèles, glisser des sections à colonnes, peaufiner pour téléphone et tablette, définir une seule fois les couleurs et l'en-tête de tout le site.
- **Collections, redirections, accessibilité et statistiques** (9 étapes, environ 8 min) – Gérer équipe, projets ou produits en collection, rediriger les anciennes adresses, contrôler l'accessibilité de la page et voir à chaque étape où les visiteurs décrochent.
- **Écrire le blog** (6 étapes, environ 5 min) – Des articles en Markdown avec image de couverture, en brouillon, programmés ou publiés, avec RSS et sitemap.
- **Tests A/B** (5 étapes, environ 5 min) – Tester deux versions d'une page l'une contre l'autre, avec un objectif, une répartition et le choix de la gagnante en un clic.
- **Formulaires et sondages** (14 étapes, environ 8 min) – Construire des champs, envoyer les leads dans le CRM, démarrer des workflows, intégrer, y compris question par question, avec des points et des modèles prêts à l'emploi.
- **Formations et espace membres** (14 étapes, environ 9 min) – Formations en ligne avec votre propre vidéo, des modules et des leçons : accès par tag, achat, workflow ou à la main ; parcours, cohortes, discussion et analyse.
- **Communauté** (15 étapes, environ 10 min) – Des groupes avec canaux, publications, événements, points et classement, avec page d'adhésion publique, paliers payants, chiffres, challenges, appels en direct et messages.
- **Quiz, devoirs et certificats** (10 étapes, environ 8 min) – Vérifier les acquis, évaluer les devoirs et délivrer des certificats en PDF avec une page de vérification.

### Chiffre d'affaires

- **Factures et devis** (15 étapes, environ 7 min) – Rédiger une facture, la finaliser, l'envoyer en PDF/XRechnung, saisir les paiements, annuler : conforme GoBD, avec devis et abonnements.
- **Produits et liens d'achat** (7 étapes, environ 5 min) – Créer des prestations avec leurs prix et les vendre avec Stripe sur une page d'achat /buy/…, order bump et upsell compris.
- **Connecter Stripe et les order bumps** (5 étapes, environ 5 min) – Paiement en ligne par carte, SEPA, Apple/Google Pay : clés, webhook, mode test, order bump et upsell.
- **Signer des contrats en ligne** (5 étapes, environ 4 min) – Modèles avec variables, lien de signature, somme de contrôle et journal.
- **Comptabilité allégée : justificatifs, écritures, DATEV** (14 étapes, environ 8 min) – Rassembler les justificatifs, préparer les écritures, rapprocher la banque et tout transmettre à l'expert-comptable, sans remplacer un logiciel certifié.
- **Stock et achats** (11 étapes, environ 6 min) – Articles, stocks et emplacements, stock minimum avec alerte, commandes aux fournisseurs, inventaire et valorisation du stock.
- **Calcul de rentabilité : que reste-t-il ?** (15 étapes, environ 8 min) – Saisissez prix, nombre de clients, coûts et impôts, et voyez tout de suite ce qui reste après tout : tableau, seuil de rentabilité, prévision et scénarios.
- **Paiement en plusieurs fois : les clients paient par échéances** (8 étapes, environ 5 min) – Attacher un échéancier à un produit, le proposer sur la page d'achat et voir où en est le paiement de chacun.
- **Relances : paiements échoués et factures en retard** (14 étapes, environ 8 min) – Rattraper les paiements d'abonnement échoués, relancer les factures en retard et laisser les clients gérer eux-mêmes leur abonnement.
- **SEPA : prélèvement sans prestataire de paiement** (12 étapes, environ 7 min) – Recueillir des mandats, encaisser les factures impayées par prélèvement, saisir les rejets et générer des fichiers de virement pour les fournisseurs.
- **Devis : de l'opportunité à la signature** (11 étapes, environ 8 min) – Des lignes sur l'opportunité, un devis avec options et acompte, signature en ligne et facture.
- **Comptabilité : Lexware Office et sevDesk** (6 étapes, environ 4 min) – Les factures finalisées partent toutes seules vers Lexware Office ou sevDesk, les encaissements reviennent, et les opportunités gagnées vont vers Google Ads si vous le souhaitez.

### Réputation

- **Recueillir des avis** (7 étapes, environ 4 min) – Envoyer des demandes d'avis : les notes de 4 et 5★ vont vers Google, les critiques restent en interne, avec un widget pour le site web.
- **Fiche d'établissement Google** (5 étapes, environ 4 min) – Connecter la fiche : tous les avis, réponse directe, publication sur Google.

### Service et support

- **Tickets : traiter les demandes des clients** (14 étapes, environ 8 min) – Filtres, vues, création d'un ticket, réponse ou note, SLA en vue, et vue d'ensemble et charge de l'équipe.
- **Base de connaissances et centre d'aide** (11 étapes, environ 6 min) – Rédiger des articles d'aide classés par catégories, les publier et les afficher dans le centre d'aide public, et les proposer au moment de répondre.
- **Sondages (CSAT et NPS) et score de santé** (9 étapes, environ 6 min) – La satisfaction après les tickets résolus, la recommandation via un sondage NPS et le feu tricolore client issu de tous les signaux.
- **Mettre en place le service : SLA, équipes et attribution** (12 étapes, environ 10 min) – Objectifs de SLA et heures d'ouverture, pipelines de tickets, équipes et règles d'attribution, e-mail → ticket, réponses, CSAT, portail et score de santé.

### IA

- **Analyser les conversations : résumé, tâches, scorecards** (9 étapes, environ 6 min) – Transcrire et analyser les appels enregistrés et les enregistrements de réunions : résumé, tâches, sentiment, temps de parole, mots de remplissage, et notation avec des scorecards.
- **Configurer l'assistant IA** (10 étapes, environ 6 min) – Claude propose des réponses, résume et s'occupe du chat du site web, avec sa propre clé et une limite mensuelle.
- **Agent téléphonique IA** (6 étapes, environ 5 min) – Claude prend les appels, réserve des rendez-vous, prend des messages et transfère les appels.
- **Connecter des outils IA (Codex, ChatGPT, Claude)** (10 étapes, environ 5 min) – Codex, Claude Code, Cursor, ChatGPT et Claude.ai travaillent directement avec HyperLevel, avec leur propre clé ou par connexion (OAuth).
- **Outils Claude (MCP)** (5 étapes, environ 4 min, agence) – Claude et les autres travaillent directement avec HyperLevel : contacts, opportunités, boîte de réception, brouillons de blog, rapports.
- **L'agent IA** (10 étapes, environ 5 min) – Un employé IA sur chaque page : il cherche, résume, crée et accomplit des tâches, avec confirmation avant toute modification.
- **Fournisseurs IA (BYOK)** (8 étapes, environ 4 min) – N'importe quel modèle avec votre propre clé : OpenAI, Anthropic, Gemini, OpenRouter, Groq, modèles locaux, fal.ai, kie.ai et d'autres.
- **AI Studio : créer des applications dans le chat (bêta)** (5 étapes, environ 3 min) – Avec votre propre clé Claude, OpenAI ou OpenRouter, créez de petites applications et des sites web dans le chat, vérifiez-les dans l'aperçu et publiez-les à leur propre adresse.
- **Studio IA : images, vidéos et voix** (12 étapes, environ 5 min) – Avec votre propre fournisseur IA (fal.ai, kie.ai, Replicate, OpenAI, Gemini, ElevenLabs…), générez images, vidéos, musique et voix, avec n'importe quel modèle.
- **Atelier : faire construire ses suggestions** (15 étapes, environ 6 min) – Une suggestion devient un plan puis, après votre confirmation, une configuration ou un plugin à vous, d'abord pour vous seul.
- **Marketplace : découvrir et installer des plugins** (8 étapes, environ 4 min) – Des plugins avec catégories, recherche, aperçu en direct et notes, installés avec une liste claire des autorisations.
- **Voix et reconnaissance vocale** (10 étapes, environ 6 min) – Votre propre voix pour l'agent téléphonique et l'agent IA, bouton micro, message vocal en texte, avec votre fournisseur (ElevenLabs, OpenAI, Deepgram, local…).
- **Créer des workflows avec l'IA** (8 étapes, environ 5 min) – Décrire un processus en langage courant, vérifier la proposition et l'enregistrer comme brouillon.

### Paramètres et canaux

- **Menu téléphonique, planifications et files d'attente** (9 étapes, environ 7 min) – Accueillir les appelants par une annonce, les aiguiller par les touches, tenir compte des horaires d'ouverture et des jours fériés, faire sonner des groupes et des files d'attente, et tester le parcours à l'avance.
- **Acheter et attribuer des numéros, et les appels par source** (5 étapes, environ 6 min) – Acheter et libérer des numéros chez Twilio, donner une destination à chacun, des numéros de suivi par campagne et des numéros en pool pour le site web, avec l'analyse des appels par source.
- **Connecter une boîte mail : Gmail et Outlook** (12 étapes, environ 5 min) – Connecter Gmail ou Outlook directement : e-mails dans la boîte de réception, réponse depuis HyperLevel dans le même fil, archivage, libellés, brouillons et envoi programmé.
- **Mode spatial et XR : travailler avec le regard, le pincement et un casque** (9 étapes, environ 5 min) – De grandes cibles pour Vision Pro, Quest et Android XR, quatre pages côte à côte sur l'écran géant du casque, et des boards en panneaux flottants dans la pièce.
- **Protéger votre compte** (6 étapes, environ 4 min) – Mot de passe, connexion à deux facteurs, appareils connectés et mode clair ou sombre.
- **Personnaliser l'apparence** (11 étapes, environ 5 min) – Thème, couleur d'accent, couleurs des sections, barre latérale étroite, pack d'icônes et sections affichées dans le menu.
- **Application et notifications push** (5 étapes, environ 3 min) – Installer HyperLevel comme application et recevoir des notifications push pour les messages, les pannes de site web, les tâches et les paiements.
- **Paramètres : les bases** (11 étapes, environ 7 min) – Coordonnées de l'entreprise, envoi d'e-mails et de SMS, données de facturation, champs personnalisés et tags, API.
- **Consentement et mentions légales** (11 étapes, environ 8 min) – Recueillir des consentements prouvables, bannière de cookies, textes juridiques et page de commande selon le droit allemand : un projet de texte, pas un conseil juridique.
- **Canaux : WhatsApp, Messenger, Instagram** (5 étapes, environ 5 min) – Connecter l'application Meta pour que les messages WhatsApp, Messenger et Instagram arrivent dans la boîte de réception.
- **Autres canaux : Telegram, Discord, Slack, push** (7 étapes, environ 6 min) – Connecter un bot Telegram, une communauté Discord, Slack pour l'équipe et le push navigateur vers les contacts.
- **Téléphonie et téléphone du navigateur** (5 étapes, environ 6 min) – Connecter Twilio, renvoi d'appel, heures d'ouverture, messagerie vocale, et appels depuis le navigateur.
- **Chat du site** (5 étapes, environ 3 min) – Une bulle de chat pour n'importe quel site web : les messages arrivent dans la boîte de réception, et l'assistant IA peut répondre si vous le souhaitez.
- **Équipe et accès** (6 étapes, environ 4 min, agence) – Créer les accès des membres et des clients, attribuer des droits par section, réinitialiser la 2FA.
- **Votre compte cloud** (11 étapes, environ 5 min) – Comptes hébergés uniquement : offre et factures, équipe, consommation, export des données et suppression du compte.
- **Migration : de votre ancien outil vers ici** (14 étapes, environ 7 min) – Reprendre contacts, opportunités, tickets, projets, pages de wiki, tableaux, formulaires, rendez-vous et plus depuis 24 outils, de Mailchimp à sevDesk, avec aperçu, essai à blanc et annulation.
- **Vérifier la délivrabilité des e-mails** (9 étapes, environ 5 min) – Vérifier SPF, DKIM, DMARC et MX de votre domaine d'expédition et copier les enregistrements DNS manquants avec la marche à suivre, pour que les campagnes ne finissent pas dans les spams.
- **Mémoire de connaissances (Cognee)** (9 étapes, environ 5 min) – Interroger un graphe de connaissances tiré du wiki, des notes, des tickets et autres, uniquement avec ce que votre sous-compte autorise expressément, avec masquage et effacement.
- **Catalogue des intégrations et applications** (7 étapes, environ 4 min) – Ce qui est connecté et ce qui est encore possible : toutes les intégrations avec leur statut, leur mode d'emploi et un accès direct à la configuration.
- **Composio : connecter plus de 250 applications** (9 étapes, environ 6 min) – Connecter Slack, HubSpot, Shopify, Google Sheets et autres via Composio, les utiliser dans les workflows, recevoir les événements des applications et les ouvrir à l'IA et au MCP.
- **Nango : des applications avec vos propres applications OAuth** (7 étapes, environ 5 min) – Connecter des centaines d'API via Nango : l'agence configure une fois une application OAuth par fournisseur, les sous-comptes cliquent seulement sur « Connecter ».
- **Des serveurs MCP externes comme outils** (8 étapes, environ 6 min) – Brancher GitHub, Notion, Linear, Zapier et autres via MCP : autoriser des outils, les utiliser dans les workflows et l'agent IA, les transmettre à Claude et à Codex.
- **Zapier, Make et n8n (hooks REST)** (7 étapes, environ 5 min) – Une clé d'API par outil, des déclencheurs instantanés par hook REST, le journal de livraison et la référence de l'API.
- **Migration depuis HubSpot** (8 étapes, environ 5 min) – Récupérer depuis HubSpot les contacts, entreprises, opportunités, notes, tâches, activités et tickets, avec essai à blanc et progression.
- **Application pour téléphone et widgets** (7 étapes, environ 4 min) – Installer et associer l'application Android, gérer les appareils associés, widgets et notifications.
- **iPhone et iPad : HyperLevel en application** (9 étapes, environ 4 min) – Ajouter à l'écran d'accueil, activer les notifications et la pastille sur l'icône, affichage iPad et raccourcis clavier.

### Agence et exploitation

- **RH : congés, absences, salariés** (13 étapes, environ 7 min) – Demander et valider des congés, calendrier d'équipe, dossiers des salariés avec champs de salaire protégés et listes de contrôle d'arrivée et de départ.
- **Vue d'ensemble de l'agence** (7 étapes, environ 5 min, agence) – Tous les projets avec leurs indicateurs et le statut de leur site web, les contacts, opportunités, tâches et documents tous projets confondus.
- **Clients et snapshots** (5 étapes, environ 4 min, agence) – De nouveaux clients en quelques secondes : un sous-compte à partir d'un pack de démarrage, un accès client, votre propre identité visuelle.
- **Mode SaaS** (5 étapes, environ 5 min, agence) – Vendre des sous-comptes par abonnement : offres, page d'inscription, limites, paiements via le Stripe de l'agence.
- **Exploitation cloud** (12 étapes, environ 7 min, agence) – Exploiter la version hébergée : indicateurs, clients, prix, usage raisonnable, défaut de paiement, Stripe et textes juridiques.
- **Marque blanche et domaines** (7 étapes, environ 5 min, agence) – Votre propre nom, logo, couleur et domaine d'application, et les domaines des sites web des clients.
- **Connexion : SSO, passkeys et règles** (7 étapes, environ 6 min, agence) – Comment l'équipe et les clients se connectent : Google, Microsoft, GitHub, Apple, votre propre fournisseur SSO, passkeys, lien par e-mail, avec des règles pour les nouveaux comptes et la 2FA.
- **Intégrations : OAuth, boîtes mail, Postiz** (5 étapes, environ 5 min, agence) – Applications Google et Microsoft pour les agendas et le profil d'entreprise Google, synchronisation IMAP des boîtes mail et Social Planner.
- **Synchro Todoist** (5 étapes, environ 3 min, agence) – Synchroniser dans les deux sens les tâches de tous les projets avec votre Todoist.
- **Miroir Supabase** (5 étapes, environ 3 min, agence) – Projets, contacts, opportunités, tâches, factures et documents copiés en continu dans votre Supabase.
- **Exploitation : sauvegardes, journal, incidents** (6 étapes, environ 6 min, agence) – Faire des sauvegardes, lire le journal, vérifier les ressources du serveur, et que faire quand un site web est en panne.
- **Liens partenaires** (5 étapes, environ 2 min, agence) – Les liens « Créer un compte » chez les fournisseurs : remplacer les liens partenaires, les désactiver un par un ou tous, et voir les clics.
