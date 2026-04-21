const router = require('express').Router();
const { chatbot, getDemandForecast, getRouteOptimization, getHotspots, getSDGContribution, getFraudAnalysis, getSeasonalAnalytics } = require('../controllers/ai.controller');
const { auth } = require('../middleware/auth');

router.post('/chatbot', auth, chatbot);
router.get('/forecast', auth, getDemandForecast);
router.get('/route', auth, getRouteOptimization);
router.get('/hotspots', auth, getHotspots);
router.get('/sdg', auth, getSDGContribution);
router.get('/fraud/:userId', auth, getFraudAnalysis);
router.get('/seasonal', auth, getSeasonalAnalytics);

module.exports = router;
