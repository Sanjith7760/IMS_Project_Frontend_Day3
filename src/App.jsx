import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

// Components
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import ManagerDashboard from './components/Dashboard/ManagerDashboard';
import SalesDashboard from './components/Dashboard/SalesDashboard';
import ProductList from './components/Products/ProductList';
import SupplierList from './components/Suppliers/SupplierList';
import InventoryList from './components/Inventory/InventoryList';
import PurchaseOrderList from './components/PurchaseOrders/PurchaseOrderList';
import SalesList from './components/Sales/SalesList';
import SalesReports from './components/Reports/SalesReports';
import UserList from './components/Users/UserList';
import Navbar from './components/Common/Navbar';
import Sidebar from './components/Common/Sidebar';
import ProtectedRoute from './components/Common/ProtectedRoute';

import './styles/App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const checkAuth = () => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');
    
    if (token && userRole) {
      // Simple token validation
      if (token.length > 10) { // Basic check
        setUser({
          username: 'User', // You might want to store username in localStorage too
          role: userRole
        });
      } else {
        authService.logout();
      }
    }
    setLoading(false);
  };

  checkAuth();
}, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    setUser(null);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{height: '100vh'}}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <Router>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </div>
      </Router>
    );
  }

  return (
    <Router>
      <div className="App">
        <div className="d-flex">
          <Sidebar user={user} />
          <div className="flex-grow-1">
            <Navbar user={user} onLogout={handleLogout} />
            <main className="main-content p-4">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route 
                  path="/dashboard" 
                  element={
                    user.role === 'ADMIN' ? <AdminDashboard /> :
                    user.role === 'MANAGER' ? <ManagerDashboard /> :
                    <SalesDashboard />
                  } 
                />
                
                {/* Admin Routes */}
                <Route 
                  path="/products" 
                  element={
                    <ProtectedRoute user={user} allowedRoles={['ADMIN']}>
                      <ProductList />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/suppliers" 
                  element={
                    <ProtectedRoute user={user} allowedRoles={['ADMIN']}>
                      <SupplierList />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/users" 
                  element={
                    <ProtectedRoute user={user} allowedRoles={['ADMIN']}>
                      <UserList />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/purchase-orders" 
                  element={
                    <ProtectedRoute user={user} allowedRoles={['ADMIN', 'MANAGER']}>
                      <PurchaseOrderList />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Manager & Admin Routes */}
                <Route 
                  path="/inventory" 
                  element={
                    <ProtectedRoute user={user} allowedRoles={['ADMIN', 'MANAGER']}>
                      <InventoryList />
                    </ProtectedRoute>
                  } 
                />
                
                {/* Sales & All Routes */}
                <Route 
                  path="/sales" 
                  element={
                    <ProtectedRoute user={user} allowedRoles={['ADMIN', 'MANAGER', 'SALES']}>
                      <SalesList />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/reports" 
                  element={
                    <ProtectedRoute user={user} allowedRoles={['ADMIN', 'MANAGER', 'SALES']}>
                      <SalesReports />
                    </ProtectedRoute>
                  } 
                />
                
                <Route path="*" element={<Navigate to="/dashboard" />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;