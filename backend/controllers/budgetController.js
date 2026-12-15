const Budget = require("../model/budgets");

const getBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find();

    res.status(200).json({
      success: true,
      budgets,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch budgets",
      error: error.message,
    });
  }
};

const addBudget = async (req, res) => {
  try {
    const { category, amount } = req.body;

    if (
      !category ||
      amount === undefined ||
      amount === null ||
      amount === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Category and amount are required",
      });
    }

    if (!Number.isFinite(Number(amount)) || Number(amount) < 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be a valid non-negative number",
      });
    }

    const budget = await Budget.create({
      category,
      amount: Number(amount),
      userId: 1,
    });

    res.status(201).json({
      success: true,
      message: "Budget added successfully",
      budget,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to add budget",
      error: error.message,
    });
  }
};

module.exports = {
  getBudgets,
  addBudget,
};