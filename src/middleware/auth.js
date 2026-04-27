const jwt = require('jsonwebtoken');

// Clé secrète pour signer les tokens (à mettre dans .env en production)
const JWT_SECRET = process.env.JWT_SECRET || 'mon_secret_super_secret_123';

// Middleware pour vérifier si l'utilisateur est connecté
const auth = (req, res, next) => {
    try {
        // Récupérer le token depuis le header Authorization
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: 'Pas de token, accès refusé' });
        }

        // Le format est: Bearer <token>
        const token = authHeader.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'Format de token invalide' });
        }

        // Vérifier le token
        const decoded = jwt.verify(token, JWT_SECRET);

        // Ajouter les infos de l'utilisateur à la requête
        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token invalide ou expiré' });
    }
};

module.exports = { auth, JWT_SECRET };
