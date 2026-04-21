const Donation = require('../models/Donation');
const User = require('../models/User');
const Resource = require('../models/Resource');
const { estimateSDGContribution, estimateCarbonSavings } = require('../ai/hotspotPredictor');

exports.createDonation = async (req, res) => {
  try {
    const data = { ...req.body, donor: req.user._id };
    const resource = await Resource.findById(data.resource);
    if (!resource) return res.status(404).json({ message: 'Resource not found.' });

    data.carbonSaved = estimateCarbonSavings(resource.category, resource.quantity);
    data.impactMetrics = {
      peopleHelped: data.recipientCount || 1,
      wasteReduced: data.carbonSaved,
      sdgGoals: estimateSDGContribution({ category: resource.category, quantity: resource.quantity }).map(s => s.goal),
    };

    const donation = await Donation.create(data);

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { donationCount: 1, points: 50 },
      lastDonationDate: new Date(),
    });

    await Resource.findByIdAndUpdate(data.resource, { status: 'donated' });

    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDonations = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;

    const donations = await Donation.find(query)
      .populate('donor', 'name avatar')
      .populate('recipient', 'name avatar')
      .populate('resource', 'title category images')
      .skip((page - 1) * limit).limit(parseInt(limit)).sort('-createdAt');
    const total = await Donation.countDocuments(query);

    res.json({ donations, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user._id })
      .populate('resource', 'title category images')
      .populate('recipient', 'name avatar')
      .sort('-createdAt');
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDonationStatus = async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!donation) return res.status(404).json({ message: 'Donation not found.' });

    if (req.body.status === 'confirmed') {
      await User.findByIdAndUpdate(donation.donor, { $inc: { helpCount: 1, points: 100 } });
    }

    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDonationStats = async (req, res) => {
  try {
    const totalDonations = await Donation.countDocuments({ status: 'confirmed' });
    const pipeline = await Donation.aggregate([
      { $match: { status: 'confirmed' } },
      { $group: { _id: null, totalCarbon: { $sum: '$carbonSaved' }, totalHelped: { $sum: '$impactMetrics.peopleHelped' }, totalWaste: { $sum: '$impactMetrics.wasteReduced' } } },
    ]);

    const monthlyTrend = await Donation.aggregate([
      { $match: { status: 'confirmed' } },
      { $group: { _id: { $month: '$createdAt' }, count: { $sum: 1 }, carbon: { $sum: '$carbonSaved' } } },
      { $sort: { '_id': 1 } },
    ]);

    const categoryBreakdown = await Donation.aggregate([
      { $lookup: { from: 'resources', localField: 'resource', foreignField: '_id', as: 'resourceData' } },
      { $unwind: { path: '$resourceData', preserveNullAndEmptyArrays: true } },
      { $group: { _id: '$resourceData.category', count: { $sum: 1 } } },
    ]);

    res.json({
      totalDonations,
      totalCarbon: pipeline[0]?.totalCarbon || 0,
      totalHelped: pipeline[0]?.totalHelped || 0,
      totalWaste: pipeline[0]?.totalWaste || 0,
      monthlyTrend,
      categoryBreakdown,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
