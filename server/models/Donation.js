const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  resource: { type: mongoose.Schema.Types.ObjectId, ref: 'Resource', required: true },
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  request: { type: mongoose.Schema.Types.ObjectId, ref: 'Request' },
  volunteer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'picked_up', 'in_transit', 'delivered', 'confirmed', 'cancelled'],
    default: 'pending',
  },
  pickupSchedule: {
    date: { type: Date },
    timeSlot: { type: String },
    address: { type: String },
    contactPhone: { type: String },
  },
  deliveryDetails: {
    estimatedTime: { type: Date },
    actualTime: { type: Date },
    proof: { type: String },
  },
  rating: { donor: { type: Number }, recipient: { type: Number } },
  feedback: { donor: { type: String }, recipient: { type: String } },
  carbonSaved: { type: Number, default: 0 },
  impactMetrics: {
    peopleHelped: { type: Number, default: 1 },
    wasteReduced: { type: Number, default: 0 },
    sdgGoals: [{ type: Number }],
  },
  campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign' },
  isAnonymous: { type: Boolean, default: false },
}, { timestamps: true });

donationSchema.index({ donor: 1, status: 1 });
donationSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Donation', donationSchema);
