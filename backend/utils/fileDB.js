const fs = require('fs');
const path = require('path');

const USERS_FILE = path.join(__dirname, '../data/users.json');
const TRANSACTIONS_FILE = path.join(__dirname, '../data/transactions.json');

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

module.exports = { readUsers, writeUsers, readTransactions, writeTransactions };