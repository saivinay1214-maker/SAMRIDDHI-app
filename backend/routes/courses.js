const express = require('express');
const { body } = require('express-validator');
const {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  enrollInCourse,
  getMyCourses,
  updateProgress,
  submitQuiz,
  submitAssignment,
  rateCourse,
  getCertificate
} = require('../controllers/courses');
const { protect, authorize, requireVerification } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

// Public routes
router.get('/', getCourses);
router.get('/:id', getCourse);

// Protected routes
router.use(protect);

// User routes
router.post('/:id/enroll', requireVerification, enrollInCourse);
router.get('/enrolled/me', getMyCourses);
router.put('/progress/:enrollmentId', updateProgress);
router.post('/quiz/:enrollmentId/submit', submitQuiz);
router.post('/assignment/:enrollmentId/submit', upload.single('assignment'), submitAssignment);
router.post('/:id/rate', rateCourse);
router.get('/certificate/:enrollmentId', getCertificate);

// Admin routes
router.post('/', authorize('admin'), createCourse);
router.put('/:id', authorize('admin'), updateCourse);
router.delete('/:id', authorize('admin'), deleteCourse);

module.exports = router;