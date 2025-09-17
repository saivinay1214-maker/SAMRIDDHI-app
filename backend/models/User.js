const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
    select: false
  },
  age: {
    type: Number,
    min: [18, 'Age must be at least 18'],
    max: [100, 'Age cannot exceed 100']
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
    match: [/^[6-9]\d{9}$/, 'Please add a valid Indian phone number']
  },
  aadhaar: {
    encrypted: {
      type: String,
      required: [true, 'Aadhaar number is required']
    },
    iv: String,
    lastFourDigits: String
  },
  aadhaarDocument: {
    filename: String,
    url: String,
    uploadedAt: Date
  },
  profilePicture: {
    filename: String,
    url: String
  },
  skills: [{
    type: String,
    enum: [
      'Data Entry', 'Content Writing', 'Teaching', 'Customer Service',
      'Translation', 'Graphic Design', 'Social Media Management',
      'Virtual Assistant', 'Accounting', 'Web Development', 'Digital Marketing',
      'Photography', 'Video Editing', 'Tutoring', 'Handicrafts'
    ]
  }],
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  verificationNotes: String,
  location: {
    state: String,
    city: String,
    pincode: String
  },
  preferences: {
    jobTypes: [{
      type: String,
      enum: ['part-time', 'full-time', 'freelance', 'remote']
    }],
    workingHours: {
      type: String,
      enum: ['morning', 'afternoon', 'evening', 'flexible']
    },
    language: {
      type: String,
      enum: ['en', 'hi', 'te'],
      default: 'en'
    }
  },
  statistics: {
    jobsApplied: { type: Number, default: 0 },
    jobsCompleted: { type: Number, default: 0 },
    coursesEnrolled: { type: Number, default: 0 },
    coursesCompleted: { type: Number, default: 0 },
    mentorshipSessions: { type: Number, default: 0 },
    communityContributions: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    walletBalance: { type: Number, default: 0 }
  },
  badges: [{
    name: String,
    description: String,
    earnedAt: { type: Date, default: Date.now }
  }],
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  emailVerificationToken: String,
  emailVerificationExpire: Date,
  lastLogin: Date,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Encrypt Aadhaar before saving
userSchema.pre('save', function(next) {
  if (!this.isModified('aadhaar.encrypted') || !this.aadhaar.encrypted) {
    return next();
  }

  try {
    const algorithm = 'aes-256-cbc';
    const key = Buffer.from(process.env.AADHAAR_ENCRYPTION_KEY, 'hex');
    const iv = crypto.randomBytes(16);
    
    const cipher = crypto.createCipher(algorithm, key);
    let encrypted = cipher.update(this.aadhaar.encrypted, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    this.aadhaar.encrypted = encrypted;
    this.aadhaar.iv = iv.toString('hex');
    this.aadhaar.lastFourDigits = this.aadhaar.encrypted.slice(-4);
    
    next();
  } catch (error) {
    next(error);
  }
});

// Encrypt password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Decrypt Aadhaar
userSchema.methods.decryptAadhaar = function() {
  try {
    const algorithm = 'aes-256-cbc';
    const key = Buffer.from(process.env.AADHAAR_ENCRYPTION_KEY, 'hex');
    const iv = Buffer.from(this.aadhaar.iv, 'hex');
    
    const decipher = crypto.createDecipher(algorithm, key);
    let decrypted = decipher.update(this.aadhaar.encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    throw new Error('Failed to decrypt Aadhaar');
  }
};

// Get masked Aadhaar for display
userSchema.methods.getMaskedAadhaar = function() {
  return `XXXX-XXXX-${this.aadhaar.lastFourDigits}`;
};

// Generate and hash password token
userSchema.methods.getResetPasswordToken = function() {
  const resetToken = crypto.randomBytes(20).toString('hex');

  this.resetPasswordToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');

  this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  return resetToken;
};

module.exports = mongoose.model('User', userSchema);