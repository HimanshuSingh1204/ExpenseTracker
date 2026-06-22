import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addExpense } from '../api';

export default function AddExpensePage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const expense = { title, amount: parseFloat(amount), category, date };
    const data = await addExpense(expense);
    if (data.id) {
      navigate('/expenses');
    } else {
      setError(data.message || 'Unable to add expense');
    }
  }

  return (
    <div className="page-container">
      <h1>Add New Expense</h1>
      <form className="form-card" onSubmit={handleSubmit}>
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        <label>Amount</label>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} type="number" step="0.01" required />
        <label>Category</label>
        <input value={category} onChange={(e) => setCategory(e.target.value)} required />
        <label>Date</label>
        <input value={date} onChange={(e) => setDate(e.target.value)} type="date" required />
        {error && <div className="error">{error}</div>}
        <button type="submit">Save Expense</button>
      </form>
    </div>
  );
}
