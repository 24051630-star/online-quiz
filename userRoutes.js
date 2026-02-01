const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

router.get('/quizzes', auth, userController.listQuizzes);
router.get('/quiz/:quizId', auth, userController.getQuizQuestions);
router.post('/quiz/submit', auth, userController.submitQuiz);

module.exports = router;