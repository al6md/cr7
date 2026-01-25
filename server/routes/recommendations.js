const express = require('express');
const router = express.Router();
const { searchBooks } = require('../services/googleBooks');

// Helper to generate a "smart" reason
const generateReason = (book, interest, level) => {
    const reasons = [
        `لأنك مهتم بـ ${interest}، نعتقد أن هذا الكتاب سيكون إضافة رائعة لمكتبتك.`,
        `بناءً على اختيارك لمستوى "${level}"، هذا الكتاب يقدم محتوى مناسباً وسلساً.`,
        `هذا الكتاب هو أحد أبرز الأعمال في مجال ${interest}.`,
        `قارئ مثلك سيعجبه أسلوب هذا الكاتب المميز.`
    ];
    return reasons[Math.floor(Math.random() * reasons.length)];
};

router.post('/', async (req, res) => {
    const { interests, level } = req.body;
    // interests is an array of strings, e.g. ['history', 'science']
    // level is 'beginner', 'intermediate', 'expert'

    if (!interests || interests.length === 0) {
        return res.status(400).json({ message: 'Interests are required' });
    }

    let allRecommendations = [];

    // Simple heuristic: Search for each interest
    for (const interest of interests) {
        // Map Arabic interests to English keywords for better Google Books results,
        // or keep Arabic if content focus is purely Arabic.
        // For this skeleton, we assume the user might send Arabic terms.

        const query = `subject:${interest}`;
        const books = await searchBooks(query);

        // Add recommendation metadata
        const recommendedBooks = books.slice(0, 3).map(book => ({
            ...book,
            recommendationReason: generateReason(book, interest, level)
        }));

        allRecommendations = [...allRecommendations, ...recommendedBooks];
    }

    // Shuffle and return unique
    // (Simple shuffle for demo)
    allRecommendations.sort(() => Math.random() - 0.5);

    res.json(allRecommendations);
});

module.exports = router;
