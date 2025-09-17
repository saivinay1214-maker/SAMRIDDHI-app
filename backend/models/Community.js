const mongoose = require('mongoose');

const communityQuestionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a question title'],
    trim: true,
    maxlength: [200, 'Title cannot be more than 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Please add question content'],
    maxlength: [2000, 'Content cannot be more than 2000 characters']
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: ['parenting', 'family', 'health', 'career', 'growth', 'culture', 'finance', 'general']
  },
  tags: [String],
  askedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  isAnonymous: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['open', 'answered', 'closed', 'flagged'],
    default: 'open'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  views: {
    type: Number,
    default: 0
  },
  upvotes: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    votedAt: { type: Date, default: Date.now }
  }],
  downvotes: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    votedAt: { type: Date, default: Date.now }
  }],
  bookmarks: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    bookmarkedAt: { type: Date, default: Date.now }
  }],
  answers: [{
    content: {
      type: String,
      required: true,
      maxlength: [2000, 'Answer cannot be more than 2000 characters']
    },
    answeredBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    isExpert: {
      type: Boolean,
      default: false
    },
    isBestAnswer: {
      type: Boolean,
      default: false
    },
    upvotes: [{
      user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      },
      votedAt: { type: Date, default: Date.now }
    }],
    downvotes: [{
      user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      },
      votedAt: { type: Date, default: Date.now }
    }],
    replies: [{
      content: String,
      repliedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      },
      repliedAt: { type: Date, default: Date.now }
    }],
    helpful: [{
      user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
      },
      markedAt: { type: Date, default: Date.now }
    }],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  }],
  followedBy: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    followedAt: { type: Date, default: Date.now }
  }],
  relatedQuestions: [{
    type: mongoose.Schema.ObjectId,
    ref: 'CommunityQuestion'
  }],
  attachments: [{
    filename: String,
    url: String,
    fileType: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  moderationFlags: [{
    flaggedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      enum: ['inappropriate', 'spam', 'offensive', 'misleading', 'other']
    },
    description: String,
    flaggedAt: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved', 'dismissed'],
      default: 'pending'
    }
  }],
  lastActivity: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for search optimization
communityQuestionSchema.index({ title: 'text', content: 'text' });
communityQuestionSchema.index({ category: 1, status: 1 });
communityQuestionSchema.index({ askedBy: 1, createdAt: -1 });
communityQuestionSchema.index({ lastActivity: -1 });
communityQuestionSchema.index({ views: -1 });

// Update lastActivity when answers are added
communityQuestionSchema.pre('save', function(next) {
  if (this.isModified('answers')) {
    this.lastActivity = new Date();
  }
  next();
});

module.exports = mongoose.model('CommunityQuestion', communityQuestionSchema);