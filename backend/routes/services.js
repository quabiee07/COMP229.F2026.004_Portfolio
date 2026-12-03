const express = require('express');
const router = express.Router();
const controller = require('../controllers/service_controller');
const { requireAuth } = require('../middleware/auth');

// Defined routes for service-related operations
router.get('/', controller.getServices);
router.get('/:id', controller.getServiceById);
router.post('/', requireAuth, controller.createService);
router.patch('/:id', requireAuth, controller.updateService);
router.delete('/:id', requireAuth, controller.deleteService);

module.exports = router;
