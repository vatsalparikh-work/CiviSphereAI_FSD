const router = require('express').Router();
const { createRequest, getRequests, getMyRequests, matchRequest, fulfillRequest } = require('../controllers/request.controller');
const { auth } = require('../middleware/auth');

router.get('/', getRequests);
router.get('/my', auth, getMyRequests);
router.post('/', auth, createRequest);
router.get('/:id/match', auth, matchRequest);
router.put('/:id/fulfill', auth, fulfillRequest);

module.exports = router;
