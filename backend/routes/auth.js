const express = require('express');
const router = express.Router();
const { login, logout, getSession } = require('../controllers/authController');
const { authenticateAdmin } = require('../middleware/auth');

router.post('/login', login);
router.post('/logout', logout);
router.get('/session', authenticateAdmin, getSession);

module.exports = router;

