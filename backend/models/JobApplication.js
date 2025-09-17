const mongoose = require('mongoose');

const jobApplicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.ObjectId,
    ref: 'Job',
    required: true
  },
  applicant: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  coverLetter: {
    type: String,
    maxlength: [500, 'Cover letter cannot be more than 500 characters']
  },
  resume: {
    filename: String,
    url: String
  },
  status: {
    type: String,
    enum: ['applied', 'under-review', 'shortlisted', 'interviewed', 'selected', 'rejected', 'withdrawn'],
    default: 'applied'
  },
  statusHistory: [{
    status: String,
    updatedAt: { type: Date, default: Date.now },
    updatedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    notes: String
  }],
  interview: {
    scheduled: Boolean,
    date: Date,
    time: String,
    mode: {
      type: String,
      enum: ['phone', 'video', 'in-person']
    },
    link: String,
    notes: String
  },
  feedback: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    comments: String,
    strengths: [String],
    improvements: [String]
  },
  salary: {
    offered: Number,
    negotiated: Number,
    final: Number
  },
  startDate: Date,
  endDate: Date,
  workCompleted: {
    type: Boolean,
    default: false
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  rating: {
    byEmployer: {
      rating: { type: Number, min: 1, max: 5 },
      review: String
    },
    byEmployee: {
      rating: { type: Number, min: 1, max: 5 },
      review: String
    }
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate applications
jobApplicationSchema.index({ job: 1, applicant: 1 }, { unique: true });
jobApplicationSchema.index({ applicant: 1, status: 1 });
jobApplicationSchema.index({ job: 1, status: 1 });

module.exports = mongoose.model('JobApplication', jobApplicationSchema);