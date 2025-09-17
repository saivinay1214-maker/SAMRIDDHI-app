const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a course title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a course description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  instructor: {
    name: {
      type: String,
      required: [true, 'Please add instructor name']
    },
    bio: String,
    avatar: String,
    credentials: [String]
  },
  category: {
    type: String,
    required: [true, 'Please add a course category'],
    enum: ['digital', 'business', 'creative', 'technical', 'life-skills', 'language']
  },
  level: {
    type: String,
    required: [true, 'Please specify course level'],
    enum: ['beginner', 'intermediate', 'advanced']
  },
  duration: {
    weeks: { type: Number, required: true },
    hoursPerWeek: { type: Number, required: true },
    totalHours: { type: Number, required: true }
  },
  thumbnail: {
    type: String,
    required: [true, 'Please add a course thumbnail']
  },
  price: {
    amount: { type: Number, default: 0 },
    currency: { type: String, default: 'INR' },
    isFree: { type: Boolean, default: true }
  },
  skills: [{
    type: String,
    required: true
  }],
  prerequisites: [String],
  learningOutcomes: [String],
  modules: [{
    title: { type: String, required: true },
    description: String,
    duration: Number, // in minutes
    order: { type: Number, required: true },
    lessons: [{
      title: { type: String, required: true },
      type: {
        type: String,
        enum: ['video', 'text', 'quiz', 'assignment', 'live-session'],
        required: true
      },
      content: {
        videoUrl: String,
        textContent: String,
        quizQuestions: [{
          question: String,
          options: [String],
          correctAnswer: Number,
          explanation: String
        }],
        assignmentInstructions: String,
        liveSessionDetails: {
          date: Date,
          duration: Number,
          meetingLink: String
        }
      },
      duration: Number, // in minutes
      order: { type: Number, required: true },
      isCompleted: { type: Boolean, default: false }
    }]
  }],
  certificate: {
    available: { type: Boolean, default: true },
    template: String,
    criteria: {
      completionPercentage: { type: Number, default: 80 },
      quizPassPercentage: { type: Number, default: 70 },
      assignmentsRequired: { type: Boolean, default: false }
    }
  },
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  },
  enrollmentCount: { type: Number, default: 0 },
  completionRate: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  tags: [String],
  language: {
    type: String,
    enum: ['english', 'hindi', 'telugu'],
    default: 'english'
  },
  supportMaterials: [{
    title: String,
    type: {
      type: String,
      enum: ['pdf', 'video', 'audio', 'link']
    },
    url: String
  }],
  faqs: [{
    question: String,
    answer: String
  }]
}, {
  timestamps: true
});

// Index for search optimization
courseSchema.index({ title: 'text', description: 'text' });
courseSchema.index({ category: 1, level: 1, status: 1 });
courseSchema.index({ 'rating.average': -1 });
courseSchema.index({ enrollmentCount: -1 });

module.exports = mongoose.model('Course', courseSchema);