const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    googleId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    authors: [String],
    description: String,
    imageLinks: {
        thumbnail: String
    },
    categories: [String],
    averageRating: Number,
    ratingsCount: Number,
    language: String
});

module.exports = mongoose.model('Book', BookSchema);
