const Campaign = require('../models/Campaign');
const DisasterEvent = require('../models/DisasterEvent');
const User = require('../models/User');

// Campaign Controllers
exports.createCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.create({ ...req.body, organizer: req.user._id, organizerType: req.user.role });
    res.status(201).json(campaign);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCampaigns = async (req, res) => {
  try {
    const { status, type, page = 1, limit = 10 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (type) query.type = type;
    const campaigns = await Campaign.find(query).populate('organizer', 'name avatar organization').skip((page - 1) * limit).limit(parseInt(limit)).sort('-createdAt');
    const total = await Campaign.countDocuments(query);
    res.json({ campaigns, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.joinCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(req.params.id, { $addToSet: { volunteers: req.user._id }, $inc: { 'progress.volunteers': 1 } }, { new: true });
    if (!campaign) return res.status(404).json({ message: 'Campaign not found.' });
    res.json(campaign);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCampaign = async (req, res) => {
  try {
    const campaign = await Campaign.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!campaign) return res.status(404).json({ message: 'Campaign not found.' });
    res.json(campaign);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Disaster Controllers
exports.declareEmergency = async (req, res) => {
  try {
    const data = { ...req.body, reportedBy: req.user._id, status: 'declared' };
    
    // Seed proper categories if none provided
    if (!data.resourcesNeeded || data.resourcesNeeded.length === 0) {
       data.resourcesNeeded = [
         { category: 'food', quantity: Math.max(100, Math.floor((data.affectedPeople || 50) * 0.5)), urgency: 'critical', fulfilled: 0 },
         { category: 'medical', quantity: Math.max(50, Math.floor((data.affectedPeople || 50) * 0.2)), urgency: 'high', fulfilled: 0 },
         { category: 'clothing', quantity: Math.max(50, Math.floor((data.affectedPeople || 50) * 0.3)), urgency: 'medium', fulfilled: 0 },
       ];
    }
    
    const event = await DisasterEvent.create(data);
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDisasterEvents = async (req, res) => {
  try {
    const { status, type } = req.query;
    const query = {};
    if (status) query.status = status;
    if (type) query.type = type;
    const events = await DisasterEvent.find(query).populate('reportedBy', 'name avatar').sort('-createdAt');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDisasterEvent = async (req, res) => {
  try {
    const event = await DisasterEvent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found.' });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.volunteerForDisaster = async (req, res) => {
  try {
    const event = await DisasterEvent.findByIdAndUpdate(req.params.id, { $addToSet: { volunteersAssigned: req.user._id } }, { new: true });
    if (!event) return res.status(404).json({ message: 'Event not found.' });
    await User.findByIdAndUpdate(req.user._id, { $inc: { volunteerHours: 4, points: 200 } });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
