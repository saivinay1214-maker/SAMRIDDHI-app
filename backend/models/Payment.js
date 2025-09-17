const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['job-payment', 'course-payment', 'mentorship-payment', 'withdrawal', 'refund'],
    required: true
  },
  relatedTo: {
    model: {
      type: String,
      enum: ['JobApplication', 'CourseEnrollment', 'MentorshipSession']
    },
    id: mongoose.Schema.ObjectId
  },
  amount: {
    type: Number,
    required: [true, 'Please add payment amount']
  },
  currency: {
    type: String,
    default: 'INR'
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['razorpay', 'paytm', 'upi', 'bank-transfer', 'wallet'],
    required: true
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true
  },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  paymentGatewayResponse: mongoose.Schema.Types.Mixed,
  description: String,
  metadata: {
    jobTitle: String,
    courseTitle: String,
    mentorName: String,
    sessionDate: Date
  },
  fees: {
    platformFee: { type: Number, default: 0 },
    processingFee: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    totalFees: { type: Number, default: 0 }
  },
  netAmount: Number, // Amount after deducting fees
  payout: {
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed'],
      default: 'pending'
    },
    method: {
      type: String,
      enum: ['bank-transfer', 'upi', 'wallet']
    },
    accountDetails: {
      accountNumber: String,
      ifscCode: String,
      accountHolderName: String,
      upiId: String
    },
    processedAt: Date,
    referenceNumber: String
  },
  refund: {
    amount: Number,
    reason: String,
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed']
    },
    processedAt: Date,
    refundId: String
  },
  invoice: {
    invoiceNumber: String,
    invoiceUrl: String,
    generatedAt: Date
  },
  notifications: [{
    type: {
      type: String,
      enum: ['email', 'sms', 'push']
    },
    sentAt: Date,
    status: {
      type: String,
      enum: ['sent', 'delivered', 'failed']
    }
  }],
  failureReason: String,
  retryCount: { type: Number, default: 0 },
  maxRetries: { type: Number, default: 3 },
  nextRetryAt: Date
}, {
  timestamps: true
});

// Indexes for optimization
paymentSchema.index({ user: 1, status: 1 });
paymentSchema.index({ type: 1, status: 1 });
paymentSchema.index({ transactionId: 1 });
paymentSchema.index({ razorpayOrderId: 1 });
paymentSchema.index({ createdAt: -1 });

// Generate unique transaction ID
paymentSchema.pre('save', function(next) {
  if (!this.transactionId) {
    this.transactionId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Payment', paymentSchema);