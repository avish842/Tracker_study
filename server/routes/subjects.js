const express = require('express');
const router = express.Router();
const c = require('../controllers/subjectController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', c.getSubjects);
router.post('/', c.createSubject);
router.post('/:subjectId/topics', c.addTopic);
router.put('/topics/:id', c.updateTopic);
router.delete('/topics/:id', c.deleteTopic);

module.exports = router;
