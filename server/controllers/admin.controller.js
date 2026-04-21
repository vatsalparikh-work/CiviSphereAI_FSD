const User = require('../models/User');
const { Badge, AuditLog, FraudReport, Notification } = require('../models/Supporting');
const Resource = require('../models/Resource');
const Donation = require('../models/Donation');
const Request = require('../models/Request');

// Admin Controllers
exports.getDashboardStats = async (req, res) => {
  try {
    const [users, resources, donations, requests, activeDisasters] = await Promise.all([
      User.countDocuments(), Resource.countDocuments(), Donation.countDocuments(),
      Request.countDocuments(), require('../models/DisasterEvent').countDocuments({ status: { $in: ['declared', 'active', 'responding'] } }),
    ]);
    const roleCounts = await User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]);
    const recentUsers = await User.find().sort('-createdAt').limit(5).select('name email role createdAt');
    
    res.json({ users, resources, donations, requests, activeDisasters, roleCounts, recentUsers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.banUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isBanned: true, banReason: req.body.reason }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found.' });
    await AuditLog.create({ user: req.user._id, action: 'ban_user', module: 'admin', details: { bannedUser: user._id, reason: req.body.reason } });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.unbanUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { isBanned: false, banReason: null }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found.' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAuditLogs = async (req, res) => {
  try {
    const { page = 1, limit = 50, module, action } = req.query;
    const query = {};
    if (module) query.module = module;
    if (action) query.action = action;
    const logs = await AuditLog.find(query).populate('user', 'name email').skip((page - 1) * limit).limit(parseInt(limit)).sort('-createdAt');
    const total = await AuditLog.countDocuments(query);
    res.json({ logs, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getFraudReports = async (req, res) => {
  try {
    const { status = 'pending' } = req.query;
    const reports = await FraudReport.find({ status }).populate('reporter', 'name email').populate('reported', 'name email trustScore').sort('-createdAt');
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.resolveFraudReport = async (req, res) => {
  try {
    const report = await FraudReport.findByIdAndUpdate(req.params.id, { status: req.body.status, resolution: req.body.resolution, resolvedBy: req.user._id, resolvedAt: new Date() }, { new: true });
    if (!report) return res.status(404).json({ message: 'Report not found.' });
    if (req.body.status === 'confirmed') {
      await User.findByIdAndUpdate(report.reported, { $inc: { trustScore: -20 } });
    }
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createFraudReport = async (req, res) => {
  try {
    const report = await FraudReport.create({ ...req.body, reporter: req.user._id });
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Gamification Controllers
exports.getBadges = async (req, res) => {
  try {
    const badges = await Badge.find().sort('category');
    res.json(badges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const { type = 'points', limit = 20 } = req.query;
    const sortField = type === 'donations' ? 'donationCount' : type === 'volunteer' ? 'volunteerHours' : 'points';
    const leaders = await User.find({ isBanned: false }).select('name avatar points donationCount helpCount volunteerHours level currentStreak location').sort(`-${sortField}`).limit(parseInt(limit));
    res.json(leaders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort('-createdAt').limit(50);
    const unread = await Notification.countDocuments({ user: req.user._id, isRead: false });
    res.json({ notifications, unread });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markNotificationRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
    res.json({ message: 'Marked as read.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
