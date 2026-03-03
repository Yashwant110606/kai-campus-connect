const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const eventController = require('../controllers/eventController');

router.get('/', eventController.getEvents);
// Protect the create route
router.post('/', auth, eventController.createEvent);

module.exports = router;
