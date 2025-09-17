# Samriddhi Backend API

A comprehensive backend API for the Samriddhi women empowerment platform built with Node.js, Express.js, and MongoDB.

## Features

- **Authentication & Authorization**: JWT-based auth with role-based access control
- **User Management**: Profile management, verification, statistics tracking
- **Jobs Module**: Job listings, applications, AI-powered job matching
- **Skills Development**: Course management, progress tracking, certifications
- **Mentorship**: Mentor profiles, session booking, real-time chat
- **Community Wisdom**: Q&A platform with elderly mentors
- **Payments**: Razorpay integration, wallet system, payouts
- **Admin Panel**: User verification, content moderation, analytics
- **File Upload**: AWS S3 integration for documents and images
- **Real-time Chat**: Socket.io for mentorship and community features

## Tech Stack

- **Framework**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + bcrypt
- **File Storage**: AWS S3
- **Payments**: Razorpay API
- **Real-time**: Socket.io
- **Email**: Nodemailer
- **Security**: Helmet, CORS, Rate Limiting

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Fill in your configuration values in `.env`

4. Start MongoDB service

5. Seed the database (optional):
   ```bash
   npm run seed
   ```

6. Start the server:
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/forgotpassword` - Forgot password
- `PUT /api/auth/resetpassword/:token` - Reset password

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `POST /api/user/profile-picture` - Upload profile picture
- `GET /api/user/statistics` - Get user statistics

### Jobs
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:id` - Get single job
- `POST /api/jobs/:id/apply` - Apply for job
- `GET /api/jobs/applications/me` - Get my applications
- `GET /api/jobs/recommended/me` - Get recommended jobs

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses/:id/enroll` - Enroll in course
- `GET /api/courses/enrolled/me` - Get my courses
- `PUT /api/courses/progress/:enrollmentId` - Update progress

### Mentorship
- `GET /api/mentors` - Get all mentors
- `POST /api/mentors/:id/book` - Book session
- `GET /api/mentors/sessions/me` - Get my sessions

### Community
- `GET /api/community` - Get questions
- `POST /api/community` - Ask question
- `POST /api/community/:id/answer` - Answer question

### Payments
- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/history` - Payment history

### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/users` - Manage users
- `PUT /api/admin/users/:id/verify` - Verify user

## Security Features

- **Aadhaar Encryption**: AES-256 encryption for sensitive data
- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Rate Limiting**: Prevent API abuse
- **Input Validation**: Express-validator for request validation
- **CORS Protection**: Configured for frontend domain
- **Helmet**: Security headers
- **File Upload Security**: Type and size validation

## Database Models

- **User**: User profiles with encrypted Aadhaar
- **Job**: Job listings with company verification
- **JobApplication**: Job applications with status tracking
- **Course**: Course content with modules and lessons
- **CourseEnrollment**: Student progress tracking
- **Mentor**: Mentor profiles with availability
- **MentorshipSession**: Session booking and management
- **CommunityQuestion**: Q&A with voting and moderation
- **Payment**: Payment transactions and wallet management

## Environment Variables

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/samruddhi
JWT_SECRET=your_jwt_secret
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_BUCKET_NAME=your_bucket
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
EMAIL_HOST=smtp.gmail.com
EMAIL_USER=your_email
EMAIL_PASS=your_app_password
AADHAAR_ENCRYPTION_KEY=your_32_char_key
```

## Deployment

The API is containerized with Docker and can be deployed on:
- AWS EC2 / Elastic Beanstalk
- Google Cloud Platform
- Heroku
- DigitalOcean

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.