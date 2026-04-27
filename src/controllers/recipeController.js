const Recipe = require('../models/Recipe');

async function listRecipes(req, res, next) {
    try {
        const recettes = await Recipe.find().lean();
        res.json(recettes);
    } catch (err) {
        next(err);
    }
}

async function createRecipe(req, res, next) {
    try {
        const recette = await Recipe.create(req.body);
        res.status(201).json(recette);
    } catch (err) {
        next(err);
    }
}

module.exports = { listRecipes, createRecipe };
