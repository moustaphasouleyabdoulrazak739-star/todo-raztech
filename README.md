# Todo — RazTech

Application de gestion de tâches (to-do list) avec catégories, échéances, glisser-déposer pour réordonner et export PDF. Les tâches sont conservées dans le navigateur (`localStorage`), aucun backend n'est nécessaire.

**Démo en ligne :** https://todo-raztech.vercel.app

## Fonctionnalités

- Ajout / édition / suppression de tâches
- Catégories et date d'échéance par tâche
- Réorganisation par glisser-déposer (`@hello-pangea/dnd`)
- Statistiques (tâches faites / restantes)
- Notifications de rappel pour les échéances
- Export de la liste en PDF
- Persistance locale (`localStorage`) — pas de compte, pas de backend

## Stack technique

- React 19 + Vite
- React Router 7
- Tailwind CSS 4
- Framer Motion (animations)
- `@hello-pangea/dnd` (drag & drop)
- `jspdf` + `jspdf-autotable` (export PDF)
- Déployé sur Vercel

## Lancer le projet en local

```bash
npm install
npm run dev
```
L'application est servie sur `http://localhost:5173`.

## Scripts

| Commande | Description |
|---|---|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Build de production |
| `npm run lint` | Vérifie le code avec Oxlint |
| `npm run preview` | Prévisualise le build de production |

## Capture d'écran

*(à ajouter — placer une image dans `docs/screenshot.png` et la référencer ici : `![Aperçu](docs/screenshot.png)`)*
