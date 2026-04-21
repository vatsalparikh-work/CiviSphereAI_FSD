const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { AuditLog } = require('../models/Supporting');

const generateToken = (user) => {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, phone, location } = req.body;
    let existing = await User.findOne({ email });
    
    // If exists and is verified, reject
    if (existing && existing.isVerified) {
       return res.status(400).json({ message: 'Email already registered and verified.' });
    }
    
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    let user;
    if (existing && !existing.isVerified) {
       existing.name = name;
       existing.password = password;
       existing.role = role || 'resident';
       existing.phone = phone;
       existing.location = location;
       existing.otp = otp;
       existing.otpExpiry = otpExpiry;
       await existing.save();
       user = existing;
    } else {
       user = await User.create({ 
         name, 
         email, 
         password, 
         role: role || 'resident', 
         phone, 
         location, 
         isVerified: false,
         otp,
         otpExpiry
       });
    }

    // In production: send OTP via email
    console.log(`[CiviSphere Auth] OTP for ${email}: ${otp}`);
    
    res.status(201).json({ message: 'Registration initiated. Please verify your email.', userId: user._id, otp: process.env.NODE_ENV === 'development' ? otp : undefined });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email, otp, otpExpiry: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ message: 'Invalid or expired OTP.' });

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    const token = generateToken(user);
    await AuditLog.create({ user: user._id, action: 'register_verified', module: 'auth', details: { role: user.role }, ipAddress: req.ip });

    res.json({ message: 'Email successfully verified.', token, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials.' });
    if (user.isBanned) return res.status(403).json({ message: 'Account has been banned.' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials.' });

    if (!user.isVerified) return res.status(403).json({ message: 'Please verify your email before logging in.', requireVerification: true });

    const token = generateToken(user);
    await AuditLog.create({ user: user._id, action: 'login', module: 'auth', ipAddress: req.ip });

    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('badges');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    delete updates.password;
    delete updates.role;
    delete updates.trustScore;
    delete updates.isBanned;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found.' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    // In production: send OTP via email/SMS
    console.log(`OTP for ${email}: ${otp}`);
    res.json({ message: 'OTP sent to email.', otp: process.env.NODE_ENV === 'development' ? otp : undefined });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const user = await User.findOne({ email, otp, otpExpiry: { $gt: Date.now() } });
    if (!user) return res.status(400).json({ message: 'Invalid or expired OTP.' });

    user.password = newPassword;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    res.json({ message: 'Password reset successfully.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { role, page = 1, limit = 20, search } = req.query;
    const query = {};
    if (role) query.role = role;
    if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];

    const users = await User.find(query).select('-password').skip((page - 1) * limit).limit(parseInt(limit)).sort('-createdAt');
    const total = await User.countDocuments(query);

    res.json({ users, total, pages: Math.ceil(total / limit), currentPage: parseInt(page) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
