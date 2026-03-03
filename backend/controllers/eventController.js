const { users } = require('./authController');

// In-memory array for Events
let events = [
    { _id: '1', title: 'Tech Symposium 2026', description: 'Tech events', date: '2026-03-10', time: '10:00 AM', venue: 'Main Auditorium', category: 'Tech', createdBy: { _id: 'admin1', fullName: 'Jane Doe', role: 'Campus Captain' }, createdAt: new Date() },
    { _id: '2', title: 'Fresher Mixer Party', description: 'Social', date: '2026-03-05', time: '06:00 PM', venue: 'Student Center', category: 'Social', createdBy: { _id: 'admin2', fullName: 'Campus Captain', role: 'Campus Captain' }, createdAt: new Date() }
];

const generateId = () => Math.random().toString(36).substr(2, 9);

exports.getEvents = async (req, res) => {
    try {
        // Return sorted descending
        const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
        res.json(sortedEvents);
    } catch (err) {
        res.status(500).send('Server error');
    }
};

exports.createEvent = async (req, res) => {
    try {
        // Find creator info from memory
        const creator = users.find(u => u.id === req.user.id) || { id: req.user.id, fullName: 'Unknown User' };

        const newEvent = {
            _id: generateId(),
            ...req.body,
            createdBy: creator,
            createdAt: new Date()
        };

        events.push(newEvent);
        res.json(newEvent);
    } catch (err) {
        res.status(500).send('Server error');
    }
};
