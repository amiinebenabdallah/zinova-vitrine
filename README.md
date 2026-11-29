# Zinova : site vitrine

Page de présentation statique de Zinova (HTML et CSS, aucune dépendance, aucun traceur, aucun service externe).
Polices Sora et Manrope servies par le site (licence SIL OFL 1.1, fichiers dans `fonts/`).
Publiée par GitHub Pages sur `zinova.tn`. En phase d'essai : non indexée (`noindex`, `robots.txt`).

Contenu : plateforme de marque du 07/11/2026, élargie le 29/11/2026 à toute la plateforme (slogan « Du terrain à l'encaissement, sans ressaisie. » ; en anglais « From the field to payment, with no re-entry. »). Refonte du 29/11/2026 : héros animé, frise d'une journée avec la carte de la Tunisie, circuit complet (terrain, commande, stock, facture, règlement, pilotage), puis une section par grand domaine : travail terrain, aide à la décision, stock et facturation, règlements, retours et produits périmés, sécurité, mise en place par métier, centre d'aide. Maquettes d'écran dessinées en HTML et CSS, avec des données inventées codées (Pharmacie P05, Dr M01…). Aucun chiffre public, aucun témoignage ni client cité, tarifs sur demande ; seules les fonctions existantes sont présentées. Animations sobres, désactivées si le visiteur demande moins de mouvement (`prefers-reduced-motion`).

**Carte de la Tunisie** : SVG statique en ligne dans les deux pages (`<defs>` en tête de `<body>`). Contour : Natural Earth 10 m (domaine public) via le paquet npm `world-atlas` 2.0.2 (licence ISC). Limites des gouvernorats : Natural Earth 10 m admin-1 (domaine public ; Ariana y est réunie à Tunis), dont seules les limites partagées entre deux gouvernorats sont tracées. Projection de Mercator, tracés simplifiés par un script jetable (non versionné, aucune dépendance ajoutée au site). Toutes les données sont du domaine public : aucune mention n'est obligatoire. Ne pas reprendre geoBoundaries ni OpenStreetMap sans remettre leur mention.

Deux langues, sans détection automatique du navigateur : français à la racine (`index.html`), anglais dans `en/index.html`. Le sélecteur FR / EN de l'en-tête est un simple lien (`hreflang`, `lang` du document). Les deux pages partagent `site.css` et `site.js` et ont exactement la même structure ; chacune porte son propre texte, y compris les messages du formulaire (objet `window.ZT`, dans la page). Un changement de texte se fait donc dans les deux pages.

**Limite connue : le formulaire de contact n'envoie rien.** Il contrôle les champs en ligne (téléphone tunisien à 8 chiffres compris), puis affiche un message qui renvoie vers `contact@zinova.tn`. Aucune donnée ne quitte la page. Brancher l'envoi est une décision à prendre.
