# Zinova : site vitrine

Page de présentation statique de Zinova (HTML et CSS, aucune dépendance, aucun traceur, aucun service externe).
Polices Sora et Manrope servies par le site (licence SIL OFL 1.1, fichiers dans `fonts/`).
Publiée par GitHub Pages sur `zinova.tn`. En phase d'essai : non indexée (`noindex`, `robots.txt`).

Contenu (refonte du 01/01/2027, demandes du porteur) : scène animée au défilement (écran du Directeur, tablette, téléphone) ; neuf modules, chacun avec une petite scène animée ; choix du métier ; fenêtre d'un module (`#module-stock`…) avec description et cinq fonctions expliquées, chacune avec un dessin animé en HTML et CSS ; sécurité ; contact. Écrans réels en haut de page seulement ; partout, données inventées, aucun nom de client ni de marque. Aucun chiffre public, aucun témoignage. Animations arrêtées hors de l'écran et avec `prefers-reduced-motion`.

**Se connecter** : le bouton de l'en-tête ouvre une petite fenêtre (attribut HTML `popover`) où l'on saisit l'adresse de sa société (`alpha`) ; le script ouvre alors `https://alpha.zinova.tn/`. Rien n'est vérifié ni enregistré par la vitrine : elle ne sait pas quelles sociétés existent.

Deux langues, sans détection automatique du navigateur : français à la racine (`index.html`), anglais dans `en/index.html`. Le sélecteur FR / EN de l'en-tête est un simple lien (`hreflang`, `lang` du document). Les deux pages partagent `site.css` et `site.js` et ont exactement la même structure ; chacune porte son propre texte, y compris les messages du formulaire (objet `window.ZT`, dans la page) ; les écrans anglais sont dans `en/img/`. Un changement de texte se fait donc dans les deux pages.

**Contact** : la page n'envoie et ne garde rien. Elle ouvre WhatsApp ou l'application d'e-mail du visiteur avec le message prêt ; c'est lui qui l'envoie.
