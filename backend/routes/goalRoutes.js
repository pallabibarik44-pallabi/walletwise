const express = require("express");
const router = express.Router();

const {
  getGoals,
  addGoal,
  updateGoalSavings,
} = require("../controllers/goalController");

router.get("/", getGoals);
router.post("/", addGoal);
router.put("/:id/savings", updateGoalSavings);

module.exports = router;