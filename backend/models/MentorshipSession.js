const mongoose = require('mongoose');

const mentorshipSessionSchema = new mongoose.Schema({
  mentor: {
    type: mongoose.Schema.ObjectId,
    ref: 'Mentor',
    required: true
  },
  mentee: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  sessionType: {
    type: String,
    enum: ['video', 'audio', 'chat', 'in-person'],
    required: true
  },
  scheduledDate: {
    type: Date,
    required: true
  },
  duration: {
    type: Number,
    required: true // in minutes
  },
  status: {
    type: String,
    enum: ['scheduled', 'confirmed', 'in-progress', 'completed', 'cancelled', 'no-show'],
    default: 'scheduled'
  },
  topic: {
    type: String,
    required: [true, 'Please specify the session topic'],
    maxlength: [200, 'Topic cannot be more than 200 characters']
  },
  description: {
    type: String,
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  meetingDetails: {
    platform: {
      type: String,
      enum: ['zoom', 'google-meet', 'teams', 'phone', 'in-person', 'platform-chat']
    },
    meetingLink: String,
    meetingId: String,
    password: String,
    location: String // for in-person meetings
  },
  price: {
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded', 'failed'],
      default: 'pending'
    },
    transactionId: String
  },
  actualStartTime: Date,
  actualEndTime: Date,
  actualDuration: Number, // in minutes
  notes: {
    mentorNotes: String,
    menteeNotes: String,
    sessionSummary: String,
    actionItems: [String],
    followUpRequired: { type: Boolean, default: false }
  },
  feedback: {
    mentorFeedback: {
      rating: { type: Number, min: 1, max: 5 },
      review: String,
      strengths: [String],
      improvements: [String],
      submittedAt: Date
    },
    menteeFeedback: {
      rating: { type: Number, min: 1, max: 5 },
      review: String,
      helpfulness: { type: Number, min: 1, max: 5 },
      clarity: { type: Number, min: 1, max: 5 },
      submittedAt: Date
    }
  },
  recordings: [{
    url: String,
    duration: Number,
    uploadedAt: Date,
    isAvailable: { type: Boolean, default: true }
  }],
  chatHistory: [{
    sender: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    message: String,
    timestamp: { type: Date, default: Date.now },
    messageType: {
      type: String,
      enum: ['text', 'file', 'image', 'link'],
      default: 'text'
    },
    fileUrl: String
  }],
  reminders: [{
    type: {
      type: String,
      enum: ['email', 'sms', 'push']
    },
    sentAt: Date,
    recipient: {
      type: String,
      enum: ['mentor', 'mentee', 'both']
    }
  }],
  cancellation: {
    cancelledBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    cancelledAt: Date,
    reason: String,
    refundAmount: Number,
    refundStatus: {
      type: String,
      enum: ['pending', 'processed', 'failed']
    }
  },
  reschedule: {
    requestedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    requestedAt: Date,
    newDate: Date,
    reason: String,
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected']
    }
  }
}, {
  timestamps: true
});

// Indexes for optimization
mentorshipSessionSchema.index({ mentor: 1, scheduledDate: 1 });
mentorshipSessionSchema.index({ mentee: 1, scheduledDate: 1 });
mentorshipSessionSchema.index({ status: 1, scheduledDate: 1 });

module.exports = mongoose.model('MentorshipSession', mentorshipSessionSchema);