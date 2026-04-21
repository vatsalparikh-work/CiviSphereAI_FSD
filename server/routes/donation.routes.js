const router = require('express').Router();
const { createDonation, getDonations, getMyDonations, updateDonationStatus, getDonationStats } = require('../controllers/donation.controller');
const { auth } = require('../middleware/auth');

router.get('/stats', auth, getDonationStats);
router.get('/', getDonations);
router.get('/my', auth, getMyDonations);
router.post('/', auth, createDonation);
router.put('/:id/status', auth, updateDonationStatus);

module.exports = router;
