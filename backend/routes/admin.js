const express = require('express');
const {
  getDashboardStats,
  getUsers,
  getUser,
  verifyUser,
  suspendUser,
  deleteUser,
  getJobs,
  approveJob,
  rejectJob,
  getCourses,
  approveCourse,
  getMentors,
  approveMentor,
  getCommunityReports,
  moderateContent,
  getPayments,
  processRefund,
  generateReport
} = require('../controllers/admin');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes are protected and require admin role
router.use(protect);
router.use(authorize('admin'));

// Dashboard
router.get('/dashboard', getDashboardStats);

// User Management
router.get('/users', getUsers);
router.get('/users/:id', getUser);
router.put('/users/:id/verify', verifyUser);
router.put('/users/:id/suspend', suspendUser);
router.delete('/users/:id', deleteUser);

// Job Management
router.get('/jobs', getJobs);
router.put('/jobs/:id/approve', approveJob);
router.put('/jobs/:id/reject', rejectJob);

// Course Management
router.get('/courses', getCourses);
router.put('/courses/:id/approve', approveCourse);

// Mentor Management
router.get('/mentors', getMentors);
router.put('/mentors/:id/approve', approveMentor);

// Community Management
router.get('/community/reports', getCommunityReports);
router.put('/community/:id/moderate', moderateContent);

// Payment Management
router.get('/payments', getPayments);
router.post('/payments/:id/refund', processRefund);

// Reports
router.get('/reports/:type', generateReport);

module.exports = router;