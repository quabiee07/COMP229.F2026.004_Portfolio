const express = require('express');
const router = express.Router();
const controller = require('../controllers/project_controller');
const { requireAuth } = require('../middleware/auth');

// Defined routes for project-related operations
router.get('/', controller.getProjects);
router.get('/:id', controller.getProjectById);
router.post('/', requireAuth, controller.createProject);
router.patch('/:id', requireAuth, controller.updateProject);
router.delete('/:id', requireAuth, controller.deleteProject);

module.exports = router;
