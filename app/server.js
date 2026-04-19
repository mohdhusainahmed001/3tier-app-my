const express = require('express');
const { Pool } = require('pg');
const app = express();

const pool = new Pool({
  host: 'db',
  user: 'postgres',
  password: 'postgres',
  database: 'mydb'
});

app.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT message FROM greetings LIMIT 1');
    res.send(`Backend says: ${result.rows[0].message}`);
  } catch (err) {
    res.status(500).send('Database not ready: ' + err.message);
  }
});

// IMPORTANT: listen on 0.0.0.0 so Docker can expose it
app.listen(3000, '0.0.0.0', () => console.log('App running on port 3000'));
