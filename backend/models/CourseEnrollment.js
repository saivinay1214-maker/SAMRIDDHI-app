const mongoose = require('mongoose');

const courseEnrollmentSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.ObjectId,
    ref: 'Course',
    required: true
  },
  student: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  enrollmentDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['enrolled', 'in-progress', 'completed', 'dropped', 'suspended'],
    default: 'enrolled'
  },
  progress: {
    completedModules: [Number],
    completedLessons: [{
      moduleIndex: Number,
      lessonIndex: Number,
      completedAt: { type: Date, default: Date.now }
    }],
    overallPercentage: { type: Number, default: 0 },
    lastAccessedAt: { type: Date, default: Date.now }
  },
  quizResults: [{
    moduleIndex: Number,
    lessonIndex: Number,
    score: Number,
    totalQuestions: Number,
    percentage: Number,
    attempts: Number,
    completedAt: Date
  }],
  assignments: [{
    moduleIndex: Number,
    lessonIndex: Number,
    submittedAt: Date,
    submissionUrl: String,
    feedback: String,
    grade: {
      type: String,
      enum: ['A', 'B', 'C', 'D', 'F', 'pending']
    },
    score: Number
  }],
  certificate: {
    issued: { type: Boolean, default: false },
    issuedAt: Date,
    certificateId: String,
    certificateUrl: String
  },
  rating: {
    rating: { type: Number, min: 1, max: 5 },
    review: String,
    ratedAt: Date
  },
  completionDate: Date,
  totalTimeSpent: { type: Number, default: 0 }, // in minutes
  notes: [String],
  bookmarks: [{
    moduleIndex: Number,
    lessonIndex: Number,
    timestamp: Number, // for video bookmarks
    note: String,
    createdAt: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true
});

// Compound index to prevent duplicate enrollments
courseEnrollmentSchema.index({ course: 1, student: 1 }, { unique: true });
courseEnrollmentSchema.index({ student: 1, status: 1 });
courseEnrollmentSchema.index({ course: 1, status: 1 });

module.exports = mongoose.model('CourseEnrollment', courseEnrollmentSchema);