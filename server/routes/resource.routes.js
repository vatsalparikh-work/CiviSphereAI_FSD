const router = require('express').Router();
const { createResource, getResources, getResource, updateResource, deleteResource, getMyResources } = require('../controllers/resource.controller');
const { auth } = require('../middleware/auth');

router.get('/', getResources);
router.get('/my', auth, getMyResources);
router.get('/:id', getResource);
router.post('/', auth, createResource);
router.put('/:id', auth, updateResource);
router.delete('/:id', auth, deleteResource);

module.exports = router;
