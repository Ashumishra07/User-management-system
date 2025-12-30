const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');
const controller = require('../controllers/user.controller');

// ================= USER ROUTES =================
router.get('/me', auth, controller.me);
router.put('/me', auth, controller.updateMe);
router.put('/me/password', auth, controller.changePassword);

// ================= ADMIN ROUTES =================
router.get('/', auth, role('admin'), controller.adminList);
router.patch('/:id/status', auth, role('admin'), controller.updateStatus);

module.exports = router;








