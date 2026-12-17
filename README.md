# Nissrine Tech — portfolio de Nissrine Sghir

Site statique compatible avec GitHub Pages. L’accueil, les services, les études de cas, le contact, la réservation et les pages légales sont disponibles en français, anglais, espagnol et arabe. Le choix de langue se conserve entre les pages ; l’arabe utilise une mise en page de droite à gauche.

Le formulaire de contact utilise FormSubmit. Les rendez-vous ouvrent Google Agenda. Google Analytics est désactivé tant que la personne n’a pas activé les statistiques depuis le pied de page.

Le contenu français reste la source HTML. Les traductions sont maintenues dans `assets/js/i18n-home.js`. La commande `node scripts/build-locales.mjs` génère les pages statiques `.en.html`, `.es.html` et `.ar.html`, les balises `hreflang` réciproques et le sitemap multilingue. Les pages traduites ont chacune leur URL canonique. `node scripts/check-locales.mjs` vérifie les 52 pages, les métadonnées et les liens locaux. Après toute modification du contenu français ou du dictionnaire, relancer la génération et les contrôles avant publication.

Avant une publication, vérifier les textes, les liens, l’affichage mobile et la réception du formulaire. Conserver le fichier de validation Google Search Console dans la racine du dépôt publié.
