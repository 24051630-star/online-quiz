const db = require('../db');

function saveResult(user_id, quiz_id, score, callback) {
    db.query(
        'INSERT INTO Results (user_id, quiz_id, score) VALUES (?, ?, ?)',
        [user_id, quiz_id, score],
        callback
    );
}

module.exports = { saveResult };