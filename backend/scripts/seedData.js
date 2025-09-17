const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Job = require('../models/Job');
const Course = require('../models/Course');
const CommunityQuestion = require('../models/Community');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Sample data
const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@samriddhi.com',
    password: 'admin123',
    role: 'admin',
    age: 35,
    phone: '9876543210',
    aadhaar: { encrypted: '123456789012' },
    isVerified: true,
    verificationStatus: 'approved',
    isActive: true
  },
  {
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'password123',
    age: 28,
    phone: '9876543211',
    aadhaar: { encrypted: '123456789013' },
    skills: ['Content Writing', 'Social Media Management'],
    isVerified: true,
    verificationStatus: 'approved'
  },
  {
    name: 'Kavitha Reddy',
    email: 'kavitha@example.com',
    password: 'password123',
    age: 32,
    phone: '9876543212',
    aadhaar: { encrypted: '123456789014' },
    skills: ['Data Entry', 'Virtual Assistant'],
    isVerified: true,
    verificationStatus: 'approved'
  }
];

const sampleJobs = [
  {
    title: 'Content Writer',
    description: 'Create engaging content for web and social media platforms.',
    company: {
      name: 'TechCorp Solutions',
      verified: true
    },
    category: 'content-writing',
    type: 'part-time',
    workMode: 'remote',
    salary: {
      min: 15000,
      max: 25000
    },
    skillsRequired: ['Writing', 'SEO', 'Social Media'],
    status: 'active'
  },
  {
    title: 'Virtual Assistant',
    description: 'Provide administrative support and manage schedules.',
    company: {
      name: 'StartupHub',
      verified: true
    },
    category: 'virtual-assistant',
    type: 'full-time',
    workMode: 'remote',
    salary: {
      min: 20000,
      max: 35000
    },
    skillsRequired: ['Organization', 'Communication', 'MS Office'],
    status: 'active'
  }
];

const sampleCourses = [
  {
    title: 'Content Writing Mastery',
    description: 'Learn to create compelling content for websites, blogs, and social media.',
    instructor: {
      name: 'Dr. Priya Sharma',
      bio: 'Expert content writer with 10+ years experience'
    },
    category: 'digital',
    level: 'beginner',
    duration: {
      weeks: 6,
      hoursPerWeek: 5,
      totalHours: 30
    },
    thumbnail: 'https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg',
    skills: ['Writing', 'SEO', 'Content Strategy'],
    status: 'published',
    modules: [
      {
        title: 'Introduction to Content Writing',
        description: 'Basics of content writing',
        duration: 60,
        order: 1,
        lessons: [
          {
            title: 'What is Content Writing?',
            type: 'video',
            content: {
              videoUrl: 'https://example.com/video1'
            },
            duration: 30,
            order: 1
          }
        ]
      }
    ]
  }
];

const sampleQuestions = [
  {
    title: 'How do I balance working from home while taking care of my toddler?',
    content: 'I recently started working from home but finding it difficult to manage work and childcare simultaneously. Any tips?',
    category: 'parenting',
    isAnonymous: false,
    status: 'open',
    answers: [
      {
        content: 'Beta, create a routine that works for both of you. During my time, I used to wake up early to finish my tailoring work before children woke up. Set up a play area near your workspace so you can keep an eye while working.',
        isExpert: true,
        isBestAnswer: true
      }
    ]
  }
];

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Job.deleteMany();
    await Course.deleteMany();
    await CommunityQuestion.deleteMany();

    console.log('Existing data cleared');

    // Create admin user first
    const adminUser = await User.create(sampleUsers[0]);
    console.log('Admin user created');

    // Create regular users
    const users = await User.create(sampleUsers.slice(1));
    console.log('Sample users created');

    // Create jobs with admin as poster
    const jobsWithPoster = sampleJobs.map(job => ({
      ...job,
      postedBy: adminUser._id
    }));
    await Job.create(jobsWithPoster);
    console.log('Sample jobs created');

    // Create courses
    await Course.create(sampleCourses);
    console.log('Sample courses created');

    // Create community questions with first user as asker
    const questionsWithAsker = sampleQuestions.map(question => ({
      ...question,
      askedBy: users[0]._id,
      answers: question.answers.map(answer => ({
        ...answer,
        answeredBy: users[1]._id
      }))
    }));
    await CommunityQuestion.create(questionsWithAsker);
    console.log('Sample community questions created');

    console.log('✅ Database seeded successfully!');
    console.log('Admin credentials: admin@samriddhi.com / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();