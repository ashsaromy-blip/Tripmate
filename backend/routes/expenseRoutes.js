const express = require('express');
const expenseRouter = express.Router();

const expenseController = require('../controllers/expenseControllers');
const authMiddleware = require('../middleware/authMiddleware');

expenseRouter.post(
  '/trips/:tripId/expenses',
  authMiddleware,
  expenseController.addExpense
);

expenseRouter.get(
  '/trips/:tripId/expenses',
  authMiddleware,
  expenseController.getExpenses
);

expenseRouter.put(
  '/expenses/:id',
  authMiddleware,
  expenseController.updateExpense
);

expenseRouter.delete(
  '/expenses/:id',
  authMiddleware,
  expenseController.deleteExpense
);

module.exports = expenseRouter;