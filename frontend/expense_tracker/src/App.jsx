import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import UserProvider from './context/UserContext';
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import Home from './pages/Dashboard/Home';
import Income from './pages/Dashboard/Income';
import Expense from './pages/Dashboard/Expense';
import Budgets from './pages/Dashboard/Budgets';
import AllTransactions from './pages/Dashboard/AllTransactions';

// Redirect / to dashboard if logged in, otherwise to login
const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token");
  return isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />;
};

const App = () => (
  // UserProvider wraps everything so any page can access the logged-in user
  <UserProvider>
    <Router>
      <Routes>
        <Route path='/' element={<Root />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/dashboard' element={<Home />} />
        <Route path='/income' element={<Income />} />
        <Route path='/expense' element={<Expense />} />
        <Route path='/budgets' element={<Budgets />} />
        <Route path='/transactions' element={<AllTransactions />} />
      </Routes>
    </Router>

    {/* Global toast config — small font, centred at the top */}
    <Toaster
      position="top-center"
      toastOptions={{ style: { fontSize: '13px' } }}
    />
  </UserProvider>
);

export default App;
