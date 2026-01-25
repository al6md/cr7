const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // In real app, hash this!
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
    readHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
    interests: [String]
});

module.exports = mongoose.model('User', UserSchema);
