const express = require('express');
const router = express.Router();
const c = require('../controllers/analyticsController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/dashboard', c.getDashboard);
router.get('/settings', c.getSettings);
router.put('/settings', c.updateSettings);

module.exports = router;
