const { Router } = require('express');
const { listUsers, createUser } = require('../controllers/userController');

const router = Router();

router.get('/', listUsers);
router.post('/', createUser);

module.exports = router;
