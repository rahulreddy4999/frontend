import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Specialties from './pages/Specialties';
import Doctors from './pages/Doctors';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import AgentChat from './components/AgentChat';
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/specialties" element={<Specialties />} />
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/book/:doctorId" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
              <Route path="/book" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
            </Routes>
          </main>
          <AgentChat />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
