const Goal = require("../model/goal");

// Get all goals
const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find();

    res.status(200).json({
      success: true,
      goals,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add a new goal
const addGoal = async (req, res) => {
  try {
    const { userId, title, targetAmount, savedAmount, deadline } = req.body;

    if (!userId || !title?.trim() || targetAmount == null) {
      return res.status(400).json({
        success: false,
        message: "userId, title and targetAmount are required",
      });
    }

    const target = Number(targetAmount);
    const saved = Number(savedAmount ?? 0);

    if (!Number.isFinite(target) || target <= 0) {
      return res.status(400).json({
        success: false,
        message: "Target amount must be greater than zero",
      });
    }

    if (!Number.isFinite(saved) || saved < 0 || saved > target) {
      return res.status(400).json({
        success: false,
        message: "Saved amount must be between zero and target amount",
      });
    }

    const goal = await Goal.create({
      userId,
      title: title.trim(),
      targetAmount: target,
      savedAmount: saved,
      deadline: deadline || null,
    });

    res.status(201).json({
      success: true,
      message: "Goal added successfully",
      goal,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update saved amount
const updateGoalSavings = async (req, res) => {
  try {
    const { savedAmount } = req.body;
    const { id } = req.params;

    if (savedAmount == null || savedAmount === "") {
      return res.status(400).json({
        success: false,
        message: "Saved amount is required",
      });
    }

    const saved = Number(savedAmount);

    if (!Number.isFinite(saved) || saved < 0) {
      return res.status(400).json({
        success: false,
        message: "Saved amount must be zero or greater",
      });
    }

    const goal = await Goal.findById(id);

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    if (saved > goal.targetAmount) {
      return res.status(400).json({
        success: false,
        message: "Saved amount cannot exceed target amount",
      });
    }

    goal.savedAmount = saved;
    await goal.save();

    res.status(200).json({
      success: true,
      message: "Savings updated successfully",
      goal,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getGoals,
  addGoal,
  updateGoalSavings,
};