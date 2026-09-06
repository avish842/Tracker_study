const express = require('express');
const router = express.Router();
const c = require('../controllers/revisionController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/today', c.getTodayRevisions);
router.get('/upcoming', c.getUpcomingRevisions);
router.get('/all', c.getAllRevisions);
router.get('/weak', c.getWeakTopics);
router.post('/:topicId', c.markRevised);

module.exports = router;
