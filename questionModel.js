const db = require('../db');

function addQuestion(quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option, callback) {
    db.query(
        'INSERT INTO Questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option],
        callback
    );
}

function getQuestionsByQuiz(quiz_id, callback) {
    db.query('SELECT * FROM Questions WHERE quiz_id = ?', [quiz_id], callback);
}

module.exports = { addQuestion, getQuestionsByQuiz };