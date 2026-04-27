const { Router } = require('express');
const { listRecipes, createRecipe } = require('../controllers/recipeController');

const router = Router();

router.get('/', listRecipes);
router.post('/', createRecipe);

module.exports = router;
