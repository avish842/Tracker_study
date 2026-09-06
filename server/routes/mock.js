const express = require('express');
const router = express.Router();
const c = require('../controllers/mockController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', c.getMocks);
router.post('/', c.createMock);
router.put('/:id', c.updateMock);
router.delete('/:id', c.deleteMock);
module.exports = router;
