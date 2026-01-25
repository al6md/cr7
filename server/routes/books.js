const express = require('express');
const router = express.Router();
const { searchBooks, getBookById } = require('../services/googleBooks');

// Search books
router.get('/search', async (req, res) => {
    const { q } = req.query;
    if (!q) {
        return res.status(400).json({ message: 'Query parameter "q" is required' });
    }
    const books = await searchBooks(q);
    res.json(books);
});

// Get book details
router.get('/:id', async (req, res) => {
    const book = await getBookById(req.params.id);
    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
});

module.exports = router;
