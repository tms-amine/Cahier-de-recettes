// Version très simple pour débutant : tout est dans ce fichier.
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const app = express();
app.use(express.json());

// Charger la documentation Swagger
const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yaml'));

// Routes pour la documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Connexion à MongoDB (valeur par défaut si .env absent)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cahier-de-recettes';
mongoose
    .connect(MONGODB_URI)
    .then(() => console.log('MongoDB connecté'))
    .catch((err) => {
        console.error('Connexion MongoDB échouée', err);
        process.exit(1);
    });


// Modèles
const Recipe = require('./models/Recipe');
const User = require('./models/User');

// Importer le middleware d'authentification
const { auth } = require('./middleware/auth');

// Importer les routes d'authentification
const authRoutes = require('./routes/auth');

// Routes basiques
app.get('/health', (req, res) => {
    res.json({ statut: 'ok' });
});

// Routes d'authentification
app.use('/auth', authRoutes);

app.get('/recettes', async (req, res) => {
    const recettes = await Recipe.find();
    res.json(recettes);
});

// Route protégée : seuls les utilisateurs connectés peuvent créer une recette
app.post('/recettes', auth, async (req, res) => {
    const recette = await Recipe.create(req.body);
    res.status(201).json(recette);
});
// Liste des utilisateurs

app.get('/utilisateurs', async (req, res) => {
    const utilisateurs = await User.find();
    res.json(utilisateurs);
});

// Création d'un utilisateur (nécessite nom, email, password)
app.post('/utilisateurs', async (req, res) => {
    const { nom, email, password } = req.body;
    if (!nom || !email || !password) {
        return res.status(400).json({ message: 'nom, email et password requis' });
    }
    const exist = await User.findOne({ email });
    if (exist) {
        return res.status(400).json({ message: 'Email déjà utilisé' });
    }
    const utilisateur = await User.create({ nom, email, password });
    res.status(201).json({ id: utilisateur._id, nom: utilisateur.nom, email: utilisateur.email, role: utilisateur.role });
});

// Gestion d'erreur simple pour éviter les crashs
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: "Une erreur s'est produite" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur sur le port ${PORT}`);
    console.log(`📚 Documentation Swagger disponible sur: http://localhost:${PORT}/api-docs`);
});

module.exports = app;
