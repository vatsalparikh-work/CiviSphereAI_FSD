const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, required: true },
  module: {
    type: String,
    enum: ['auth', 'resource', 'request', 'donation', 'campaign', 'disaster', 'admin', 'ai', 'gamification'],
    required: true,
  },
  details: { type: mongoose.Schema.Types.Mixed },
  ipAddress: { type: String },
  userAgent: { type: String },
  status: { type: String, enum: ['success', 'failure'], default: 'success' },
}, { timestamps: true });

auditLogSchema.index({ user: 1, createdAt: -1 });

const badgeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  category: {
    type: String,
    enum: ['donation', 'volunteer', 'streak', 'impact', 'community', 'special'],
  },
  criteria: {
    type: { type: String },
    threshold: { type: Number },
  },
  points: { type: Number, default: 10 },
  rarity: { type: String, enum: ['common', 'rare', 'epic', 'legendary'], default: 'common' },
}, { timestamps: true });

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: {
    type: String,
    enum: ['info', 'success', 'warning', 'error', 'donation', 'request', 'emergency', 'badge', 'campaign'],
  },
  link: { type: String },
  isRead: { type: Boolean, default: false },
  metadata: { type: mongoose.Schema.Types.Mixed },
}, { timestamps: true });

notificationSchema.index({ user: 1, isRead: 1, createdAt: -1 });

const fraudReportSchema = new mongoose.Schema({
  reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  reported: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: {
    type: String,
    enum: ['fake_listing', 'scam', 'duplicate_request', 'identity_fraud', 'abuse', 'other'],
    required: true,
  },
  description: { type: String, required: true },
  evidence: [{ type: String }],
  status: {
    type: String,
    enum: ['pending', 'investigating', 'confirmed', 'dismissed'],
    default: 'pending',
  },
  severity: { type: Number, default: 5, min: 1, max: 10 },
  aiScore: { type: Number, default: 0 },
  resolution: { type: String },
  resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  resolvedAt: { type: Date },
}, { timestamps: true });

const AuditLog = mongoose.model('AuditLog', auditLogSchema);
const Badge = mongoose.model('Badge', badgeSchema);
const Notification = mongoose.model('Notification', notificationSchema);
const FraudReport = mongoose.model('FraudReport', fraudReportSchema);

module.exports = { AuditLog, Badge, Notification, FraudReport };
