const db = require('../db');

function getAllQuizzes(callback) {
    db.query('SELECT * FROM Quizzes', callback);
}

function createQuiz(title, duration, created_by, callback) {
    db.query(
        'INSERT INTO Quizzes (title, duration_minutes, created_by) VALUES (?, ?, ?)',
        [title, duration, created_by],
        callback
    );
}

module.exports = { getAllQuizzes, createQuiz };