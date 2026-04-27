const User = require('../models/User');

async function listUsers(req, res, next) {
    try {
        const utilisateurs = await User.find().lean();
        res.json(utilisateurs);
    } catch (err) {
        next(err);
    }
}

async function createUser(req, res, next) {
    try {
        const utilisateur = await User.create(req.body);
        res.status(201).json(utilisateur);
    } catch (err) {
        next(err);
    }
}

module.exports = { listUsers, createUser };
