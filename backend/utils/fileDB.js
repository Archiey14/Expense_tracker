const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../data/users.json');
const TRANSACTIONS_FILE = path.join(__dirname, '../data/transactions.json');
const BUDGETS_FILE = path.join(__dirname, '../data/budgets.json');

const readUsers = () => {
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8') || '[]');
  } catch {
    return [];
  }
};

const writeUsers = (users) => {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
};

const readTransactions = () => {
  try {
    return JSON.parse(fs.readFileSync(TRANSACTIONS_FILE, 'utf-8') || '[]');
  } catch {
    return [];
  }
};

const writeTransactions = (transactions) => {
  fs.writeFileSync(TRANSACTIONS_FILE, JSON.stringify(transactions, null, 2), 'utf-8');
};

const readBudgets = () => {
  try {
    return JSON.parse(fs.readFileSync(BUDGETS_FILE, 'utf-8') || '[]');
  } catch {
    return [];
  }
};

const writeBudgets = (budgets) => {
  fs.writeFileSync(BUDGETS_FILE, JSON.stringify(budgets, null, 2), 'utf-8');
};

module.exports = {
  readUsers,
  writeUsers,
  readTransactions,
  writeTransactions,
  readBudgets,
  writeBudgets,
};