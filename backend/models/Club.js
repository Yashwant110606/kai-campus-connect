const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    communityLinks: {
        whatsapp: { type: String },
        telegram: { type: String },
        discord: { type: String }
    },
    membersCount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Club', clubSchema);
