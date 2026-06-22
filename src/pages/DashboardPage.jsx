import { Link, useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem('userToken');
    navigate('/login');
  }

  return (
    <div className="page-container">
      <h1>Expense Tracker Dashboard</h1>
      <div className="button-row">
        <Link to="/add-expense" className="primary-button">
          Add New Expense
        </Link>
        <Link to="/expenses" className="secondary-button">
          Expense List
        </Link>
      </div>
      <button className="logout-button" onClick={handleLogout}>Logout</button>
    </div>
  );
}
