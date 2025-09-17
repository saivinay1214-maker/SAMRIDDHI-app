const express = require('express');
const { body } = require('express-validator');
const {
  getMentors,
  getMentor,
  becomeMentor,
  updateMentorProfile,
  bookSession,
  getMySessions,
  updateSessionStatus,
  submitFeedback,
  getAvailableSlots,
  updateAvailability
} = require('../controllers/mentors');
const { protect, requireVerification } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

// Public routes
router.get('/', getMentors);
router.get('/:id', getMentor);
router.get('/:id/availability', getAvailableSlots);

// Protected routes
router.use(protect);

// User routes
router.post('/become-mentor', requireVerification, upload.array('documents', 5), becomeMentor);
router.put('/profile', updateMentorProfile);
router.post('/:id/book', requireVerification, bookSession);
router.get('/sessions/me', getMySessions);
router.put('/sessions/:id/status', updateSessionStatus);
router.post('/sessions/:id/feedback', submitFeedback);
router.put('/availability', updateAvailability);

module.exports = router;