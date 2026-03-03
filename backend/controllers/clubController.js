let clubs = [
    { _id: '1', name: 'Coding Club', description: 'A community for developers, competitive programmers, and tech enthusiasts.', membersCount: 142, communityLinks: { whatsapp: '#' }, createdAt: new Date() },
    { _id: '2', name: 'Film & Photography', description: 'Capture moments and create magic. For all aspiring filmmakers and photographers.', membersCount: 89, communityLinks: { whatsapp: '#' }, createdAt: new Date() },
    { _id: '3', name: 'Debate Society', description: 'Speak your mind, argue with logic. Weekly sessions and mock MUNs.', membersCount: 56, communityLinks: { whatsapp: '#' }, createdAt: new Date() }
];

const generateId = () => Math.random().toString(36).substr(2, 9);

exports.getClubs = async (req, res) => {
    try {
        const sortedClubs = [...clubs].sort((a, b) => a.name.localeCompare(b.name));
        res.json(sortedClubs);
    } catch (err) {
        res.status(500).send('Server error');
    }
};

exports.createClub = async (req, res) => {
    try {
        const newClub = {
            _id: generateId(),
            ...req.body,
            membersCount: 0,
            createdAt: new Date()
        };
        clubs.push(newClub);
        res.json(newClub);
    } catch (err) {
        res.status(500).send('Server error');
    }
};
