const Request = require('../models/Request');
const Resource = require('../models/Resource');
const { matchDonorToRequest } = require('../ai/matchingEngine');
const { detectDuplicateRequest } = require('../ai/fraudDetector');
const { categorize } = require('../ai/nlpCategorizer');

exports.createRequest = async (req, res) => {
  try {
    const data = { ...req.body, requester: req.user._id };

    // AI auto-categorization
    if (!data.category || data.category === 'auto') {
      const result = categorize(`${data.title} ${data.description}`);
      data.category = result.category;
    }

    // Duplicate detection
    const existingRequests = await Request.find({ requester: req.user._id, status: 'open' });
    const dupCheck = detectDuplicateRequest(data, existingRequests);
    if (dupCheck.isDuplicate) {
      data.isDuplicate = true;
      data.duplicateOf = dupCheck.duplicates[0]?.request._id;
    }

    const request = await Request.create(data);

    // AI matching
    const availableResources = await Resource.find({ category: data.category, status: 'available' }).populate('owner', 'name trustScore location');
    const matches = matchDonorToRequest(availableResources, request);

    res.status(201).json({ request, matches, duplicateWarning: dupCheck.isDuplicate ? dupCheck.duplicates : null });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRequests = async (req, res) => {
  try {
    const { category, urgency, status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (category) query.category = category;
    if (urgency) query.urgency = urgency;
    if (status) query.status = status;

    const requests = await Request.find(query).populate('requester', 'name avatar trustScore location').skip((page - 1) * limit).limit(parseInt(limit)).sort('-createdAt');
    const total = await Request.countDocuments(query);

    res.json({ requests, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ requester: req.user._id }).populate('matchedResource matchedDonor').sort('-createdAt');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.matchRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found.' });

    const resources = await Resource.find({ category: request.category, status: 'available' }).populate('owner', 'name trustScore location');
    const matches = matchDonorToRequest(resources, request);

    res.json({ matches });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.fulfillRequest = async (req, res) => {
  try {
    const request = await Request.findByIdAndUpdate(req.params.id, {
      status: 'fulfilled',
      matchedResource: req.body.resourceId,
      matchedDonor: req.user._id,
      fulfilledAt: new Date(),
    }, { new: true });
    if (!request) return res.status(404).json({ message: 'Request not found.' });

    // Update resource status
    await Resource.findByIdAndUpdate(req.body.resourceId, { status: 'donated' });

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
