const Resource = require('../models/Resource');
const { categorize, extractTags } = require('../ai/nlpCategorizer');
const { estimateCarbonSavings } = require('../ai/hotspotPredictor');

exports.createResource = async (req, res) => {
  try {
    const data = { ...req.body, owner: req.user._id };
    
    // AI auto-categorization
    if (!data.category || data.category === 'auto') {
      const result = categorize(`${data.title} ${data.description}`);
      data.category = result.category;
    }
    
    // Auto-extract tags
    data.tags = extractTags(`${data.title} ${data.description}`);
    data.carbonSaved = estimateCarbonSavings(data.category, data.quantity);
    
    const resource = await Resource.create(data);
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getResources = async (req, res) => {
  try {
    const { category, type, status, page = 1, limit = 20, search, lat, lng, radius = 10 } = req.query;
    const query = { status: status || 'available' };
    if (category) query.category = category;
    if (type) query.type = type;
    if (search) query.$text = { $search: search };

    if (lat && lng) {
      query.location = {
        $nearSphere: { $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] }, $maxDistance: parseFloat(radius) * 1000 },
      };
    }

    const resources = await Resource.find(query).populate('owner', 'name avatar trustScore location').skip((page - 1) * limit).limit(parseInt(limit)).sort('-createdAt');
    const total = await Resource.countDocuments(query);

    res.json({ resources, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id).populate('owner', 'name avatar trustScore location phone');
    if (!resource) return res.status(404).json({ message: 'Resource not found.' });
    resource.views += 1;
    await resource.save();
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateResource = async (req, res) => {
  try {
    const resource = await Resource.findOneAndUpdate({ _id: req.params.id, owner: req.user._id }, req.body, { new: true });
    if (!resource) return res.status(404).json({ message: 'Resource not found or unauthorized.' });
    res.json(resource);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!resource) return res.status(404).json({ message: 'Resource not found or unauthorized.' });
    res.json({ message: 'Resource deleted.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyResources = async (req, res) => {
  try {
    const resources = await Resource.find({ owner: req.user._id }).sort('-createdAt');
    res.json(resources);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
