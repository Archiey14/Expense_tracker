const express = require('express');
const router  = express.Router();
const protect = require('../middleware/authMiddleware');
const { setBudget, getBudgets, deleteBudget } = require('../controllers/budgetController');

// POST also handles updates (upsert by category, or by id if provided)
router.post('/',      protect, setBudget);
router.get('/',       protect, getBudgets);
router.delete('/:id', protect, deleteBudget);

module.exports = router;
