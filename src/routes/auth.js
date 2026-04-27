const { Router } = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { JWT_SECRET } = require('../middleware/auth');

const router = Router();

/**
 * @route POST /auth/register
 * @desc Inscription d'un nouvel utilisateur
 */
router.post('/register', async (req, res) => {
    try {
        const { nom, email, password } = req.body;

        // Vérifier que tous les champs sont présents
        if (!nom || !email || !password) {
            return res.status(400).json({
                message: 'Veuillez fournir nom, email et password'
            });
        }

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: 'Un utilisateur avec cet email existe déjà'
            });
        }

        // Créer le nouvel utilisateur (le password sera hashé automatiquement)
        const user = await User.create({ nom, email, password });

        // Créer un token JWT
        const token = jwt.sign(
            { userId: user._id, email: user.email, nom: user.nom },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(201).json({
            message: 'Utilisateur créé avec succès',
            token,
            user: {
                id: user._id,
                nom: user.nom,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de l\'inscription' });
    }
});

/**
 * @route POST /auth/login
 * @desc Connexion d'un utilisateur
 */
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Vérifier que tous les champs sont présents
        if (!email || !password) {
            return res.status(400).json({
                message: 'Veuillez fournir email et password'
            });
        }

        // Trouver l'utilisateur
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                message: 'Email ou mot de passe incorrect'
            });
        }

        // Vérifier le mot de passe
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Email ou mot de passe incorrect'
            });
        }

        // Créer un token JWT
        const token = jwt.sign(
            { userId: user._id, email: user.email, nom: user.nom },
            JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Connexion réussie',
            token,
            user: {
                id: user._id,
                nom: user.nom,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur lors de la connexion' });
    }
});

module.exports = router;
