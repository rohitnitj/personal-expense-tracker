const express = require('express');
const router = express.Router();
const {
  getExpenses,
  getExpense,
  createExpense,
  updateExpense,
  deleteExpense,
  getStats,
  getAnalytics,
  exportExpenses,
} = require('../controllers/expenseController');
const { protect } = require('../middleware/authMiddleware');
const { validateExpense } = require('../middleware/validateMiddleware');

// All routes require authentication
router.use(protect);

// Special routes (must be defined before :id route)
router.get('/stats', getStats);
router.get('/analytics', getAnalytics);
router.get('/export', exportExpenses);

// CRUD routes
router.route('/').get(getExpenses).post(validateExpense, createExpense);
router
  .route('/:id')
  .get(getExpense)
  .put(validateExpense, updateExpense)
  .delete(deleteExpense);

module.exports = router;
