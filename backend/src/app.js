const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req,res)=> res.json({status: 'ok'}));

// Endpoint con apellido "zarate"
app.get('/zarate', (req, res) => {
  res.json({ fullName: "Melissa Zarate" });
});

// CRUD simple
app.get('/users', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

app.post('/users', async (req, res) => {
  const { name, email } = req.body;
  try {
    const [result] = await db.execute('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
    const [userRows] = await db.query('SELECT * FROM users WHERE id = ?', [result.insertId]);
    res.status(201).json(userRows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.get('/users/:id', async (req,res) => {
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    if (rows.length===0) return res.status(404).json({error:'not found'});
    res.json(rows[0]);
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

app.put('/users/:id', async (req,res) => {
  const { name, email } = req.body;
  try {
    await db.execute('UPDATE users SET name=?, email=? WHERE id=?', [name, email, req.params.id]);
    const [rows] = await db.query('SELECT * FROM users WHERE id=?', [req.params.id]);
    res.json(rows[0]);
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

app.delete('/users/:id', async (req,res) => {
  try {
    await db.execute('DELETE FROM users WHERE id=?', [req.params.id]);
    res.json({ deleted: true });
  } catch(err){
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend listening on ${PORT}`);
});
