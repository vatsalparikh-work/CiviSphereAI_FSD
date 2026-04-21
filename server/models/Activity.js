const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  actionType: {
    type: String,
    required: true,
    enum: ['donated', 'requested', 'fulfilled', 'volunteer_joined', 'ngo_pickup', 'disaster_supply'],
  },
  resourceName: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  locality: {
    type: String,
    required: true,
  },
  trustPointsAdded: {
    type: Number,
    default: 0,
  },
  receiptId: {
    type: String,
  },
  statusChange: {
    type: String,
  },
  icon: {
    type: String,
    default: '🔄',
  },
  color: {
    type: String,
    default: 'primary',
  }
}, { timestamps: true });

// Index for fast sorting by newest
activitySchema.index({ createdAt: -1 });

module.exports = mongoose.model('Activity', activitySchema);
