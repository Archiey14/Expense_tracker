const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getDashboardData,
} = require('../controllers/transactionController');

router.post('/', protect, addTransaction);
router.get('/', protect, getTransactions);
router.put('/:id', protect, updateTransaction);
router.delete('/:id', protect, deleteTransaction);
router.get('/dashboard', protect, getDashboardData);

module.exports = router;