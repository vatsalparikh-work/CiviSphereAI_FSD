const router = require('express').Router();
const { getDashboardStats, banUser, unbanUser, getAuditLogs, getFraudReports, resolveFraudReport, createFraudReport, getBadges, getLeaderboard, getNotifications, markNotificationRead } = require('../controllers/admin.controller');
const { auth, roleGuard } = require('../middleware/auth');

// Admin
router.get('/stats', auth, roleGuard('admin', 'superadmin'), getDashboardStats);
router.put('/ban/:id', auth, roleGuard('admin', 'superadmin'), banUser);
router.put('/unban/:id', auth, roleGuard('admin', 'superadmin'), unbanUser);
router.get('/audit-logs', auth, roleGuard('admin', 'superadmin'), getAuditLogs);
router.get('/fraud-reports', auth, roleGuard('admin', 'superadmin'), getFraudReports);
router.put('/fraud-reports/:id', auth, roleGuard('admin', 'superadmin'), resolveFraudReport);
router.post('/fraud-reports', auth, createFraudReport);

// Gamification
router.get('/badges', getBadges);
router.get('/leaderboard', getLeaderboard);

// Notifications
router.get('/notifications', auth, getNotifications);
router.put('/notifications/:id/read', auth, markNotificationRead);

module.exports = router;
