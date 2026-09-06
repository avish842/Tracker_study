const express = require('express');
const router = express.Router();
const pyqController = require('../controllers/pyqController');
const auth = require('../middleware/auth');

router.use(auth);

router.get('/', pyqController.getPYQs);
router.post('/', pyqController.createPYQ);
router.put('/:id', pyqController.updatePYQ);
router.delete('/:id', pyqController.deletePYQ);
module.exports = router;
