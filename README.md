# Au Cornet Fleury

Site vitrine de la friterie Au Cornet Fleury (Halloy, près de Doullens).
React + Vite + Tailwind CSS.

## Contenu à modifier
Tout le texte (horaires, avis, services, FAQ, adresse, téléphone) est dans `src/data.js`.
Les mentions légales (SIRET, etc.) sont dans `src/App.jsx`, composant `Legal`.

## Images à ajouter (dossier `public/images/`)
- `fournies/carte.png` : la carte du restaurant
- `dine-in.webp` : photo de la salle (section Services)
Facultatif : `public/favicon.ico`.

## Lancer en local
```bash
npm install
npm run dev
```

## Mise en ligne sur GitHub Pages
1. Poussez le projet sur la branche `main`.
2. Dans le dépôt : Settings > Pages > Source : **GitHub Actions**.
3. Chaque push redéploie le site automatiquement.

Domaine personnalisé : ajoutez un fichier `public/CNAME` contenant le nom de domaine.
