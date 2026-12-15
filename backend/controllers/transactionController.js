const Transaction = require("../model/transaction");

// GET: All transactions and summary
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find();

    const totalIncome = transactions
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + item.amount, 0);

    const totalExpenses = transactions
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + item.amount, 0);

    const balance = totalIncome - totalExpenses;

    res.status(200).json({
      totalIncome,
      totalExpenses,
      balance,
      transactions,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch transactions",
      error: error.message,
    });
  }
};

// POST: Add a new transaction
const addTransaction = async (req, res) => {
  try {
    const { title, amount, type, category } = req.body;

    // Check required fields
    if (
      !title ||
      amount === undefined ||
      amount === null ||
      !type ||
      !category
    ) {
      return res.status(400).json({
        message: "Please fill all fields",
      });
    }

    // Validate amount and type
    if (
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      !["income", "expense"].includes(type)
    ) {
      return res.status(400).json({
        message: "Invalid amount or transaction type",
      });
    }

    // Create transaction in MongoDB
    const newTransaction = await Transaction.create({
      title,
      amount: Number(amount),
      type,
      category,
      userId: 1,
    });

    res.status(201).json({
      message: "Transaction added successfully",
      transaction: newTransaction,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add transaction",
      error: error.message,
    });
  }
};

module.exports = { getTransactions, addTransaction };