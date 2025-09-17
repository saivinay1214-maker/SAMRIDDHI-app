const express = require('express');
const {
  createOrder,
  verifyPayment,
  getPaymentHistory,
  requestPayout,
  getPayoutHistory,
  updatePayoutDetails,
  getWalletBalance,
  processRefund
} = require('../controllers/payments');
const { protect, requireVerification } = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(protect);
router.use(requireVerification);

// Payment routes
router.post('/create-order', createOrder);
router.post('/verify', verifyPayment);
router.get('/history', getPaymentHistory);

// Payout routes
router.post('/payout/request', requestPayout);
router.get('/payout/history', getPayoutHistory);
router.put('/payout/details', updatePayoutDetails);

// Wallet routes
router.get('/wallet/balance', getWalletBalance);

// Refund routes
router.post('/:id/refund', processRefund);

module.exports = router;