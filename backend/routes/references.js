const express = require('express');
const router = express.Router();
const controller = require('../controllers/reference_controller');
const { requireAuth } = require('../middleware/auth');

// Defined routes for reference-related operations
router.get('/', controller.getReferences);
router.get('/:id', controller.getReferenceById);
router.post('/', requireAuth, controller.createReference);
router.patch('/:id', requireAuth, controller.updateReference);
router.delete('/:id', requireAuth, controller.deleteReference);

module.exports = router;
