const express = require('express');
const router = express.Router();
const { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial } = require('../controllers/testimonialController');
const { authenticateAdmin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.get('/', getTestimonials);
router.post('/', authenticateAdmin, upload.single('image'), createTestimonial);
router.put('/:id', authenticateAdmin, upload.single('image'), updateTestimonial);
router.delete('/:id', authenticateAdmin, deleteTestimonial);

module.exports = router;

