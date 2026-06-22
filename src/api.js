const API_BASE = '/api';
const USERS_KEY = 'expense-tracker-users';
const EXPENSES_KEY = 'expense-tracker-expenses';
const SESSION_KEY = 'expense-tracker-session';

function readStorage(key, defaultValue) {
  const raw = localStorage.getItem(key);
  if (!raw) return defaultValue;
  try {
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function currentOfflineUser() {
  const session = readStorage(SESSION_KEY, null);
  return session?.username || null;
}

function createToken(username) {
  return `local:${username}`;
}

function getUsernameFromToken(token) {
  if (!token) return null;
  if (token.startsWith('local:')) {
    return token.split(':')[1];
  }
  return null;
}

async function fetchBackend(url, options) {
  try {
    const response = await fetch(url, options);
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;
    if (!response.ok) {
      return { error: data?.message || response.statusText, status: response.status };
    }
    return { body: data, status: response.status };
  } catch (error) {
    return { error: error.message, status: 0 };
  }
}

function localLogin(username, password) {
  const users = readStorage(USERS_KEY, []);
  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) {
    return { message: 'Invalid username or password' };
  }
  const token = createToken(username);
  writeStorage(SESSION_KEY, { username, token });
  return { token, username: user.username, fullName: user.fullName, email: user.email };
}

function localRegister(username, password, fullName, email) {
  const users = readStorage(USERS_KEY, []);
  if (users.some((u) => u.username === username)) {
    return { message: 'Username already exists' };
  }
  const newUser = { username, password, fullName, email };
  users.push(newUser);
  writeStorage(USERS_KEY, users);
  const token = createToken(username);
  writeStorage(SESSION_KEY, { username, token });
  return { token, username, fullName, email };
}

function localExpenses() {
  return readStorage(EXPENSES_KEY, []);
}

function saveLocalExpenses(expenses) {
  writeStorage(EXPENSES_KEY, expenses);
}

function localAddExpense(expense) {
  const username = currentOfflineUser();
  if (!username) return { message: 'User is not logged in' };
  const expenses = localExpenses();
  const nextId = expenses.length ? Math.max(...expenses.map((item) => item.id || 0)) + 1 : 1;
  const newExpense = { ...expense, id: nextId, username };
  expenses.push(newExpense);
  saveLocalExpenses(expenses);
  return newExpense;
}

function localFetchExpenses() {
  const username = currentOfflineUser();
  if (!username) return { message: 'User is not logged in' };
  const expenses = localExpenses().filter((expense) => expense.username === username);
  return expenses;
}

function localFetchExpenseById(id) {
  const username = currentOfflineUser();
  if (!username) return { message: 'User is not logged in' };
  const expense = localExpenses().find((item) => item.id === Number(id) && item.username === username);
  if (!expense) return { message: 'Expense not found' };
  return expense;
}

function localUpdateExpense(id, expense) {
  const username = currentOfflineUser();
  if (!username) return { message: 'User is not logged in' };
  const expenses = localExpenses();
  const index = expenses.findIndex((item) => item.id === Number(id) && item.username === username);
  if (index < 0) return { message: 'Expense not found' };
  const updated = { ...expense, id: Number(id), username };
  expenses[index] = updated;
  saveLocalExpenses(expenses);
  return updated;
}

function localDeleteExpense(id) {
  const username = currentOfflineUser();
  if (!username) return { message: 'User is not logged in' };
  const expenses = localExpenses();
  const filtered = expenses.filter((item) => !(item.id === Number(id) && item.username === username));
  saveLocalExpenses(filtered);
}

export async function loginUser(username, password) {
  const backend = await fetchBackend(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (backend.body) return backend.body;
  if (backend.status === 0) return localLogin(username, password);
  return { message: backend.error || 'Login failed' };
}

export async function registerUser(username, password, fullName, email) {
  const backend = await fetchBackend(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, fullName, email })
  });
  if (backend.body) return backend.body;
  if (backend.status === 0) return localRegister(username, password, fullName, email);
  return { message: backend.error || 'Registration failed' };
}

export async function addExpense(expense) {
  const token = localStorage.getItem('userToken');
  const backend = await fetchBackend(`${API_BASE}/expenses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(expense)
  });
  if (backend.body) return backend.body;
  if (backend.status === 0) return localAddExpense(expense);
  return { message: backend.error || 'Unable to add expense' };
}

export async function fetchExpenses() {
  const token = localStorage.getItem('userToken');
  const backend = await fetchBackend(`${API_BASE}/expenses`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (backend.body) return backend.body;
  if (backend.status === 0) return localFetchExpenses();
  return { message: backend.error || 'Unable to load expenses' };
}

export async function fetchExpenseById(id) {
  const token = localStorage.getItem('userToken');
  const backend = await fetchBackend(`${API_BASE}/expenses/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (backend.body) return backend.body;
  if (backend.status === 0) return localFetchExpenseById(id);
  return { message: backend.error || 'Unable to load expense' };
}

export async function updateExpense(id, expense) {
  const token = localStorage.getItem('userToken');
  const backend = await fetchBackend(`${API_BASE}/expenses/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(expense)
  });
  if (backend.body) return backend.body;
  if (backend.status === 0) return localUpdateExpense(id, expense);
  return { message: backend.error || 'Unable to update expense' };
}

export async function deleteExpense(id) {
  const token = localStorage.getItem('userToken');
  const backend = await fetchBackend(`${API_BASE}/expenses/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
  if (backend.status === 0) return localDeleteExpense(id);
  if (backend.status >= 200 && backend.status < 300) return;
  throw new Error(backend.error || 'Unable to delete expense');
}
