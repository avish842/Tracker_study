const express = require('express');
const router = express.Router();
const c = require('../controllers/studyController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', c.getSessions);
router.post('/', c.createSession);
router.put('/:id', c.updateSession);
router.delete('/:id', c.deleteSession);

module.exports = router;
