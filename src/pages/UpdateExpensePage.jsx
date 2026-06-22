import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchExpenseById, updateExpense } from '../api';

export default function UpdateExpensePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadExpense() {
      const data = await fetchExpenseById(id);
      if (data.id) {
        setTitle(data.title || '');
        setAmount(data.amount || '');
        setCategory(data.category || '');
        setDate(data.date || '');
      } else {
        setError(data.message || 'Expense not found');
      }
    }
    loadExpense();
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();
    const expense = { title, amount: parseFloat(amount), category, date };
    const data = await updateExpense(id, expense);
    if (data.id) {
      navigate('/expenses');
    } else {
      setError(data.message || 'Unable to update expense');
    }
  }

  return (
    <div className="page-container">
      <h1>Update Expense</h1>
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
        <button type="submit">Update Expense</button>
      </form>
    </div>
  );
}
