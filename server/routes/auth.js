const express = require('express');
const router = express.Router();

// Mock Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    // In a real app, verify credentials
    if (email && password) {
        res.json({ token: 'mock-jwt-token-123456', user: { email, username: 'TestUser' } });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// Mock Register
router.post('/register', (req, res) => {
    const { username, email, password } = req.body;
    // In a real app, create user in DB
    res.status(201).json({ message: 'User created successfully' });
});

module.exports = router;
