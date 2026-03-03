const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const clubController = require('../controllers/clubController');

router.get('/', clubController.getClubs);
// Protect the create route
router.post('/', auth, clubController.createClub);

module.exports = router;
