const router = require('express').Router();
const { createCampaign, getCampaigns, joinCampaign, updateCampaign, declareEmergency, getDisasterEvents, updateDisasterEvent, volunteerForDisaster } = require('../controllers/campaign.controller');
const { auth, roleGuard } = require('../middleware/auth');

// Campaigns
router.get('/campaigns', getCampaigns);
router.post('/campaigns', auth, roleGuard('ngo', 'csr', 'admin', 'superadmin'), createCampaign);
router.put('/campaigns/:id', auth, updateCampaign);
router.post('/campaigns/:id/join', auth, joinCampaign);

// Disasters
router.get('/disasters', getDisasterEvents);
router.post('/disasters', auth, roleGuard('ngo', 'admin', 'superadmin', 'csr'), declareEmergency);
router.put('/disasters/:id', auth, roleGuard('admin', 'superadmin', 'ngo'), updateDisasterEvent);
router.post('/disasters/:id/volunteer', auth, volunteerForDisaster);

module.exports = router;
