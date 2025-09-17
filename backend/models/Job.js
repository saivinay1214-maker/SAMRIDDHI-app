const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a job title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a job description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  company: {
    name: {
      type: String,
      required: [true, 'Please add company name']
    },
    logo: String,
    website: String,
    verified: {
      type: Boolean,
      default: false
    }
  },
  category: {
    type: String,
    required: [true, 'Please add a job category'],
    enum: [
      'content-writing', 'data-entry', 'customer-service', 'virtual-assistant',
      'teaching', 'translation', 'graphic-design', 'social-media',
      'accounting', 'web-development', 'digital-marketing', 'other'
    ]
  },
  type: {
    type: String,
    required: [true, 'Please specify job type'],
    enum: ['part-time', 'full-time', 'freelance', 'contract']
  },
  workMode: {
    type: String,
    required: [true, 'Please specify work mode'],
    enum: ['remote', 'hybrid', 'on-site']
  },
  location: {
    city: String,
    state: String,
    country: { type: String, default: 'India' },
    isRemote: { type: Boolean, default: true }
  },
  salary: {
    min: {
      type: Number,
      required: [true, 'Please add minimum salary']
    },
    max: {
      type: Number,
      required: [true, 'Please add maximum salary']
    },
    currency: {
      type: String,
      default: 'INR'
    },
    period: {
      type: String,
      enum: ['hourly', 'daily', 'weekly', 'monthly', 'yearly'],
      default: 'monthly'
    }
  },
  skillsRequired: [{
    type: String,
    required: true
  }],
  experience: {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 10 }
  },
  education: {
    type: String,
    enum: ['any', '10th', '12th', 'graduate', 'post-graduate'],
    default: 'any'
  },
  languages: [{
    type: String,
    enum: ['english', 'hindi', 'telugu', 'tamil', 'bengali', 'marathi', 'gujarati', 'kannada', 'malayalam', 'punjabi']
  }],
  benefits: [String],
  requirements: [String],
  responsibilities: [String],
  applicationDeadline: Date,
  maxApplications: {
    type: Number,
    default: 100
  },
  currentApplications: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'closed', 'draft'],
    default: 'active'
  },
  postedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  urgent: {
    type: Boolean,
    default: false
  },
  tags: [String],
  viewCount: {
    type: Number,
    default: 0
  },
  applicationCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for search optimization
jobSchema.index({ title: 'text', description: 'text', 'company.name': 'text' });
jobSchema.index({ category: 1, type: 1, status: 1 });
jobSchema.index({ createdAt: -1 });
jobSchema.index({ 'salary.min': 1, 'salary.max': 1 });

module.exports = mongoose.model('Job', jobSchema);