# Cahier de recettes API

API Express + MongoDB pour gérer des recettes et des utilisateurs, version ultra simple (tout dans `src/index.js`).

## Prérequis
- Node.js 20+
- MongoDB en local ou cluster accessible

## Installation
1. Cloner le dépôt puis installer :
   ```bash
   npm install
   ```
2. Copier `.env.example` en `.env` et ajuster `MONGODB_URI` si besoin.
3. Lancer en dev (recharge auto) :
   ```bash
   npm run dev
   ```
   ou simplement :
   ```bash
   node src/index.js
   ```

## Endpoints initiaux
- `GET /health` : vérifie que l'API répond.
- `GET /recettes` : liste des recettes.
- `POST /recettes` : crée une recette (exemple payload : `{ "titre": "Tarte", "ingredients": ["pomme"], "etapes": ["couper"] }`).
- `GET /utilisateurs` : liste des utilisateurs.
- `POST /utilisateurs` : crée un utilisateur (exemple payload : `{ "nom": "Alice", "email": "alice@example.com" }`).

## Structure
- `src/index.js` : tout est ici (connexion Mongo, schémas, routes).
# Cahier-de-recettes
