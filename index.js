const express = require('express');
const { sql, poolPromise } = require('./db');


const app = express();
app.use(express.json());
app.use(express.static('public')); // HTML/CSS/JS

// Ruta de prueba: lista las jaulas
app.get('/api/jaulas', async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Jaulas');
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Servidor en http://localhost:3001');
});
