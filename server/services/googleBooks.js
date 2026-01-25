const axios = require('axios');

const GOOGLE_BOOKS_API_URL = 'https://www.googleapis.com/books/v1/volumes';

const searchBooks = async (query, filters = {}) => {
    try {
        const params = {
            q: query,
            maxResults: 20,
            printType: 'books',
            langRestrict: 'ar' // Focus on Arabic content
        };

        if (process.env.GOOGLE_BOOKS_API_KEY) {
            params.key = process.env.GOOGLE_BOOKS_API_KEY;
        }

        const response = await axios.get(GOOGLE_BOOKS_API_URL, { params });
        return response.data.items || [];
    } catch (error) {
        console.error('Google Books API Error:', error.message);
        // Fallback to Mock Data
        return [
            {
                id: '1',
                volumeInfo: {
                    title: 'كتاب تجريبي (Mock)',
                    authors: ['مؤلف افتراضي'],
                    description: 'فشل الاتصال بـ Google Books API، هذا كتاب تجريبي للعرض.',
                    imageLinks: { thumbnail: 'https://via.placeholder.com/128x192' },
                    categories: ['تجربة'],
                    publishedDate: '2024'
                }
            },
            {
                id: '2',
                volumeInfo: {
                    title: 'قوة العادات',
                    authors: ['تشارلز دويج'],
                    description: 'كتاب رائع عن تغيير العادات.',
                    imageLinks: { thumbnail: 'https://via.placeholder.com/128x192' },
                    categories: ['تطوير ذات'],
                    publishedDate: '2012'
                }
            }
        ];
    }
};

const getBookById = async (id) => {
    try {
        const params = {};
        if (process.env.GOOGLE_BOOKS_API_KEY) {
            params.key = process.env.GOOGLE_BOOKS_API_KEY;
        }

        const response = await axios.get(`${GOOGLE_BOOKS_API_URL}/${id}`, { params });
        return response.data;
    } catch (error) {
        console.error('Google Books API Error:', error.message);
        return null;
    }
};

module.exports = { searchBooks, getBookById };
