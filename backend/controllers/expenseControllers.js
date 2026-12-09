const Expense = require('../models/Expense');
const Trip = require('../models/Trip');

const addExpense = async (req, res) => {
  try {
    const { name, amount, category, date, description } = req.body;

    if (!name || amount === undefined || amount === '') {
      return res.status(400).json({
        message: 'Name and amount are required'
      });
    }

    if (Number(amount) < 0 || isNaN(Number(amount))) {
      return res.status(400).json({
        message: 'Enter a valid amount'
      });
    }

    const trip = await Trip.findOne({
      _id: req.params.tripId,
      user: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    const expense = await Expense.create({
      name,
      amount,
      category,
      date,
      description,
      trip: trip._id,
      user: req.user.id
    });

    res.status(201).json({
      message: 'Expense added successfully',
      expense
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: 'Failed to add expense'
    });
  }
};


const getExpenses = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      _id: req.params.tripId,
      user: req.user.id
    });

    if (!trip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    const expenses = await Expense.find({
      trip: trip._id,
      user: req.user.id
    });

    res.status(200).json(expenses);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to get expenses'
    });
  }
};


const updateExpense = async (req, res) => {
  try {
    const { name, amount, category, date, description } = req.body;

    const expense = await Expense.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      {
        name,
        amount,
        category,
        date,
        description
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!expense) {
      return res.status(404).json({
        message: 'Expense not found'
      });
    }

    res.status(200).json({
      message: 'Expense updated successfully',
      expense
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to update expense'
    });
  }
};


const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!expense) {
      return res.status(404).json({
        message: 'Expense not found'
      });
    }

    res.status(200).json({
      message: 'Expense deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete expense'
    });
  }
};


module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense
};