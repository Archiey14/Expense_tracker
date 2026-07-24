const express = require('express');
const router  = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getDashboardData,
  getCategories,
} = require('../controllers/transactionController');

router.post('/',   protect, addTransaction);
router.get('/',    protect, getTransactions);

// /categories must come before /:id so Express doesn't treat the word
// "categories" as a transaction id
router.get('/categories', protect, getCategories);
router.get('/dashboard',  protect, getDashboardData);

router.put('/:id',    protect, updateTransaction);
router.delete('/:id', protect, deleteTransaction);

module.exports = router;
