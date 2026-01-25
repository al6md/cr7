const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection (Mocked if no URI)
if (process.env.MONGO_URI) {
    mongoose.connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log('MongoDB Connection Error:', err));
} else {
    console.log('No MONGO_URI provided. Running in Skeleton Mode (Mock DB).');
}

// Routes
const bookRoutes = require('./routes/books');
const recommendationRoutes = require('./routes/recommendations');
const authRoutes = require('./routes/auth');

app.use('/api/books', bookRoutes);
app.use('/api/recommend', recommendationRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Lub Book Recommender API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
