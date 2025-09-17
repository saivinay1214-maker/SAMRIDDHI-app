const express = require('express');
const { body } = require('express-validator');
const {
  getProfile,
  updateProfile,
  uploadProfilePicture,
  getStatistics,
  updatePreferences,
  deactivateAccount,
  deleteAccount
} = require('../controllers/user');
const { protect, requireVerification } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

// All routes are protected
router.use(protect);

// Validation rules
const updateProfileValidation = [
  body('name').optional().trim().isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('phone').optional().matches(/^[6-9]\d{9}$/).withMessage('Please provide a valid Indian phone number'),
  body('age').optional().isInt({ min: 18, max: 100 }).withMessage('Age must be between 18 and 100')
];

// Routes
router.get('/profile', getProfile);
router.put('/profile', updateProfileValidation, updateProfile);
router.post('/profile-picture', upload.single('profilePicture'), uploadProfilePicture);
router.get('/statistics', getStatistics);
router.put('/preferences', updatePreferences);
router.put('/deactivate', deactivateAccount);
router.delete('/delete', deleteAccount);

module.exports = router;