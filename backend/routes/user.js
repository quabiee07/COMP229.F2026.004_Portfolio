const express = require('express');
const router = express.Router();
const controller = require('../controllers/user_controller');
const { requireAuth } = require('../middleware/auth');

// Public authentication endpoints (must stay above /:id)
router.post('/signup', controller.signUp);
router.post('/signin', controller.signIn);

// Defined routes for user-related operations
router.get('/', controller.getUsers);
router.get('/:id', controller.getUserById);
router.post('/', controller.createUser);
router.patch('/:id', requireAuth, controller.updateUser);
router.delete('/:id', requireAuth, controller.deleteUser);

module.exports = router;
