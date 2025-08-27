// server/server.js
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON body

// Users array
const users = [
  { username: 'John', email: 'john@demo.com', password: '123', birthdate: '1990-01-01', age: 33 },
  { username: 'Jane', email: 'jane@demo.com', password: 'abc', birthdate: '1992-02-02', age: 31 },
  { username: 'Admin', email: 'admin@demo.com', password: 'admin', birthdate: '1985-03-03', age: 38 }
];

// Login route
app.post('/api/auth', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    res.json({
      valid: true,
      username: user.username,
      birthdate: user.birthdate,
      age: user.age,
      email: user.email
    });
  } else {
    res.json({ valid: false });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
