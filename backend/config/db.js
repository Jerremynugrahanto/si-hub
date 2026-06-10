const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'sihub'
});

db.connect((err) => {
    if (err) {
        console.log('Database gagal connect');
        console.log(err);
    } else {
        console.log('MySQL Connected');
    }
});

module.exports = db;