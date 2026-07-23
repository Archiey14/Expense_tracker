const { v4: uuidv4 } = require('uuid');
const { readTransactions, writeTransactions } = require('../utils/fileDB');

// Add a new income or expense
exports.addTransaction = async (req, res) => {
  try {
    const { type, amount, date, category, source, icon } = req.body;

    if (!type || !amount || !date) {
      return res.status(400).json({ message: 'Type, amount, and date are required' });
    }
    if (type !== 'income' && type !== 'expense') {
      return res.status(400).json({ message: 'Type must be "income" or "expense"' });
    }

    const transactions = readTransactions();

    const newTransaction = {
      _id: uuidv4(),
      userId: req.userId,
      type,
      amount: Number(amount),
      date,
      category: type === 'expense' ? category : undefined,
      source: type === 'income' ? source : undefined,
      icon: icon || null,
      createdAt: new Date().toISOString(),
    };

    transactions.push(newTransaction);
    writeTransactions(transactions);

    return res.status(201).json(newTransaction);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get all transactions for the logged-in user (optionally filtered by type)
exports.getTransactions = async (req, res) => {
  try {
    const { type } = req.query;
    let transactions = readTransactions().filter((t) => t.userId === req.userId);

    if (type) {
      transactions = transactions.filter((t) => t.type === type);
    }

    // newest first
    transactions.sort((a, b) => new Date(b.date) - new Date(a.date));

    return res.status(200).json(transactions);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update an existing transaction
exports.updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const { type, amount, date, category, source, icon } = req.body;

    if (type && type !== 'income' && type !== 'expense') {
      return res.status(400).json({ message: 'Type must be "income" or "expense"' });
    }

    const transactions = readTransactions();
    const index = transactions.findIndex((t) => t._id === id && t.userId === req.userId);

    if (index === -1) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    const existing = transactions[index];
    const updatedType = type || existing.type;

    transactions[index] = {
      ...existing,
      type: updatedType,
      amount: amount !== undefined ? Number(amount) : existing.amount,
      date: date || existing.date,
      category: updatedType === 'expense' ? (category ?? existing.category) : undefined,
      source: updatedType === 'income' ? (source ?? existing.source) : undefined,
      icon: icon !== undefined ? icon : existing.icon,
      updatedAt: new Date().toISOString(),
    };

    writeTransactions(transactions);

    return res.status(200).json(transactions[index]);
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Delete a transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    let transactions = readTransactions();

    const exists = transactions.find((t) => t._id === id && t.userId === req.userId);
    if (!exists) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    transactions = transactions.filter((t) => t._id !== id);
    writeTransactions(transactions);

    return res.status(200).json({ message: 'Transaction deleted' });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Dashboard summary: totals + recent transactions
exports.getDashboardData = async (req, res) => {
  try {
    const userTransactions = readTransactions().filter((t) => t.userId === req.userId);

    const totalIncome = userTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = userTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalBalance = totalIncome - totalExpense;

    const recentTransactions = [...userTransactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    // Build income/expense totals for each of the last 7 months, oldest first,
    // so the dashboard chart reflects real data instead of placeholder numbers.
    const MONTHS_TO_SHOW = 7;
    const now = new Date();
    const monthBuckets = [];
    for (let i = MONTHS_TO_SHOW - 1; i >= 0; i--) {
      const bucketDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      monthBuckets.push({
        year: bucketDate.getFullYear(),
        month: bucketDate.getMonth(),
        label: bucketDate.toLocaleString('en-US', { month: 'short' }),
      });
    }

    const monthlyData = monthBuckets.map(({ year, month, label }) => {
      const inBucket = userTransactions.filter((t) => {
        const d = new Date(t.date);
        return d.getFullYear() === year && d.getMonth() === month;
      });

      const income = inBucket
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

      const expense = inBucket
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      return { month: label, income, expense };
    });

    return res.status(200).json({
      totalBalance,
      totalIncome,
      totalExpense,
      recentTransactions,
      monthlyData,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
};