
import './ExpenseTracker.css';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api/axios';

const ExpenseTracker = () => {
  const [expenseData, setExpenseData] = useState({
    expenseName: '',
    amount: '',
    category: '',
    date: '',
    description: ''
  });

  const [searchParams] = useSearchParams();
  const tripId = searchParams.get('id');

  const [expenses, setExpenses] = useState([]);
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Fetch trip and expenses
  useEffect(() => {
    const getExpenses = async () => {
      try {
        const tripResponse = await API.get(`/trips/${tripId}`);
        setSelectedTrip(tripResponse.data);

        const expenseResponse = await API.get(
          `/trips/${tripId}/expenses`
        );

        setExpenses(expenseResponse.data);

      } catch (error) {
        console.log('Error fetching expenses:', error);
      }
    };

    if (tripId) {
      getExpenses();
    }
  }, [tripId]);

  // Add expense
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await API.post(
        `/trips/${tripId}/expenses`,
        {
          name: expenseData.expenseName,
          amount: expenseData.amount,
          category: expenseData.category,
          date: expenseData.date,
          description: expenseData.description
        }
      );

      setExpenses([
        ...expenses,
        response.data.expense
      ]);

      setExpenseData({
        expenseName: '',
        amount: '',
        category: '',
        date: '',
        description: ''
      });

      alert('Expense added successfully!');

    } catch (error) {
      console.log('ERROR:', error);
      console.log('RESPONSE:', error.response?.data);
      console.log('STATUS:', error.response?.status);

      alert(error.response?.data?.message || 'Failed to add expense');
    }
  };

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setExpenseData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Delete expense
  const handleDelete = async (expenseId) => {
    try {
      await API.delete(`/expenses/${expenseId}`);

      setExpenses(
        expenses.filter(
          (expense) => expense._id !== expenseId
        )
      );

      alert('Expense deleted successfully!');

    } catch (error) {
      console.log('Error deleting expense:', error);
      alert(error.response?.data?.message || 'Failed to delete expense');
    }
  };

  // Calculate total expenses
  const totalExpenses = expenses.reduce((total, expense) => {
    return total + Number(expense.amount);
  }, 0);

  // Calculate remaining budget
  const remainingBudget =
    Number(selectedTrip?.budget || 0) - totalExpenses;

  if (!selectedTrip) {
    return <p>Loading trip details...</p>;
  }

  return (
    <div className="expense-container">

      <h2>Expense Tracker</h2>

      <h3>Destination: {selectedTrip.destination}</h3>

      <div className="budget-summary">
        <p>
          Trip Budget: ₹
          {Number(selectedTrip.budget).toLocaleString('en-IN')}
        </p>

        <p>
          Total Expenses: ₹
          {totalExpenses.toLocaleString('en-IN')}
        </p>

        <p>
          Remaining Budget: ₹
          {remainingBudget.toLocaleString('en-IN')}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="expense-form">

        <label htmlFor="expenseName">Expense Name</label>
        <input
          type="text"
          id="expenseName"
          name="expenseName"
          value={expenseData.expenseName}
          onChange={handleChange}
          placeholder="Enter expense name"
          required
        />

        <label htmlFor="amount">Amount</label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={expenseData.amount}
          onChange={handleChange}
          placeholder="Enter amount"
          min="1"
          required
        />

        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={expenseData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Accommodation">Accommodation</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </select>

        <label htmlFor="date">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={expenseData.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={expenseData.description}
          onChange={handleChange}
          placeholder="Enter description (optional)"
        />

        <button type="submit">Add Expense</button>

      </form>

      <section className="expenses-list">

        <h3>Your Expenses</h3>

        {expenses.length > 0 ? (
          <ul>
            {expenses.map((expense) => (
              <li key={expense._id} className="expense-card">

                <h3>{expense.name}</h3>

                <p>
                  Amount: ₹
                  {Number(expense.amount).toLocaleString('en-IN')}
                </p>

                <p>Category: {expense.category}</p>

                <p>Date: {expense.date?.slice(0, 10)}</p>

                <p>
                  Description: {expense.description || 'No description'}
                </p>

                <button
                  type="button"
                  onClick={() => handleDelete(expense._id)}
                >
                  Delete
                </button>

              </li>
            ))}
          </ul>
        ) : (
          <p>No expenses added yet.</p>
        )}

      </section>

    </div>
  );
};

export default ExpenseTracker;
