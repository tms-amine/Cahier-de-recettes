const { Schema, model } = require('mongoose');

const recipeSchema = new Schema(
    {
        titre: { type: String, required: true, trim: true },
        ingredients: { type: [String], default: [] },
        etapes: { type: [String], default: [] },
        auteur: { type: String, trim: true },
        tempsPreparation: { type: Number },
    },
    { timestamps: true }
);

module.exports = model('Recipe', recipeSchema);
