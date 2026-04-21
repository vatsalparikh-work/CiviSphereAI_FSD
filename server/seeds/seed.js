require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Resource = require('../models/Resource');
const Request = require('../models/Request');
const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');
const DisasterEvent = require('../models/DisasterEvent');
const { Badge, AuditLog, Notification } = require('../models/Supporting');

const MUMBAI_CENTER = [72.8777, 19.0760];
const randomOffset = () => (Math.random() - 0.5) * 0.15;
const randomCoord = () => [MUMBAI_CENTER[0] + randomOffset(), MUMBAI_CENTER[1] + randomOffset()];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('🗃️ Connected to MongoDB');

    // Clear existing data
    await Promise.all([User.deleteMany(), Resource.deleteMany(), Request.deleteMany(), Donation.deleteMany(), Campaign.deleteMany(), DisasterEvent.deleteMany(), Badge.deleteMany(), AuditLog.deleteMany(), Notification.deleteMany()]);
    console.log('🧹 Cleared existing data');

    // Create Badges
    const badges = await Badge.create([
      { name: 'First Donation', description: 'Made your first donation', icon: '🎁', category: 'donation', criteria: { type: 'donationCount', threshold: 1 }, points: 50, rarity: 'common' },
      { name: 'Helping Hand', description: 'Donated 10 items', icon: '🤝', category: 'donation', criteria: { type: 'donationCount', threshold: 10 }, points: 200, rarity: 'rare' },
      { name: 'Community Hero', description: 'Helped 50 people', icon: '🦸', category: 'impact', criteria: { type: 'helpCount', threshold: 50 }, points: 500, rarity: 'epic' },
      { name: 'Eco Warrior', description: 'Saved 100kg carbon', icon: '🌿', category: 'impact', criteria: { type: 'carbonSaved', threshold: 100 }, points: 300, rarity: 'rare' },
      { name: 'Streak Master', description: '7-day donation streak', icon: '🔥', category: 'streak', criteria: { type: 'streak', threshold: 7 }, points: 150, rarity: 'rare' },
      { name: 'Volunteer Star', description: '50 volunteer hours', icon: '⭐', category: 'volunteer', criteria: { type: 'volunteerHours', threshold: 50 }, points: 400, rarity: 'epic' },
      { name: 'Legend', description: 'Reached level 10', icon: '👑', category: 'special', criteria: { type: 'level', threshold: 10 }, points: 1000, rarity: 'legendary' },
      { name: 'Disaster Responder', description: 'Volunteered in 3 disasters', icon: '🚨', category: 'special', criteria: { type: 'disasterResponse', threshold: 3 }, points: 600, rarity: 'epic' },
    ]);
    console.log(`✅ Created ${badges.length} badges`);

    // Create Users
    const hashedPassword = await bcrypt.hash('password123', 12);
    const users = await User.create([
      { name: 'Admin User', email: 'admin@community.org', password: hashedPassword, role: 'superadmin', phone: '9876543210', trustScore: 95, points: 5000, level: 10, donationCount: 150, helpCount: 500, volunteerHours: 200, currentStreak: 15, longestStreak: 30, badges: [badges[0]._id, badges[1]._id, badges[2]._id, badges[6]._id], location: { type: 'Point', coordinates: randomCoord(), address: 'Bandra West', city: 'Mumbai', state: 'Maharashtra', pincode: '400050' }, bio: 'Platform administrator', isVerified: true },
      { name: 'Priya Sharma', email: 'priya@example.com', password: hashedPassword, role: 'resident', phone: '9876543211', trustScore: 82, points: 1200, level: 5, donationCount: 25, helpCount: 40, currentStreak: 5, longestStreak: 12, badges: [badges[0]._id, badges[1]._id], location: { type: 'Point', coordinates: randomCoord(), address: 'Andheri East', city: 'Mumbai', state: 'Maharashtra', pincode: '400069' }, skills: ['cooking', 'tutoring'], bio: 'Passionate about helping neighbors', isVerified: true },
      { name: 'Rahul Patel', email: 'rahul@example.com', password: hashedPassword, role: 'volunteer', phone: '9876543212', trustScore: 88, points: 2500, level: 7, donationCount: 50, helpCount: 120, volunteerHours: 80, currentStreak: 8, longestStreak: 21, badges: [badges[0]._id, badges[1]._id, badges[4]._id, badges[5]._id], location: { type: 'Point', coordinates: randomCoord(), address: 'Dadar', city: 'Mumbai', state: 'Maharashtra', pincode: '400014' }, skills: ['driving', 'logistics', 'first aid'], bio: 'Full-time volunteer making a difference', isVerified: true },
      { name: 'HelpIndia Foundation', email: 'ngo@helpindia.org', password: hashedPassword, role: 'ngo', phone: '9876543213', trustScore: 92, points: 3500, level: 8, donationCount: 200, helpCount: 1000, volunteerHours: 500, badges: [badges[0]._id, badges[1]._id, badges[2]._id, badges[5]._id], organization: 'HelpIndia Foundation', location: { type: 'Point', coordinates: randomCoord(), address: 'Colaba', city: 'Mumbai', state: 'Maharashtra', pincode: '400005' }, bio: 'NGO focused on community welfare', isVerified: true },
      { name: 'TechCorp CSR', email: 'csr@techcorp.com', password: hashedPassword, role: 'csr', phone: '9876543214', trustScore: 90, points: 4000, level: 9, donationCount: 100, helpCount: 300, organization: 'TechCorp India', location: { type: 'Point', coordinates: randomCoord(), address: 'BKC', city: 'Mumbai', state: 'Maharashtra', pincode: '400051' }, bio: 'Leading CSR initiatives for sustainable development', isVerified: true },
      { name: 'Amita Desai', email: 'amita@example.com', password: hashedPassword, role: 'resident', phone: '9876543215', trustScore: 70, points: 600, level: 3, donationCount: 8, helpCount: 15, location: { type: 'Point', coordinates: randomCoord(), address: 'Borivali', city: 'Mumbai', state: 'Maharashtra', pincode: '400092' }, skills: ['teaching', 'sewing'], bio: 'Homemaker with a big heart', isVerified: true },
      { name: 'Vikram Singh', email: 'vikram@example.com', password: hashedPassword, role: 'volunteer', phone: '9876543216', trustScore: 85, points: 1800, level: 6, donationCount: 35, helpCount: 90, volunteerHours: 60, location: { type: 'Point', coordinates: randomCoord(), address: 'Thane', city: 'Mumbai', state: 'Maharashtra', pincode: '400601' }, skills: ['medical', 'counseling'], bio: 'Retired doctor volunteering for community health', isVerified: true },
      { name: 'Green Earth NGO', email: 'info@greenearth.org', password: hashedPassword, role: 'ngo', phone: '9876543217', trustScore: 91, points: 3000, level: 8, donationCount: 180, helpCount: 800, volunteerHours: 400, organization: 'Green Earth NGO', location: { type: 'Point', coordinates: randomCoord(), address: 'Worli', city: 'Mumbai', state: 'Maharashtra', pincode: '400018' }, bio: 'Environmental sustainability focused NGO', isVerified: true },
    ]);
    console.log(`✅ Created ${users.length} users`);

    // Create Resources
    const categories = ['food', 'clothing', 'electronics', 'furniture', 'books', 'medical', 'education', 'toys', 'tools'];
    const resourceData = [
      { title: 'Fresh Rice Bags (10kg)', description: 'Surplus rice bags from our kitchen, freshly packed. Enough for a family of 4 for a week.', category: 'food', type: 'donate', condition: 'new', quantity: 5, urgency: 'high' },
      { title: 'Winter Blankets', description: 'Warm woolen blankets in good condition, cleaned and ready for use.', category: 'clothing', type: 'donate', condition: 'good', quantity: 10, urgency: 'medium' },
      { title: 'Used Laptops for Students', description: 'Dell and HP laptops suitable for online education. All in working condition with fresh OS installed.', category: 'electronics', type: 'donate', condition: 'good', quantity: 3, urgency: 'medium' },
      { title: 'Study Table and Chair Set', description: 'Wooden study table with chair, perfect for a student. Minor scratches but sturdy.', category: 'furniture', type: 'donate', condition: 'fair', quantity: 2, urgency: 'low' },
      { title: 'NCERT Textbooks Class 10-12', description: 'Complete set of NCERT textbooks for classes 10, 11, and 12. Science stream.', category: 'books', type: 'donate', condition: 'good', quantity: 15, urgency: 'high' },
      { title: 'First Aid Medical Kit', description: 'Complete first aid kit with bandages, antiseptic, thermometer, and basic medicines.', category: 'medical', type: 'donate', condition: 'new', quantity: 4, urgency: 'critical' },
      { title: 'Sewing Machine (Singer)', description: 'Working Singer sewing machine available for lending. Great for skill development.', category: 'tools', type: 'lend', condition: 'good', quantity: 1, urgency: 'low' },
      { title: 'Kids Educational Toys', description: 'Puzzles, building blocks, and educational games suitable for ages 3-8.', category: 'toys', type: 'donate', condition: 'like_new', quantity: 8, urgency: 'low' },
      { title: 'Home Tutoring (Math/Science)', description: 'Free home tutoring for underprivileged students, covering math and science for classes 6-10.', category: 'education', type: 'service', condition: 'new', quantity: 1, urgency: 'medium' },
      { title: 'Cooking Gas Stove', description: 'Portable cooking gas stove with 2 burners. 1 year old, excellent condition.', category: 'tools', type: 'donate', condition: 'like_new', quantity: 1, urgency: 'medium' },
      { title: 'Canned Food Supplies', description: 'Assorted canned foods: dal, vegetables, and fruits. Long shelf life.', category: 'food', type: 'donate', condition: 'new', quantity: 20, urgency: 'high' },
      { title: 'School Uniforms (Various Sizes)', description: 'Gently used school uniforms in various sizes. Washed and ironed.', category: 'clothing', type: 'donate', condition: 'good', quantity: 12, urgency: 'medium' },
    ];

    const resources = await Resource.create(resourceData.map((r, i) => ({
      ...r,
      owner: users[i % users.length]._id,
      location: { type: 'Point', coordinates: randomCoord(), address: `Location ${i + 1}, Mumbai` },
      carbonSaved: Math.round(Math.random() * 50 + 5),
      sdgContribution: [1, 2, 12],
      tags: r.description.toLowerCase().split(' ').filter(w => w.length > 4).slice(0, 5),
      isVerified: true,
    })));
    console.log(`✅ Created ${resources.length} resources`);

    // Create Requests
    const requestData = [
      { title: 'Need Rice for Family', description: 'Family of 5 needs rice. Monthly income below 5000. Father lost job last month.', category: 'food', urgency: 'critical', familySize: 5, monthlyIncome: 5000 },
      { title: 'Winter Clothes for Children', description: 'Three school-going children need warm clothes for winter. Single mother household.', category: 'clothing', urgency: 'high', familySize: 4, monthlyIncome: 8000 },
      { title: 'Laptop for Online Classes', description: 'College student needs laptop for online classes. Cannot afford to buy. Engineering first year.', category: 'electronics', urgency: 'high', familySize: 3, monthlyIncome: 12000 },
      { title: 'Medical Supplies Needed', description: 'Elderly person needs regular medical supplies including BP monitor and glucose strips.', category: 'medical', urgency: 'critical', familySize: 2, monthlyIncome: 6000 },
      { title: 'Books for Board Exam Preparation', description: 'Bright student needs textbooks for class 12 board exam preparation. Science stream.', category: 'books', urgency: 'high', familySize: 4, monthlyIncome: 10000 },
      { title: 'Furniture for Study Room', description: 'Community study center needs tables and chairs for underprivileged students.', category: 'furniture', urgency: 'medium', familySize: 1, monthlyIncome: 0 },
      { title: 'Educational Toys for Orphanage', description: 'Local orphanage with 30 children needs educational toys and games.', category: 'toys', urgency: 'medium', familySize: 30, monthlyIncome: 0 },
      { title: 'Math Tutoring Help', description: 'Class 8 student struggling with math needs a tutor for weekend classes.', category: 'education', urgency: 'medium', familySize: 4, monthlyIncome: 15000 },
    ];

    const requests = await Request.create(requestData.map((r, i) => ({
      ...r,
      requester: users[(i + 1) % users.length]._id,
      location: { type: 'Point', coordinates: randomCoord(), address: `Area ${i + 1}, Mumbai` },
    })));
    console.log(`✅ Created ${requests.length} requests`);

    // Create Donations
    const donationStatuses = ['confirmed', 'confirmed', 'confirmed', 'delivered', 'in_transit', 'pending'];
    const donations = await Donation.create(resources.slice(0, 8).map((r, i) => ({
      resource: r._id,
      donor: r.owner,
      recipient: users[(i + 2) % users.length]._id,
      volunteer: users[2]._id,
      status: donationStatuses[i % donationStatuses.length],
      carbonSaved: r.carbonSaved,
      impactMetrics: { peopleHelped: Math.floor(Math.random() * 10) + 1, wasteReduced: Math.random() * 20, sdgGoals: [1, 2, 12] },
      pickupSchedule: { date: new Date(Date.now() + Math.random() * 7 * 86400000), timeSlot: '10:00 AM - 12:00 PM', address: r.location?.address },
    })));
    console.log(`✅ Created ${donations.length} donations`);

    // Create Campaigns
    const campaigns = await Campaign.create([
      {
        title: 'Mumbai Food Drive 2026', description: 'Citywide food collection drive to help families affected by rising food prices.',
        organizer: users[3]._id, organizerType: 'ngo', type: 'donation_drive', category: 'food',
        targetArea: { type: 'Point', coordinates: MUMBAI_CENTER, radius: 20, name: 'Greater Mumbai' },
        goals: { targetDonations: 500, targetVolunteers: 50, targetBeneficiaries: 200 },
        progress: { donations: 320, volunteers: 35, beneficiaries: 150, funds: 75000 },
        status: 'active', startDate: new Date('2026-03-01'), endDate: new Date('2026-05-30'),
        volunteers: [users[2]._id, users[6]._id], sdgGoals: [1, 2, 12],
        impactReport: { carbonSaved: 250, wasteReduced: 500, peopleHelped: 150 },
      },
      {
        title: 'Laptops for Education', description: 'Collecting used laptops and tablets for underprivileged students.',
        organizer: users[4]._id, organizerType: 'csr', type: 'donation_drive', category: 'electronics',
        targetArea: { type: 'Point', coordinates: randomCoord(), radius: 15, name: 'South Mumbai' },
        goals: { targetDonations: 100, targetVolunteers: 20, targetBeneficiaries: 100 },
        progress: { donations: 67, volunteers: 15, beneficiaries: 67, funds: 150000 },
        status: 'active', startDate: new Date('2026-02-15'), endDate: new Date('2026-06-15'),
        volunteers: [users[2]._id], sdgGoals: [4, 9, 10],
        impactReport: { carbonSaved: 500, wasteReduced: 200, peopleHelped: 67 },
      },
      {
        title: 'Clean Mumbai - Area Adoption', description: 'Adopt and maintain cleanliness in local neighborhoods through community participation.',
        organizer: users[7]._id, organizerType: 'ngo', type: 'area_adoption', category: 'multi',
        targetArea: { type: 'Point', coordinates: randomCoord(), radius: 5, name: 'Dadar-Parel' },
        goals: { targetDonations: 50, targetVolunteers: 100, targetBeneficiaries: 5000 },
        progress: { donations: 30, volunteers: 72, beneficiaries: 3500 },
        status: 'active', startDate: new Date('2026-01-01'), endDate: new Date('2026-12-31'),
        sdgGoals: [6, 11, 13],
        impactReport: { carbonSaved: 1200, wasteReduced: 3000, peopleHelped: 3500 },
      },
    ]);
    console.log(`✅ Created ${campaigns.length} campaigns`);

    // Create a Disaster Event
    const disaster = await DisasterEvent.create({
      title: 'Flooding in Western Suburbs', description: 'Heavy monsoon rains causing flooding in Andheri, Goregaon, and Malad areas.',
      type: 'flood', severity: 'high', status: 'responding',
      location: { type: 'Point', coordinates: randomCoord(), address: 'Western Suburbs, Mumbai', affectedRadius: 10 },
      reportedBy: users[0]._id, affectedPeople: 5000,
      resourcesNeeded: [
        { category: 'food', quantity: 1000, urgency: 'critical', fulfilled: 400 },
        { category: 'medical', quantity: 200, urgency: 'critical', fulfilled: 80 },
        { category: 'clothing', quantity: 500, urgency: 'high', fulfilled: 200 },
      ],
      volunteersAssigned: [users[2]._id, users[6]._id],
      ngosInvolved: [users[3]._id, users[7]._id],
      updates: [
        { message: 'Rescue operations underway in Andheri East', author: users[0]._id },
        { message: 'Food distribution started at 3 centers', author: users[3]._id },
        { message: '200 families relocated to safe shelters', author: users[2]._id },
      ],
    });
    console.log('✅ Created disaster event');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📧 Login credentials (all passwords: password123):');
    console.log('  Admin:     admin@community.org');
    console.log('  Resident:  priya@example.com');
    console.log('  Volunteer: rahul@example.com');
    console.log('  NGO:       ngo@helpindia.org');
    console.log('  CSR:       csr@techcorp.com');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seed();
