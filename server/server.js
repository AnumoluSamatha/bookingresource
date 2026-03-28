
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ===== FAKE DATABASE =====
let users = [];
let admitCards = [];

// ===== SIGNUP =====
app.post('/signup', (req, res) => {
    users.push(req.body);
    res.json({ message: 'User Registered' });
});

// ===== LOGIN =====
app.post('/login', (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json(user);
});

// ===== GET ADMIT CARDS =====
app.get('/admit-cards', (req, res) => {
    res.json(admitCards);
});

// ===== ADD ADMIT CARD =====
app.post('/admit-cards', (req, res) => {
    const newCard = { id: Date.now(), ...req.body };
    admitCards.push(newCard);
    res.json(newCard);
});

// ===== DELETE ADMIT CARD =====
app.delete('/admit-cards/:id', (req, res) => {
    admitCards = admitCards.filter(c => c.id != req.params.id);
    res.json({ message: 'Deleted' });
});

// ===== START SERVER =====
app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});