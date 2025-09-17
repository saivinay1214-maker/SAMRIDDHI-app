const express = require('express');
const { body } = require('express-validator');
const {
  getQuestions,
  getQuestion,
  askQuestion,
  answerQuestion,
  updateAnswer,
  deleteAnswer,
  voteQuestion,
  voteAnswer,
  bookmarkQuestion,
  followQuestion,
  searchQuestions,
  getMyQuestions,
  getMyAnswers,
  flagContent,
  getCategories
} = require('../controllers/community');
const { protect, requireVerification } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

// Public routes
router.get('/', getQuestions);
router.get('/categories', getCategories);
router.get('/search', searchQuestions);
router.get('/:id', getQuestion);

// Protected routes
router.use(protect);

// User routes
router.post('/', requireVerification, upload.array('attachments', 3), askQuestion);
router.post('/:id/answer', requireVerification, answerQuestion);
router.put('/answers/:id', updateAnswer);
router.delete('/answers/:id', deleteAnswer);
router.post('/:id/vote', voteQuestion);
router.post('/answers/:id/vote', voteAnswer);
router.post('/:id/bookmark', bookmarkQuestion);
router.post('/:id/follow', followQuestion);
router.get('/my/questions', getMyQuestions);
router.get('/my/answers', getMyAnswers);
router.post('/:id/flag', flagContent);

module.exports = router;