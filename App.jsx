/* ============================================
   APP.JSX - MAIN APPLICATION COMPONENT
   Complete routing and authentication logic
   ============================================ */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import PlantManagement from './components/PlantManagement';
import CommunityMonitor from './components/CommunityMonitor';
import UserManagement from './components/UserManagement';
import EditPlant from './components/EditPlant';
import Layout from './components/Layout';
import './App.css';

function App() {
  // State to track if user is authenticated
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Handle successful login
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <Routes>
        {/* Login Route - Redirects to dashboard if already authenticated */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
            <Navigate to="/dashboard" /> : 
            <Login onLogin={handleLogin} />
          } 
        />
        
        {/* Protected Routes - Requires authentication */}
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <Layout onLogout={handleLogout}>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/plant-management" element={<PlantManagement />} />
                  <Route path="/community-monitor" element={<CommunityMonitor />} />
                  <Route path="/user-management" element={<UserManagement />} />
                  <Route path="/edit-plant/:id" element={<EditPlant />} />
                  <Route path="/" element={<Navigate to="/dashboard" />} />
                </Routes>
              </Layout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
