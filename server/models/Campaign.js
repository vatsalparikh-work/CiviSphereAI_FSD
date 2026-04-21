const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  organizerType: { type: String, enum: ['ngo', 'csr', 'admin', 'volunteer'], required: true },
  type: {
    type: String,
    enum: ['donation_drive', 'awareness', 'disaster_relief', 'skill_workshop', 'area_adoption', 'bulk_logistics'],
    default: 'donation_drive',
  },
  category: {
    type: String,
    enum: ['food', 'clothing', 'electronics', 'education', 'medical', 'multi'],
    default: 'multi',
  },
  targetArea: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
    radius: { type: Number, default: 5 },
    name: { type: String },
  },
  goals: {
    targetDonations: { type: Number, default: 100 },
    targetVolunteers: { type: Number, default: 10 },
    targetBeneficiaries: { type: Number, default: 50 },
  },
  progress: {
    donations: { type: Number, default: 0 },
    volunteers: { type: Number, default: 0 },
    beneficiaries: { type: Number, default: 0 },
    funds: { type: Number, default: 0 },
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'paused', 'completed', 'cancelled'],
    default: 'draft',
  },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  volunteers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  partners: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  donations: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Donation' }],
  images: [{ type: String }],
  sdgGoals: [{ type: Number }],
  impactReport: {
    carbonSaved: { type: Number, default: 0 },
    wasteReduced: { type: Number, default: 0 },
    peopleHelped: { type: Number, default: 0 },
  },
  budget: { allocated: { type: Number, default: 0 }, spent: { type: Number, default: 0 } },
}, { timestamps: true });

campaignSchema.index({ 'targetArea': '2dsphere' });

module.exports = mongoose.model('Campaign', campaignSchema);
