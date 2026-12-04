# Rexlys

Site du studio numérique Rexlys à l’adresse https://rexlys.fr/.

## Développement local

Utilisez la version de Node.js indiquée dans `.nvmrc`.

```sh
npm ci
npm run dev
npm run check
npm run build
```

Les pages Astro sont dans `src/pages`. Les composants et les données du site se trouvent dans `src/components` et `src/data`. Le build statique est généré dans `dist`.

Firebase Hosting sert le dossier `dist`. Le script `npm run deploy` publie sur le projet Firebase configuré dans `.firebaserc`.
