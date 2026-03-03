const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
    views: { type: Number, default: 0 },
    joins: { type: Number, default: 0 },
    registrations: { type: Number, default: 0 },
    referrals: { type: Number, default: 0 },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analytics', analyticsSchema);
