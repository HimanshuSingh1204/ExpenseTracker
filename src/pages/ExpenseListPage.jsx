import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { deleteExpense, fetchExpenses } from '../api';

export default function ExpenseListPage() {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadExpenses() {
      const data = await fetchExpenses();
      if (Array.isArray(data)) {
        setExpenses(data);
      } else {
        setError(data.message || 'Unable to load expenses');
      }
    }
    loadExpenses();
  }, []);

  async function handleDelete(id) {
    await deleteExpense(id);
    setExpenses((items) => items.filter((item) => item.id !== id));
  }

  return (
    <div className="page-container">
      <h1>Expense List</h1>
      <div className="button-row">
        <button className="secondary-button" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
        <Link to="/add-expense" className="primary-button">
          Add New Expense
        </Link>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.title}</td>
                <td>{expense.amount}</td>
                <td>{expense.category}</td>
                <td>{expense.date}</td>
                <td>
                  <button onClick={() => navigate(`/update-expense/${expense.id}`)}>Edit</button>
                  <button className="danger-button" onClick={() => handleDelete(expense.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
