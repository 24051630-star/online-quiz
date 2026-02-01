const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');

router.post('/quiz', auth, adminController.createQuiz);
router.post('/question', auth, adminController.addQuestion);

module.exports = router;