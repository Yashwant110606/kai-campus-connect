const { users } = require('./authController');
const { getRawEvents } = require('./eventController');
const { getRawClubs } = require('./clubController');

// Some static mock data for things we don't fully track like generic views/referrals
let analyticsData = {
    views: 1205,
    referrals: 115,
};

exports.getAnalytics = async (req, res) => {
    try {
        const events = getRawEvents();
        const clubs = getRawClubs();

        // Calculate dynamic real-time stats
        const realData = {
            eventsPosted: events.length,
            registrationsReceived: analyticsData.views, // Just using Mock property for now as we don't track per-event registrations deeply
            communityMembersJoined: clubs.reduce((acc, club) => acc + (club.membersCount || 0), 0),
            views: analyticsData.views,
            referrals: analyticsData.referrals,
        };

        res.json(realData);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.incrementMetric = async (req, res) => {
    try {
        const { metric } = req.body;
        if (analyticsData[metric] !== undefined) {
            analyticsData[metric] += 1;
        }
        res.json(analyticsData);
    } catch (err) {
        res.status(500).send('Server error');
    }
};
