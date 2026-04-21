const Activity = require('../models/Activity');

// @desc    Get all activities (latest first)
// @route   GET /api/activities
// @access  Public
const getActivities = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const activities = await Activity.find()
      .populate('user', 'name role')
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json(activities);
  } catch (error) {
    console.error('Error fetching activities:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a new activity trace
// @route   POST /api/activities
// @access  Private
const createActivity = async (req, res) => {
  try {
    const { actionType, resourceName, locality, trustPointsAdded, receiptId, statusChange, icon, color } = req.body;

    const newActivity = new Activity({
      actionType,
      resourceName,
      user: req.user._id,
      locality,
      trustPointsAdded,
      receiptId,
      statusChange,
      icon,
      color
    });

    await newActivity.save();
    
    // Broadcast via socket if available
    const { getIO } = require('../config/socket');
    try {
      const io = getIO();
      // Populate user completely before broadcasting
      const populatedActivity = await Activity.findById(newActivity._id).populate('user', 'name role');
      io.emit('new_activity', populatedActivity);
    } catch (socketErr) {
      console.warn('Socket emit failed:', socketErr.message);
    }

    res.status(201).json(newActivity);
  } catch (error) {
    console.error('Error creating activity:', error.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getActivities,
  createActivity
};
