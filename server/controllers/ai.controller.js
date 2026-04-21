const { processMessage } = require('../ai/chatbot');
const { forecastDemand, analyzeSeasonalDemand } = require('../ai/demandForecaster');
const { optimizeRoute } = require('../ai/routeOptimizer');
const { predictHotspots, estimateSDGContribution } = require('../ai/hotspotPredictor');
const { analyzeFraudRisk } = require('../ai/fraudDetector');
const { matchDonorToRequest } = require('../ai/matchingEngine');
const Resource = require('../models/Resource');
const Request = require('../models/Request');
const Donation = require('../models/Donation');
const User = require('../models/User');

exports.chatbot = async (req, res) => {
  try {
    const { message } = req.body;
    const result = processMessage(message);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDemandForecast = async (req, res) => {
  try {
    const { category, days = 30 } = req.query;
    const query = category ? { category } : {};
    const donations = await Donation.aggregate([
      { $match: query },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { '_id': 1 } },
    ]);
    const result = forecastDemand(donations.map(d => ({ date: d._id, count: d.count })), parseInt(days));
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRouteOptimization = async (req, res) => {
  try {
    const { startLat, startLng } = req.query;
    const pending = await Donation.find({ status: 'accepted', volunteer: req.user._id })
      .populate('resource', 'title location')
      .populate('recipient', 'name location');
    
    const destinations = pending.map(d => ({
      id: d._id,
      title: d.resource?.title || 'Pickup',
      coordinates: d.resource?.location?.coordinates || [0, 0],
      urgency: 'medium',
    }));

    const result = optimizeRoute([parseFloat(startLng) || 0, parseFloat(startLat) || 0], destinations);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getHotspots = async (req, res) => {
  try {
    const requests = await Request.find({ status: 'open' });
    const dataPoints = requests.filter(r => r.location?.coordinates?.length === 2).map(r => ({
      lat: r.location.coordinates[1],
      lng: r.location.coordinates[0],
      urgency: r.urgency,
      category: r.category,
    }));
    const result = predictHotspots(dataPoints);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSDGContribution = async (req, res) => {
  try {
    const donations = await Donation.find({ status: 'confirmed' }).populate('resource');
    const sdgTotals = {};

    donations.forEach(d => {
      if (d.resource) {
        const contributions = estimateSDGContribution({ category: d.resource.category, quantity: d.resource.quantity });
        contributions.forEach(c => {
          sdgTotals[c.goal] = (sdgTotals[c.goal] || 0) + c.contribution;
        });
      }
    });

    const sdgData = Object.entries(sdgTotals).map(([goal, total]) => ({ goal: parseInt(goal), name: getSDGName(parseInt(goal)), total: Math.round(total * 100) / 100 }));
    res.json(sdgData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFraudAnalysis = async (req, res) => {
  try {
    const userId = req.params.userId || req.user._id;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found.' });

    const requestsLastHour = await Request.countDocuments({ requester: userId, createdAt: { $gte: new Date(Date.now() - 3600000) } });
    const totalRequests = await Request.countDocuments({ requester: userId });
    const cancelledRequests = await Request.countDocuments({ requester: userId, status: 'cancelled' });

    const result = analyzeFraudRisk(user, { requestsLastHour, totalRequests, cancelledRequests, duplicateDescriptions: 0, highValueRequests: 0, locationVariance: 0 });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSeasonalAnalytics = async (req, res) => {
  try {
    const donations = await Donation.find({}).select('createdAt');
    const result = analyzeSeasonalDemand(donations.map(d => ({ date: d.createdAt })));
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSDGName = (goal) => {
  const names = { 1: 'No Poverty', 2: 'Zero Hunger', 3: 'Good Health', 4: 'Quality Education', 5: 'Gender Equality', 6: 'Clean Water', 7: 'Affordable Energy', 8: 'Decent Work', 9: 'Innovation', 10: 'Reduced Inequalities', 11: 'Sustainable Cities', 12: 'Responsible Consumption', 13: 'Climate Action', 14: 'Life Below Water', 15: 'Life on Land', 16: 'Peace & Justice', 17: 'Partnerships' };
  return names[goal] || `SDG ${goal}`;
};
