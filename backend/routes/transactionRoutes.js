
const express = require("express");
const router = express.Router();

const {
  getTransactions,
  addTransaction,
} = require("../controllers/transactionController");

// GET: All transactions
router.get("/", getTransactions);

// POST: Add new transaction
router.post("/", addTransaction);

module.exports = router;
