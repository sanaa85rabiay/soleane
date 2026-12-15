# École Soléane

Site statique de démonstration d’une école fictive à Casablanca. Les huit pages sont disponibles en français et en arabe.

## Déploiement sur Cloudflare Pages

1. Extraire le ZIP et déposer ses fichiers à la racine du dépôt GitHub relié à Cloudflare Pages, sur la branche de production. Le fichier index.html doit être à la racine.
2. Dans les paramètres de compilation de Cloudflare Pages, sélectionner « None » pour le framework, saisir `node build-meta.mjs` comme commande de compilation et `.` comme répertoire de sortie. Laisser le répertoire racine vide lorsque le site est à la racine du dépôt.
3. Après le déploiement, vérifier la page d’accueil, le sélecteur de langue et les deux formulaires.

Les formulaires de préinscription et de visite affichent un récapitulatif dans le navigateur. Ils ne transmettent aucune demande et ne réservent aucun créneau. La carte situe le quartier Californie. L’école, son adresse et ses chiffres sont fictifs. Les photos sont générées pour cette démonstration.

## Aperçu du lien et icônes

La compilation utilise CF_PAGES_URL pour générer une URL absolue vers soleane-partage.jpg. Si vous utilisez un domaine personnalisé, vous pouvez définir SITE_URL dans Cloudflare Pages avec son adresse HTTPS. Les fichiers favicon.svg, favicon.ico et apple-touch-icon.png sont déjà liés aux pages.
