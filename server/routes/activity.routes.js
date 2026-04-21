const express = require('express');
const router = express.Router();
const { getActivities, createActivity } = require('../controllers/activity.controller');
const { auth } = require('../middleware/auth');

router.get('/', getActivities);
router.post('/', auth, createActivity);

module.exports = router;
