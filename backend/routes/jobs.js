const express = require('express');
const { body } = require('express-validator');
const {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
  searchJobs,
  getRecommendedJobs
} = require('../controllers/jobs');
const { protect, authorize, requireVerification } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getJobs);
router.get('/search', searchJobs);
router.get('/:id', getJob);

// Protected routes
router.use(protect);

// User routes
router.get('/recommended/me', requireVerification, getRecommendedJobs);
router.post('/:id/apply', requireVerification, applyForJob);
router.get('/applications/me', getMyApplications);

// Admin/Employer routes
router.post('/', authorize('admin'), createJob);
router.put('/:id', authorize('admin'), updateJob);
router.delete('/:id', authorize('admin'), deleteJob);
router.get('/:id/applications', authorize('admin'), getJobApplications);
router.put('/applications/:id/status', authorize('admin'), updateApplicationStatus);

module.exports = router;