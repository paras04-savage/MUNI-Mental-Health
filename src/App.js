import React from 'react';
import './index.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { SocketProvider } from './contexts/SocketContext';
import { useAuth } from './contexts/AuthContext';

import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Loading from './components/Common/Loading';

import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import PersonalInfo from './pages/User/PersonalInfo';
import Dashboard from './pages/Dashboard/Dashboard';
import NotFound from './pages/NotFound';

// Temporary Pages
const SimplePage = ({ text }) => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-2xl">{text}</div>
  </div>
);

const Profile = () => <SimplePage text="Profile Page - Coming Soon" />;
const Assessment = () => <SimplePage text="Assessment Page - Coming Soon" />;
const Results = () => <SimplePage text="Results Page - Coming Soon" />;
const History = () => <SimplePage text="Assessment History - Coming Soon" />;
const Games = () => <SimplePage text="Games Page - Coming Soon" />;
const GamePlay = () => <SimplePage text="Game Play - Coming Soon" />;
const Consultation = () => <SimplePage text="Consultation Page - Coming Soon" />;
const BookConsultation = () => <SimplePage text="Book Consultation - Coming Soon" />;
const ConsultationHistory = () => <SimplePage text="Consultation History - Coming Soon" />;

// Protected Route
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  return user ? children : <Navigate to="/login" replace />;
};

// Public Route
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  return !user ? children : <Navigate to="/Dashboard" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App min-h-screen w-screen max-w-full flex flex-col bg-gradient-to-br from-blue-50 to-purple-50">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              
              <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
              <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

              <Route path="/dashboard" element={<ProtectedRoute><SocketProvider><Dashboard /></SocketProvider></ProtectedRoute>} />
              
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/personal-info" element={<ProtectedRoute><PersonalInfo /></ProtectedRoute>} />

              <Route path="/assessment" element={<ProtectedRoute><SocketProvider><Assessment /></SocketProvider></ProtectedRoute>} />
              <Route path="/assessment/results/:id" element={<ProtectedRoute><Results /></ProtectedRoute>} />
              <Route path="/assessment/history" element={<ProtectedRoute><History /></ProtectedRoute>} />

              <Route path="/games" element={<ProtectedRoute><Games /></ProtectedRoute>} />
              <Route path="/games/play/:gameType" element={<ProtectedRoute><GamePlay /></ProtectedRoute>} />

              <Route path="/consultation" element={<ProtectedRoute><Consultation /></ProtectedRoute>} />
              <Route path="/consultation/book/:assessmentId" element={<ProtectedRoute><BookConsultation /></ProtectedRoute>} />
              <Route path="/consultation/history" element={<ProtectedRoute><ConsultationHistory /></ProtectedRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />

          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: { background: '#363636', color: '#fff', borderRadius: '10px', fontSize: '14px' },
              success: { style: { background: '#10B981' } },
              error: { style: { background: '#EF4444' } }
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
