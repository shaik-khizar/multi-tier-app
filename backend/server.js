const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'mysql',
  user: process.env.DB_USER || 'user',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'myapp'
});

app.get('/', (req, res) => {
  db.query('SELECT NOW()', (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(`Database Time: ${result[0]['NOW()']}`);
  });
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});

