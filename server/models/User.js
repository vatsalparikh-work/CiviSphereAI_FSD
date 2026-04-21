const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  role: {
    type: String,
    enum: ['resident', 'volunteer', 'ngo', 'csr', 'admin', 'superadmin'],
    default: 'resident',
  },
  avatar: { type: String, default: '' },
  phone: { type: String, default: '' },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] },
    address: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    pincode: { type: String, default: '' },
  },
  trustScore: { type: Number, default: 50, min: 0, max: 100 },
  badges: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Badge' }],
  donationCount: { type: Number, default: 0 },
  helpCount: { type: Number, default: 0 },
  volunteerHours: { type: Number, default: 0 },
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastDonationDate: { type: Date },
  points: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  skills: [{ type: String }],
  bio: { type: String, default: '' },
  organization: { type: String, default: '' },
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  isBanned: { type: Boolean, default: false },
  banReason: { type: String },
  otp: { type: String },
  otpExpiry: { type: Date },
  privacySettings: {
    showLocation: { type: Boolean, default: true },
    showPhone: { type: Boolean, default: false },
    showEmail: { type: Boolean, default: true },
  },
  notifications: {
    email: { type: Boolean, default: true },
    push: { type: Boolean, default: true },
    sms: { type: Boolean, default: false },
  },
}, { timestamps: true });

userSchema.index({ 'location': '2dsphere' });

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  delete obj.otp;
  delete obj.otpExpiry;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
