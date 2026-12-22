# Les Abyssonautes

Jeu de cartes coopératif de 1 à 4 joueurs : un grand écran affiche le combat, chaque téléphone sert de main.

## Mettre en ligne

1. Créez un dépôt GitHub et déposez-y tout le contenu de ce dossier, en gardant les dossiers `src`, `public` et `test`.
2. Sur Cloudflare, ouvrez **Workers & Pages**, créez une application et importez ce dépôt. Choisissez un **Worker**, pas un site Pages.
3. Gardez le nom `abyssonautes` (identique à `wrangler.jsonc`), laissez la commande de build vide, commande de déploiement : `npx wrangler deploy`.
4. Ouvrez l'adresse en `.workers.dev`. Chaque modification poussée sur GitHub redéploie le jeu.

## Modifier le jeu

- `public/data.js` : héros, cartes, reliques, monstres, événements
- `public/art.js` : dessins
- `src/engine.js` : règles
- `src/worker.js` : salles et connexions
- `npm test` : simule des parties pour vérifier l'équilibre
- `npm install` puis `npm run dev` : jouer en local

`public/qr.js` est la bibliothèque qrcode-generator (licence MIT).
