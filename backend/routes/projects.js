const express = require('express');
const router = express.Router();
const { getProjects, getProjectById, createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { authenticateAdmin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

router.get('/', getProjects);
router.get('/:id', getProjectById);
router.post('/', authenticateAdmin, upload.single('image'), createProject);
router.put('/:id', authenticateAdmin, upload.single('image'), updateProject);
router.delete('/:id', authenticateAdmin, deleteProject);

module.exports = router;

