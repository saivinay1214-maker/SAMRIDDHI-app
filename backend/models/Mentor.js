const mongoose = require('mongoose');

const mentorSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  specialization: {
    type: String,
    required: [true, 'Please add specialization'],
    maxlength: [100, 'Specialization cannot be more than 100 characters']
  },
  expertise: [{
    type: String,
    enum: ['career', 'business', 'technology', 'wellness', 'finance', 'parenting', 'education'],
    required: true
  }],
  experience: {
    years: {
      type: Number,
      required: [true, 'Please add years of experience'],
      min: [1, 'Experience must be at least 1 year']
    },
    description: {
      type: String,
      required: [true, 'Please add experience description'],
      maxlength: [500, 'Description cannot be more than 500 characters']
    }
  },
  bio: {
    type: String,
    required: [true, 'Please add a bio'],
    maxlength: [1000, 'Bio cannot be more than 1000 characters']
  },
  qualifications: [{
    degree: String,
    institution: String,
    year: Number,
    field: String
  }],
  certifications: [{
    name: String,
    issuingOrganization: String,
    issueDate: Date,
    expiryDate: Date,
    credentialId: String,
    credentialUrl: String
  }],
  languages: [{
    type: String,
    enum: ['english', 'hindi', 'telugu', 'tamil', 'bengali', 'marathi', 'gujarati', 'kannada', 'malayalam', 'punjabi'],
    required: true
  }],
  availability: {
    timezone: {
      type: String,
      default: 'Asia/Kolkata'
    },
    schedule: [{
      day: {
        type: String,
        enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
      },
      slots: [{
        startTime: String, // Format: "HH:MM"
        endTime: String,   // Format: "HH:MM"
        isAvailable: { type: Boolean, default: true }
      }]
    }]
  },
  sessionTypes: [{
    type: {
      type: String,
      enum: ['video', 'audio', 'chat', 'in-person'],
      required: true
    },
    duration: {
      type: Number,
      required: true // in minutes
    },
    price: {
      amount: { type: Number, required: true },
      currency: { type: String, default: 'INR' }
    }
  }],
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  statistics: {
    totalSessions: { type: Number, default: 0 },
    completedSessions: { type: Number, default: 0 },
    cancelledSessions: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    responseTime: { type: Number, default: 0 }, // in hours
    repeatClients: { type: Number, default: 0 }
  },
  badges: [{
    name: String,
    description: String,
    icon: String,
    earnedAt: { type: Date, default: Date.now }
  }],
  status: {
    type: String,
    enum: ['pending', 'approved', 'suspended', 'inactive'],
    default: 'pending'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  verificationDocuments: [{
    type: String,
    url: String,
    status: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending'
    }
  }],
  socialLinks: {
    linkedin: String,
    website: String,
    twitter: String
  },
  preferences: {
    maxSessionsPerDay: { type: Number, default: 8 },
    maxSessionsPerWeek: { type: Number, default: 40 },
    autoAcceptBookings: { type: Boolean, default: false },
    advanceBookingDays: { type: Number, default: 30 }
  }
}, {
  timestamps: true
});

// Index for search optimization
mentorSchema.index({ expertise: 1, status: 1 });
mentorSchema.index({ 'rating.average': -1 });
mentorSchema.index({ 'statistics.totalSessions': -1 });

module.exports = mongoose.model('Mentor', mentorSchema);