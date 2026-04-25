const express = require('express');
const router = express.Router();
const { getProfile, updateProfile } = require('../controllers/profileController');
const { authenticateAdmin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.get('/', getProfile);
router.put('/', authenticateAdmin, upload.single('image'), updateProfile);

module.exports = router;

