const quizModel = require('../models/quizModel');
const questionModel = require('../models/questionModel');
const resultModel = require('../models/resultModel');

exports.listQuizzes = (req, res) => {
    quizModel.getAllQuizzes((err, quizzes) => {
        if (err) return res.status(500).json({ error: err });
        res.json(quizzes);
    });
};

exports.getQuizQuestions = (req, res) => {
    const quiz_id = req.params.quizId;
    questionModel.getQuestionsByQuiz(quiz_id, (err, questions) => {
        if (err) return res.status(500).json({ error: err });
        res.json(questions);
    });
};

exports.submitQuiz = (req, res) => {
    const { user_id, quiz_id, answers } = req.body;
    questionModel.getQuestionsByQuiz(quiz_id, (err, questions) => {
        if (err) return res.status(500).json({ error: err });

        let score = 0;
        questions.forEach((q, index) => {
            if (q.correct_option === answers[index]) score += 1;
        });

        resultModel.saveResult(user_id, quiz_id, score, (err) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: 'Quiz submitted', score });
        });
    });
};