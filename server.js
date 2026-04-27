
import express from 'express';
import db from './database.js';


const app = express();
// app.use(cors());
// app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World');
});

// GET all users
app.get('/api/users', (req, res) => {
  db.query('SELECT * FROM users', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(rows);
  });
});

// POST user
app.post('/api/users', (req, res) => {
  const { name, age } = req.body;

  db.query(
    'INSERT INTO users (name, age) VALUES (?, ?)',
    [name, age],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json({ id: result.insertId, name, age });
    }
  );
});

// PUT user
app.put('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const { name, age } = req.body;

  db.query(
    'UPDATE users SET name = ?, age = ? WHERE id = ?',
    [name, age, id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json({ id, name, age });
    }
  );
});

// DELETE user
app.delete('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);

  db.query('DELETE FROM users WHERE id = ?', [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted', id });
  });
});


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
