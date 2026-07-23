const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getDashboardData,
  getCategories,
} = require('../controllers/transactionController');

router.post('/', protect, addTransaction);
router.get('/', protect, getTransactions);
// Placed before any /:id-style routes so "categories" is never mistaken for an id
router.get('/categories', protect, getCategories);
router.put('/:id', protect, updateTransaction);
router.delete('/:id', protect, deleteTransaction);
router.get('/dashboard', protect, getDashboardData);

module.exports = router;