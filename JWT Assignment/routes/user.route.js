const express = require('express');
const { signup, login, dashboard } = require('../controllers/user.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/dashboard', authenticateToken, dashboard);

module.exports = router;
