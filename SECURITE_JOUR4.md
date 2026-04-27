# 🔐 Guide de Sécurité et Documentation - Jour 4

## ✅ Ce qui a été ajouté

### 1. **Authentification JWT** 
- Système d'inscription et de connexion sécurisé
- Mots de passe hashés avec bcrypt
- Tokens JWT pour l'authentification

### 2. **Protection des routes**
- La route `POST /recettes` nécessite maintenant une authentification
- Seuls les utilisateurs connectés peuvent créer des recettes

### 3. **Documentation Swagger**
- Documentation interactive disponible sur `http://localhost:3000/api-docs`
- Description complète de toutes les routes
- Possibilité de tester directement l'API depuis le navigateur

## 🚀 Comment tester

### Étape 1 : Démarrer le serveur
```bash
npm run dev
```

### Étape 2 : Accéder à la documentation Swagger
Ouvrez votre navigateur et allez sur :
```
http://localhost:3000/api-docs
```

### Étape 3 : Tester l'authentification

#### A. S'inscrire (créer un compte)
**Endpoint :** `POST /auth/register`

**Body (JSON) :**
```json
{
  "nom": "Jean Dupont",
  "email": "jean@example.com",
  "password": "motdepasse123"
}
```

**Réponse :**
```json
{
  "message": "Utilisateur créé avec succès",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "65abc123...",
    "nom": "Jean Dupont",
    "email": "jean@example.com",
    "role": "lecteur"
  }
}
```

**⚠️ Important :** Copiez le `token` reçu !

#### B. Se connecter (si vous avez déjà un compte)
**Endpoint :** `POST /auth/login`

**Body (JSON) :**
```json
{
  "email": "jean@example.com",
  "password": "motdepasse123"
}
```

### Étape 4 : Créer une recette (route protégée)

Pour créer une recette, vous devez être authentifié.

**Endpoint :** `POST /recettes`

**Headers :**
```
Authorization: Bearer <votre_token_ici>
```

**Body (JSON) :**
```json
{
  "titre": "Pâtes carbonara",
  "ingredients": ["200g pâtes", "100g lardons", "2 oeufs", "50g parmesan"],
  "etapes": ["Cuire les pâtes", "Faire revenir les lardons", "Mélanger avec les oeufs et le fromage"]
}
```

## 🧪 Tester avec Postman ou Thunder Client

### 1. Inscription
- Méthode : `POST`
- URL : `http://localhost:3000/auth/register`
- Body : Raw JSON (voir exemple ci-dessus)
- Cliquez sur "Send"
- **Copiez le token reçu**

### 2. Créer une recette (avec authentification)
- Méthode : `POST`
- URL : `http://localhost:3000/recettes`
- Headers :
  - Key: `Authorization`
  - Value: `Bearer <collez_votre_token_ici>`
- Body : Raw JSON (voir exemple ci-dessus)
- Cliquez sur "Send"

### 3. Tester sans authentification (doit échouer)
- Essayez de créer une recette sans le header `Authorization`
- Vous devriez recevoir une erreur `401 Unauthorized`

## 📋 Routes disponibles

### Routes publiques (pas d'authentification)
- `GET /health` - Vérifier l'état du serveur
- `GET /recettes` - Lister toutes les recettes
- `GET /utilisateurs` - Lister tous les utilisateurs
- `POST /auth/register` - S'inscrire
- `POST /auth/login` - Se connecter

### Routes protégées (authentification requise)
- `POST /recettes` - Créer une recette ✅ **Nécessite un token**

## 🔒 Sécurité

### Comment fonctionne l'authentification ?

1. **Inscription/Connexion :**
   - L'utilisateur envoie son email et mot de passe
   - Le mot de passe est hashé avec bcrypt (impossible à déchiffrer)
   - Le serveur renvoie un token JWT

2. **Utilisation du token :**
   - Le token doit être envoyé dans le header `Authorization`
   - Format : `Bearer <token>`
   - Le token expire après 24h

3. **Validation :**
   - Le middleware `auth` vérifie le token avant d'accéder aux routes protégées
   - Si le token est invalide ou absent, l'accès est refusé

## 🧑‍💻 Fichiers créés/modifiés

### Nouveaux fichiers :
- `src/middleware/auth.js` - Middleware d'authentification JWT
- `src/routes/auth.js` - Routes d'inscription et connexion
- `swagger.yaml` - Documentation complète de l'API

### Fichiers modifiés :
- `src/models/User.js` - Ajout du champ `password` avec hashage automatique
- `src/index.js` - Intégration de Swagger et protection des routes
- `package.json` - Ajout des dépendances (JWT, bcrypt, swagger)

## 💡 Conseils pour les débutants

1. **Toujours copier le token** après l'inscription ou la connexion
2. **Le token expire après 24h** - il faut se reconnecter après
3. **Ne jamais partager votre token** - c'est comme un mot de passe
4. **Utilisez Swagger** pour tester facilement l'API depuis le navigateur
5. **En production**, mettez une vraie clé secrète dans le fichier `.env` :
   ```
   JWT_SECRET=votre_cle_secrete_tres_longue_et_complexe
   ```

## 🎯 Tests de sécurité à faire

- [ ] Créer un compte avec `/auth/register`
- [ ] Se connecter avec `/auth/login`
- [ ] Essayer de créer une recette SANS token (doit échouer)
- [ ] Créer une recette AVEC un token valide (doit réussir)
- [ ] Essayer avec un faux token (doit échouer)
- [ ] Vérifier que le mot de passe est bien hashé dans MongoDB

## 📚 Ressources

- Documentation Swagger : `http://localhost:3000/api-docs`
- JWT : [https://jwt.io/](https://jwt.io/)
- Bcrypt : [https://www.npmjs.com/package/bcryptjs](https://www.npmjs.com/package/bcryptjs)

---

**Bravo ! Votre API est maintenant documentée et sécurisée ! 🎉**
