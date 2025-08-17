const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // change if your username is different
  password: 'Shilpa@1848', // replace with your MySQL root password
  database: 'libraryDB'
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Error connecting to MySQL:', err);
  } else {
    console.log('✅ Connected to MySQL database');
  }
});

module.exports = connection;
