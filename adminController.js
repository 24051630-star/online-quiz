const quizModel = require('../models/quizModel');
const questionModel = require('../models/questionModel');

exports.createQuiz = (req, res) => {
    const { title, duration, created_by } = req.body;
    quizModel.createQuiz(title, duration, created_by, (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: 'Quiz created', quizId: result.insertId });
    });
};

exports.addQuestion = (req, res) => {
    const { quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option } = req.body;
    questionModel.addQuestion(quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option, (err) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: 'Question added' });
    });
};