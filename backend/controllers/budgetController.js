const { v4: uuidv4 } = require('uuid');
const { readBudgets, writeBudgets, readTransactions } = require('../utils/fileDB');

// Budgets are per-category and recurring (e.g. "₹5000/month for Food"),
// not tied to a specific month/year — the spent amount is calculated
// against whichever month is requested (defaults to the current one).

const normalize = (str) => (str || '').trim().toLowerCase();

// Set a new budget, or update an existing one. When an `id` is provided
// (editing from the frontend) we update that specific record by id, so
// renaming its category can't orphan the old entry. Without an id, we
// upsert by category name — this covers quick "set a budget" flows that
// don't already know a budget's id.
exports.setBudget = async (req, res) => {
  try {
    const { id, category, limit, icon } = req.body;

    if (!category || !category.trim()) {
      return res.status(400).json({ message: 'Category is required' });
    }
    if (limit === undefined || isNaN(limit) || Number(limit) <= 0) {
      return res.status(400).json({ message: 'Limit must be a number greater than 0' });
    }

    const budgets = readBudgets();

    if (id) {
      const index = budgets.findIndex((b) => b._id === id && b.userId === req.userId);
      if (index === -1) {
        return res.status(404).json({ message: 'Budget not found' });
      }

      // Don't let an edit collide with a different budget that already owns
      // the target category (e.g. renaming "Food" into an existing "Dining")
      const duplicate = budgets.find(
        (b) => b.userId === req.userId && b._id !== id && normalize(b.category) === normalize(category)
      );
      if (duplicate) {
        return res.status(400).json({ message: 'You already have a budget for this category' });
      }

      budgets[index] = {
        ...budgets[index],
        category: category.trim(),
        limit: Number(limit),
        icon: icon !== undefined ? icon : budgets[index].icon || null,
        updatedAt: new Date().toISOString(),
      };
      writeBudgets(budgets);
      return res.status(200).json(budgets[index]);
    }

    const existingIndex = budgets.findIndex(
      (b) => b.userId === req.userId && normalize(b.category) === normalize(category)
    );

    if (existingIndex !== -1) {
      budgets[existingIndex] = {
        ...budgets[existingIndex],
        category: category.trim(),
        limit: Number(limit),
        icon: icon || budgets[existingIndex].icon || null,
        updatedAt: new Date().toISOString(),
      };
      writeBudgets(budgets);
      return res.status(200).json(budgets[existingIndex]);
    }

    const newBudget = {
      _id: uuidv4(),
      userId: req.userId,
      category: category.trim(),
      limit: Number(limit),
      icon: icon || null,
      createdAt: new Date().toISOString(),
    };

    budgets.push(newBudget);
    writeBudgets(budgets);

    return res.status(201).json(newBudget);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// List the user's budgets along with how much they've actually spent this
// month per category, so the frontend can just render progress bars off
// this response without doing its own aggregation.
exports.getBudgets = async (req, res) => {
  try {
    const now = new Date();
    const month = req.query.month ? Number(req.query.month) : now.getMonth(); // 0-indexed
    const year = req.query.year ? Number(req.query.year) : now.getFullYear();

    const budgets = readBudgets().filter((b) => b.userId === req.userId);

    const expensesThisMonth = readTransactions().filter((t) => {
      if (t.userId !== req.userId || t.type !== 'expense') return false;
      const d = new Date(t.date);
      return d.getMonth() === month && d.getFullYear() === year;
    });

    const withStatus = budgets.map((b) => {
      const spent = expensesThisMonth
        .filter((t) => normalize(t.category) === normalize(b.category))
        .reduce((sum, t) => sum + t.amount, 0);

      const percentUsed = b.limit > 0 ? Math.round((spent / b.limit) * 100) : 0;

      let status = 'ok';
      if (percentUsed >= 100) status = 'over';
      else if (percentUsed >= 80) status = 'warning';

      return {
        ...b,
        spent,
        remaining: b.limit - spent,
        percentUsed,
        status,
      };
    });

    // Highest usage first — the budgets that need attention should be on top
    withStatus.sort((a, b) => b.percentUsed - a.percentUsed);

    return res.status(200).json(withStatus);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.deleteBudget = async (req, res) => {
  try {
    const { id } = req.params;
    let budgets = readBudgets();

    const exists = budgets.find((b) => b._id === id && b.userId === req.userId);
    if (!exists) {
      return res.status(404).json({ message: 'Budget not found' });
    }

    budgets = budgets.filter((b) => b._id !== id);
    writeBudgets(budgets);

    return res.status(200).json({ message: 'Budget deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};
