const { validationResult } = require('express-validator');
const User = require('../models/User');
const JobApplication = require('../models/JobApplication');
const CourseEnrollment = require('../models/CourseEnrollment');
const MentorshipSession = require('../models/MentorshipSession');
const { uploadToS3, deleteFromS3 } = require('../middleware/upload');

// @desc    Get user profile
// @route   GET /api/user/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        phone: user.phone,
        aadhaar: user.getMaskedAadhaar(),
        skills: user.skills,
        role: user.role,
        isVerified: user.isVerified,
        verificationStatus: user.verificationStatus,
        profilePicture: user.profilePicture,
        statistics: user.statistics,
        badges: user.badges,
        preferences: user.preferences,
        location: user.location,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/user/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, age, phone, skills, location } = req.body;

    const updateFields = {};
    if (name) updateFields.name = name;
    if (age) updateFields.age = age;
    if (phone) updateFields.phone = phone;
    if (skills) updateFields.skills = Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim());
    if (location) updateFields.location = location;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateFields,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        phone: user.phone,
        skills: user.skills,
        location: user.location,
        profilePicture: user.profilePicture
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Upload profile picture
// @route   POST /api/user/profile-picture
// @access  Private
exports.uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file'
      });
    }

    const user = await User.findById(req.user.id);

    // Delete old profile picture if exists
    if (user.profilePicture && user.profilePicture.url) {
      try {
        const key = user.profilePicture.url.split('/').pop();
        await deleteFromS3(`profile-pictures/${key}`);
      } catch (error) {
        console.log('Failed to delete old profile picture:', error);
      }
    }

    // Upload new profile picture
    const uploadResult = await uploadToS3(req.file, 'profile-pictures');

    user.profilePicture = {
      filename: uploadResult.filename,
      url: uploadResult.url
    };

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile picture uploaded successfully',
      data: {
        profilePicture: user.profilePicture
      }
    });
  } catch (error) {
    console.error('Upload profile picture error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get user statistics
// @route   GET /api/user/statistics
// @access  Private
exports.getStatistics = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    // Get detailed statistics
    const jobApplications = await JobApplication.countDocuments({ applicant: req.user.id });
    const completedJobs = await JobApplication.countDocuments({ 
      applicant: req.user.id, 
      status: 'selected',
      workCompleted: true 
    });

    const courseEnrollments = await CourseEnrollment.countDocuments({ student: req.user.id });
    const completedCourses = await CourseEnrollment.countDocuments({ 
      student: req.user.id, 
      status: 'completed' 
    });

    const mentorshipSessions = await MentorshipSession.countDocuments({ 
      mentee: req.user.id,
      status: 'completed'
    });

    // Update user statistics
    user.statistics.jobsApplied = jobApplications;
    user.statistics.jobsCompleted = completedJobs;
    user.statistics.coursesEnrolled = courseEnrollments;
    user.statistics.coursesCompleted = completedCourses;
    user.statistics.mentorshipSessions = mentorshipSessions;

    await user.save();

    res.status(200).json({
      success: true,
      data: {
        statistics: user.statistics,
        badges: user.badges,
        memberSince: user.createdAt,
        lastLogin: user.lastLogin
      }
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update user preferences
// @route   PUT /api/user/preferences
// @access  Private
exports.updatePreferences = async (req, res) => {
  try {
    const { jobTypes, workingHours, language } = req.body;

    const user = await User.findById(req.user.id);

    if (jobTypes) user.preferences.jobTypes = jobTypes;
    if (workingHours) user.preferences.workingHours = workingHours;
    if (language) user.preferences.language = language;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Preferences updated successfully',
      data: {
        preferences: user.preferences
      }
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Deactivate account
// @route   PUT /api/user/deactivate
// @access  Private
exports.deactivateAccount = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.isActive = false;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Account deactivated successfully'
    });
  } catch (error) {
    console.error('Deactivate account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete account
// @route   DELETE /api/user/delete
// @access  Private
exports.deleteAccount = async (req, res) => {
  try {
    // Note: In production, you might want to anonymize data instead of deleting
    await User.findByIdAndDelete(req.user.id);

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};