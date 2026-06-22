import { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import AddExpensePage from './pages/AddExpensePage';
import ExpenseListPage from './pages/ExpenseListPage';
import UpdateExpensePage from './pages/UpdateExpensePage';

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const isAuthenticated = !!localStorage.getItem('userToken');

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
    }

    function handleOffline() {
      setIsOnline(false);
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      {!isOnline && (
        <div className="offline-banner">
          You are offline. The app is running in local fallback mode.
        </div>
      )}
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/add-expense"
          element={isAuthenticated ? <AddExpensePage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/expenses"
          element={isAuthenticated ? <ExpenseListPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/update-expense/:id"
          element={isAuthenticated ? <UpdateExpensePage /> : <Navigate to="/login" replace />}
        />
        <Route path="/*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
